import type { NextApiRequest, NextApiResponse } from "next";
import { isAdminRequest } from "@/lib/apiAuth";
import { getProjects, saveProjects, Project } from "@/lib/db";
import { v4 as uuidv4 } from "uuid";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (!(await isAdminRequest(req))) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  if (req.method === "GET") {
    const projects = await getProjects();
    return res.json(projects);
  }

  if (req.method === "POST") {
    const body = req.body;
    const projects = await getProjects();

    const newProject: Project = {
      id: uuidv4(),
      name: body.name,
      description: body.description,
      technologies: body.technologies || [],
      github: body.github || "",
      demo: body.demo || "",
      image: body.image || "",
      available: body.available ?? true,
      type: body.type || "dev",
    };

    projects.push(newProject);
    await saveProjects(projects);
    return res.status(201).json(newProject);
  }

  return res.status(405).end();
}
