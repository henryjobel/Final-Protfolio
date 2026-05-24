import type { NextApiRequest, NextApiResponse } from "next";
import { isAdminRequest } from "@/lib/apiAuth";
import { connectDB } from "@/lib/mongodb";
import BlogModel from "@/lib/models/Blog";

function toJSON(doc: any) {
  return {
    id: doc._id.toString(),
    slug: doc.slug,
    title: doc.title,
    excerpt: doc.excerpt,
    content: doc.content,
    image: doc.image,
    date: doc.date,
    tags: doc.tags,
    available: doc.available,
    createdAt: doc.createdAt?.toISOString() ?? "",
  };
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (!(await isAdminRequest(req))) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  const { id } = req.query as { id: string };
  await connectDB();

  if (req.method === "GET") {
    const doc = await BlogModel.findById(id);
    if (!doc) return res.status(404).json({ error: "Not found" });
    return res.json(toJSON(doc));
  }

  if (req.method === "PUT") {
    const body = req.body;
    const doc = await BlogModel.findByIdAndUpdate(
      id,
      {
        slug: body.slug,
        title: body.title,
        excerpt: body.excerpt,
        content: body.content,
        image: body.image,
        date: body.date,
        tags: body.tags,
        available: body.available,
      },
      { new: true }
    );
    if (!doc) return res.status(404).json({ error: "Not found" });
    return res.json(toJSON(doc));
  }

  if (req.method === "DELETE") {
    await BlogModel.findByIdAndDelete(id);
    return res.json({ success: true });
  }

  return res.status(405).end();
}
