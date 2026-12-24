import { project } from "@/app/content/cases/vkeducation";
import { ProjectCase } from "@/app/components/project-case";

export const metadata = project.en.metadata;

export default function Page() {
  return <ProjectCase content={project.en} />;
}
