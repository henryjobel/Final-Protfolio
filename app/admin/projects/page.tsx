"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

type Project = {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  image: string;
  available: boolean;
  type: string;
};

export default function AdminProjects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/projects")
      .then((r) => r.json())
      .then((data) => {
        setProjects(Array.isArray(data) ? data : []);
        setLoading(false);
      });
  }, []);

  async function handleDelete(id: string, name: string) {
    if (!confirm(`Delete "${name}"?`)) return;
    await fetch(`/api/admin/projects/${id}`, { method: "DELETE" });
    setProjects((prev) => prev.filter((p) => p.id !== id));
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-[#e4ded7]">Projects</h1>
          <p className="text-[#e4ded7]/50 mt-1">{projects.length} total</p>
        </div>
        <Link
          href="/admin/projects/new"
          className="bg-[#e4ded7] text-[#0E1016] font-semibold px-5 py-2.5 rounded-lg hover:bg-white transition"
        >
          + New Project
        </Link>
      </div>

      {loading ? (
        <div className="text-[#e4ded7]/50 text-center py-20">Loading...</div>
      ) : projects.length === 0 ? (
        <div className="text-center py-20 text-[#e4ded7]/40">No projects yet.</div>
      ) : (
        <div className="space-y-4">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-[#1a1d27] border border-[#2a2d3a] rounded-xl p-5 flex items-center gap-5"
            >
              {project.image && (
                <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-[#0E1016]">
                  <img
                    src={project.image}
                    alt={project.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-[#e4ded7] font-semibold truncate">{project.name}</h3>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${project.available ? "bg-green-500/20 text-green-400" : "bg-red-500/20 text-red-400"}`}>
                    {project.available ? "Live" : "Hidden"}
                  </span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-400">{project.type}</span>
                </div>
                <p className="text-[#e4ded7]/50 text-sm truncate">{project.description}</p>
                <div className="flex gap-1 mt-2 flex-wrap">
                  {project.technologies.slice(0, 4).map((tech) => (
                    <span key={tech} className="text-xs bg-[#0E1016] text-[#e4ded7]/60 px-2 py-0.5 rounded">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex gap-2 flex-shrink-0">
                <Link
                  href={`/admin/projects/${project.id}`}
                  className="px-4 py-2 bg-[#e4ded7]/10 text-[#e4ded7] rounded-lg text-sm hover:bg-[#e4ded7]/20 transition"
                >
                  Edit
                </Link>
                <button
                  onClick={() => handleDelete(project.id, project.name)}
                  className="px-4 py-2 bg-red-500/10 text-red-400 rounded-lg text-sm hover:bg-red-500/20 transition"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
