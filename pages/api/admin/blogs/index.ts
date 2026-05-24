import type { NextApiRequest, NextApiResponse } from "next";
import { isAdminRequest } from "@/lib/apiAuth";
import { getBlogs } from "@/lib/db";
import { connectDB } from "@/lib/mongodb";
import BlogModel from "@/lib/models/Blog";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (!(await isAdminRequest(req))) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  if (req.method === "GET") {
    const blogs = await getBlogs();
    return res.json(blogs);
  }

  if (req.method === "POST") {
    await connectDB();
    const body = req.body;

    const slug =
      body.slug ||
      body.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");

    const doc = await BlogModel.create({
      slug,
      title: body.title,
      excerpt: body.excerpt || "",
      content: body.content || "",
      image: body.image || "",
      date:
        body.date ||
        new Date()
          .toLocaleDateString("en-US", { month: "short", year: "numeric" })
          .toUpperCase(),
      tags: body.tags || [],
      available: body.available ?? true,
    });

    return res.status(201).json({
      id: doc._id.toString(),
      slug: doc.slug,
      title: doc.title,
      excerpt: doc.excerpt,
      content: doc.content,
      image: doc.image,
      date: doc.date,
      tags: doc.tags,
      available: doc.available,
      createdAt: (doc as any).createdAt?.toISOString() ?? "",
    });
  }

  return res.status(405).end();
}
