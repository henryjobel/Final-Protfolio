import ProjectForm from "../ProjectForm";
import { getProjects } from "@/lib/db";

type Props = { params: { id: string } };

export default async function EditProject({ params }: Props) {
  const projects = await getProjects();
  const project = projects.find((p) => p.id === params.id);

  if (!project) {
    return <div className="text-red-400 text-center py-20">Project not found.</div>;
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#e4ded7]">Edit Project</h1>
        <p className="text-[#e4ded7]/50 mt-1">{project.name}</p>
      </div>
      <div className="bg-[#1a1d27] border border-[#2a2d3a] rounded-2xl p-8">
        <ProjectForm mode="edit" initial={{ ...project, id: params.id }} />
      </div>
    </div>
  );
}
