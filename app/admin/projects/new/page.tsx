import ProjectForm from "../ProjectForm";

export default function NewProject() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#e4ded7]">New Project</h1>
        <p className="text-[#e4ded7]/50 mt-1">Add a new project to your portfolio</p>
      </div>
      <div className="bg-[#1a1d27] border border-[#2a2d3a] rounded-2xl p-8">
        <ProjectForm mode="new" />
      </div>
    </div>
  );
}
