import type { NextApiRequest, NextApiResponse } from "next";
import { isAdminRequest } from "@/lib/apiAuth";
import { getBlogs, saveBlogs } from "@/lib/db";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (!(await isAdminRequest(req))) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  const { id } = req.query as { id: string };

  if (req.method === "GET") {
    const blogs = await getBlogs();
    const blog = blogs.find((b) => b.id === id);
    if (!blog) return res.status(404).json({ error: "Not found" });
    return res.json(blog);
  }

  if (req.method === "PUT") {
    const blogs = await getBlogs();
    const index = blogs.findIndex((b) => b.id === id);
    if (index === -1) return res.status(404).json({ error: "Not found" });
    blogs[index] = { ...blogs[index], ...req.body, id };
    await saveBlogs(blogs);
    return res.json(blogs[index]);
  }

  if (req.method === "DELETE") {
    const blogs = await getBlogs();
    const filtered = blogs.filter((b) => b.id !== id);
    if (filtered.length === blogs.length) return res.status(404).json({ error: "Not found" });
    await saveBlogs(filtered);
    return res.json({ success: true });
  }

  return res.status(405).end();
}
