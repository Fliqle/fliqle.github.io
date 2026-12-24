import { project } from "@/app/content/cases/cloudizer";
import { ProjectCase } from "@/app/components/project-case";

export const metadata = project.ru.metadata;

export default function Page() {
  return <ProjectCase content={project.ru} />;
}
