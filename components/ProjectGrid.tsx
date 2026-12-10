import ProjectCard from "./ProjectCard";
import type { Project } from "@/lib/api";
import { getDict } from "@/lib/lang";

export default async function ProjectGrid({ projects }: { projects: Project[] }) {
  const { t } = await getDict();
  if (projects.length === 0) {
    return (
      <div className="rounded-[2rem] border border-dashed border-white/20 p-10 text-center text-sm text-muted">
        {t.work.empty}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2">
      {projects.map((project, index) => (
        <ProjectCard key={project.id} project={project} index={index} />
      ))}
    </div>
  );
}
