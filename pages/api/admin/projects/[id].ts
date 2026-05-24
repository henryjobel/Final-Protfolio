import type { NextApiRequest, NextApiResponse } from "next";
import { isAdminRequest } from "@/lib/apiAuth";
import { connectDB } from "@/lib/mongodb";
import ProjectModel from "@/lib/models/Project";

function toJSON(doc: any) {
  return {
    id: doc._id.toString(),
    name: doc.name,
    description: doc.description,
    technologies: doc.technologies,
    github: doc.github,
    demo: doc.demo,
    image: doc.image,
    available: doc.available,
    type: doc.type,
  };
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (!(await isAdminRequest(req))) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  const { id } = req.query as { id: string };
  await connectDB();

  if (req.method === "GET") {
    const doc = await ProjectModel.findById(id);
    if (!doc) return res.status(404).json({ error: "Not found" });
    return res.json(toJSON(doc));
  }

  if (req.method === "PUT") {
    const body = req.body;
    const doc = await ProjectModel.findByIdAndUpdate(
      id,
      {
        name: body.name,
        description: body.description,
        technologies: body.technologies,
        github: body.github,
        demo: body.demo,
        image: body.image,
        available: body.available,
        type: body.type,
      },
      { new: true }
    );
    if (!doc) return res.status(404).json({ error: "Not found" });
    return res.json(toJSON(doc));
  }

  if (req.method === "DELETE") {
    await ProjectModel.findByIdAndDelete(id);
    return res.json({ success: true });
  }

  return res.status(405).end();
}
