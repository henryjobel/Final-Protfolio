"use client";
import { useEffect, useState } from "react";
import ProjectCard from "./ProjectCard";
import localProjects from "../../data/projects.json";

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
  const [projects, setProjects] = useState<Project[]>(localProjects as Project[]);

  useEffect(() => {
    fetch("/api/projects")
      .then((r) => {
        if (!r.ok) throw new Error("Could not load projects");
        return r.json();
      })
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) setProjects(data);
      })
      .catch(() => {});
  }, []);

  const mobileApps = new Set(["Praktika", "Bitemind", "Classly", "Lingofy", "Prizo", "Scooter"]);
  const orderedProjects = [
    ...projects.filter((project) => mobileApps.has(project.name)),
    ...projects.filter((project) => !mobileApps.has(project.name)),
  ];

  return (
    <div className="relative w-[90%] max-w-[1200px] pb-[18vh]">
      {orderedProjects.map((project, index) => (
        <ProjectCard
          key={project.id}
          index={index}
          total={orderedProjects.length}
          name={project.name}
          description={project.description}
          technologies={project.technologies}
          github={project.github}
          demo={project.demo}
          image={project.image}
          available={project.available}
          type={project.type}
        />
      ))}
    </div>
  );
};

export default ProjectGrid;
