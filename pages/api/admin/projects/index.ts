import type { NextApiRequest, NextApiResponse } from "next";
import { isAdminRequest } from "@/lib/apiAuth";
import { getProjects } from "@/lib/db";
import { createSupabaseClient } from "@/lib/supabase";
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
    const supabase = createSupabaseClient();

    const newProject = {
      id: uuidv4(),
      name: body.name,
      description: body.description || "",
      technologies: body.technologies || [],
      github: body.github || "",
      demo: body.demo || "",
      image: body.image || "",
      available: body.available ?? true,
      type: body.type || "dev",
    };

    const { data, error } = await supabase
      .from("projects")
      .insert(newProject)
      .select()
      .single();

    if (error) return res.status(500).json({ error: error.message });
    return res.status(201).json(data);
  }

  return res.status(405).end();
}
