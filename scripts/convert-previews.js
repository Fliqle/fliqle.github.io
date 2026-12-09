const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const root = path.resolve(__dirname, "..");
const sourceDir = path.join(root, "Preview");
const outputDir = path.join(root, "public", "projects", "Preview");

async function main() {
  if (!fs.existsSync(sourceDir)) {
    throw new Error(`Папка не найдена: ${sourceDir}`);
  }

  fs.mkdirSync(outputDir, { recursive: true });

  const files = fs
    .readdirSync(sourceDir)
    .filter((file) => /\.(png|jpe?g)$/i.test(file))
    .sort();

  for (const file of files) {
    const source = path.join(sourceDir, file);
    const output = path.join(outputDir, `${path.parse(file).name}.webp`);

    await sharp(source)
      .resize(320, 240, { fit: "cover" })
      .webp({ quality: 82 })
      .toFile(output);

    const before = fs.statSync(source).size;
    const after = fs.statSync(output).size;
    console.log(`${file}: ${Math.round(before / 1024)} KB → ${Math.round(after / 1024)} KB`);
  }

  console.log(`\nГотово: ${files.length} файлов сохранено в public/projects/Preview`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
