import type { NextApiRequest, NextApiResponse } from "next";
import { getPublicBlogs } from "@/lib/publicContent";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { slug } = req.query as { slug: string };
  const blogs = await getPublicBlogs();
  const blog = blogs.find((b) => b.slug === slug && b.available);
  if (!blog) return res.status(404).json({ error: "Not found" });
  return res.json(blog);
}
