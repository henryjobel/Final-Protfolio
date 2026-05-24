import type { NextApiRequest, NextApiResponse } from "next";
import { isAdminRequest } from "@/lib/apiAuth";
import { getProjects } from "@/lib/db";
import { connectDB } from "@/lib/mongodb";
import ProjectModel from "@/lib/models/Project";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (!(await isAdminRequest(req))) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  if (req.method === "GET") {
    const projects = await getProjects();
    return res.json(projects);
  }

  if (req.method === "POST") {
    await connectDB();
    const body = req.body;
    const doc = await ProjectModel.create({
      name: body.name,
      description: body.description || "",
      technologies: body.technologies || [],
      github: body.github || "",
      demo: body.demo || "",
      image: body.image || "",
      available: body.available ?? true,
      type: body.type || "dev",
    });
    return res.status(201).json({
      id: doc._id.toString(),
      name: doc.name,
      description: doc.description,
      technologies: doc.technologies,
      github: doc.github,
      demo: doc.demo,
      image: doc.image,
      available: doc.available,
      type: doc.type,
    });
  }

  return res.status(405).end();
}
