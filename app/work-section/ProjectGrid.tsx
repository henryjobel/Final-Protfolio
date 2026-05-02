"use client";
import { useEffect, useState } from "react";
import ProjectCard from "./ProjectCard";

type Project = {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  github: string;
  demo: string;
  image: string;
  available: boolean;
  type: string;
};

const ProjectGrid = () => {
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    fetch("/api/projects")
      .then((r) => r.json())
      .then((data) => setProjects(Array.isArray(data) ? data : []));
  }, []);

  return (
    <div className="relative w-[90%] max-w-[1200px] pb-[18vh]">
      {projects.map((project, index) => (
        <ProjectCard
          key={project.id}
          index={index}
          total={projects.length}
          name={project.name}
          description={project.description}
          technologies={project.technologies}
          github={project.github}
          demo={project.demo}
          image={project.image}
          available={project.available}
        />
      ))}
    </div>
  );
};

export default ProjectGrid;
