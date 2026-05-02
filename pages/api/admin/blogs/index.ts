import type { NextApiRequest, NextApiResponse } from "next";
import { isAdminRequest } from "@/lib/apiAuth";
import { getBlogs, saveBlogs, Blog } from "@/lib/db";
import { v4 as uuidv4 } from "uuid";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (!(await isAdminRequest(req))) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  if (req.method === "GET") {
    const blogs = await getBlogs();
    return res.json(blogs);
  }

  if (req.method === "POST") {
    const body = req.body;
    const blogs = await getBlogs();

    const slug = body.slug || body.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

    const newBlog: Blog = {
      id: uuidv4(),
      slug,
      title: body.title,
      excerpt: body.excerpt || "",
      content: body.content || "",
      image: body.image || "",
      date: body.date || new Date().toLocaleDateString("en-US", { month: "short", year: "numeric" }).toUpperCase(),
      tags: body.tags || [],
      available: body.available ?? true,
      createdAt: new Date().toISOString(),
    };

    blogs.push(newBlog);
    await saveBlogs(blogs);
    return res.status(201).json(newBlog);
  }

  return res.status(405).end();
}
