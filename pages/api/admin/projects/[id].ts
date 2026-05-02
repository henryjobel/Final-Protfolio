import type { NextApiRequest, NextApiResponse } from "next";
import { isAdminRequest } from "@/lib/apiAuth";
import { getProjects, saveProjects } from "@/lib/db";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (!(await isAdminRequest(req))) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  const { id } = req.query as { id: string };

  if (req.method === "GET") {
    const projects = await getProjects();
    const project = projects.find((p) => p.id === id);
    if (!project) return res.status(404).json({ error: "Not found" });
    return res.json(project);
  }

  if (req.method === "PUT") {
    const projects = await getProjects();
    const index = projects.findIndex((p) => p.id === id);
    if (index === -1) return res.status(404).json({ error: "Not found" });
    projects[index] = { ...projects[index], ...req.body, id };
    await saveProjects(projects);
    return res.json(projects[index]);
  }

  if (req.method === "DELETE") {
    const projects = await getProjects();
    const filtered = projects.filter((p) => p.id !== id);
    if (filtered.length === projects.length) return res.status(404).json({ error: "Not found" });
    await saveProjects(filtered);
    return res.json({ success: true });
  }

  return res.status(405).end();
}
