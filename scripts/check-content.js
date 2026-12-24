const fs = require("node:fs");
const path = require("node:path");
const ts = require("typescript");

const root = path.resolve(__dirname, "..");
const errors = [];
const anchors = new Map();
const references = [];
const catalogRoutes = new Set();

function filesIn(directory) {
  return fs.readdirSync(path.join(root, directory), { withFileTypes: true })
    .flatMap((entry) => {
      const file = path.posix.join(directory, entry.name);
      return entry.isDirectory() ? filesIn(file) : [file];
    });
}

const files = filesIn("app");
const routes = new Set(files.filter((file) => file.endsWith("/page.tsx"))
  .map((file) => file.slice(3, -"/page.tsx".length) || "/"));

function property(object, name) {
  return object.properties.find((node) =>
    ts.isPropertyAssignment(node) && node.name.getText() === name)?.initializer;
}

function literal(node) {
  return node && (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node))
    ? node.text : undefined;
}

function checkCase(file, source) {
  const slug = path.basename(file, ".tsx");
  const project = source.statements.filter(ts.isVariableStatement)
    .flatMap((statement) => [...statement.declarationList.declarations])
    .find((declaration) => declaration.name.getText() === "project")?.initializer;
  const content = project && ts.isSatisfiesExpression(project) ? project.expression : project;
  const idsByLocale = [];

  for (const locale of ["ru", "en"]) {
    const route = `${locale === "en" ? "/en" : ""}/projects/${slug}`;
    if (!routes.has(route)) errors.push(`${file}: missing route ${route}`);
    const translation = content && ts.isObjectLiteralExpression(content)
      ? property(content, locale) : undefined;
    const sections = translation && ts.isObjectLiteralExpression(translation)
      ? property(translation, "sections") : undefined;
    if (!sections || !ts.isArrayLiteralExpression(sections)) {
      errors.push(`${file}: missing ${locale} sections array`);
      continue;
    }

    const ids = new Set();
    anchors.set(route, ids);
    idsByLocale.push(ids);
    for (const section of sections.elements) {
      if (!ts.isObjectLiteralExpression(section)) {
        errors.push(`${file} (${locale}): expected a section object`);
        continue;
      }
      const id = literal(property(section, "id"));
      const tag = literal(property(section, "tag"));
      const label = literal(property(section, "navLabel"));
      const heading = property(section, "heading");
      if (!id || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/i.test(id) || ids.has(id)) {
        errors.push(`${file} (${locale}): invalid or duplicate anchor ${JSON.stringify(id)}`);
      }
      if (id) ids.add(id);
      if (!label?.trim() || !heading || literal(heading)?.trim() === "" || !["h2", "h3"].includes(tag)) {
        errors.push(`${file} (${locale}): section ${id} needs a heading, navLabel and h2/h3 tag`);
      }
    }
  }
  if (idsByLocale.length === 2 && [...idsByLocale[0]].join("|") !== [...idsByLocale[1]].join("|")) {
    errors.push(`${file}: RU and EN section IDs or order differ`);
  }
}

for (const file of files) {
  if (!/\.(tsx?|css)$/.test(file)) continue;
  const text = fs.readFileSync(path.join(root, file), "utf8");
  if (file.endsWith(".css")) {
    for (const [, value] of text.matchAll(/url\(\s*["']?(\/[^"'\s)]+)/g)) {
      references.push({ file, value });
    }
    continue;
  }
  const source = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true);
  if (file.startsWith("app/content/cases/")) checkCase(file, source);

  function visit(node) {
    const value = literal(node);
    if (value?.startsWith("@/public/") || /^(?:\.\.\/)+public\//.test(value ?? "")) {
      references.push({ file, value: "/" + value.split("public/")[1] });
    } else if (value?.startsWith("/") && !value.startsWith("//")) {
      references.push({ file, value });
    }
    if (file === "app/content/projects.ts" && ts.isPropertyAssignment(node)
      && node.name.getText() === "slug") {
      const slug = literal(node.initializer);
      if (!slug || catalogRoutes.has(`/projects/${slug}`)) {
        errors.push(`${file}: missing or duplicate project slug ${JSON.stringify(slug)}`);
      } else {
        catalogRoutes.add(`/projects/${slug}`);
        references.push({ file, value: `/projects/${slug}` });
      }
    }
    ts.forEachChild(node, visit);
  }
  visit(source);
}

for (const route of routes) {
  const counterpart = route === "/en" ? "/" : route.startsWith("/en/")
    ? route.slice(3) : route === "/" ? "/en" : `/en${route}`;
  if (!routes.has(counterpart)) errors.push(`${route}: missing localized route ${counterpart}`);
  if (route.startsWith("/projects/") && (!catalogRoutes.has(route) || !anchors.has(route))) {
    errors.push(`${route}: missing catalog entry or case sections`);
  }
}

function publicFileExists(url) {
  let directory = path.join(root, "public");
  for (const part of url.split("/").filter(Boolean)) {
    if (!fs.existsSync(directory) || !fs.statSync(directory).isDirectory()
      || !fs.readdirSync(directory).includes(part)) return false;
    directory = path.join(directory, part);
  }
  return fs.statSync(directory).isFile();
}

for (const { file, value } of references) {
  const url = new URL(value, "https://local.invalid");
  const pathname = decodeURIComponent(url.pathname).replace(/\/$/, "") || "/";
  if (!routes.has(pathname) && !publicFileExists(pathname)) {
    errors.push(`${file}: missing local resource or route ${value}`);
  } else if (url.hash && anchors.has(pathname) && !anchors.get(pathname).has(url.hash.slice(1))) {
    errors.push(`${file}: unknown case anchor ${value}`);
  }
}

if (errors.length) {
  for (const error of new Set(errors)) console.error(error);
  process.exitCode = 1;
} else {
  console.log(`Content OK: ${routes.size / 2} RU/EN route pairs, ${anchors.size} case pages, ${references.length} local references.`);
}
