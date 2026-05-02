import type { NextApiRequest, NextApiResponse } from "next";
import { getBlogs } from "@/lib/db";

export default async function handler(_req: NextApiRequest, res: NextApiResponse) {
  const blogs = await getBlogs();
  const publicBlogs = blogs
    .filter((b) => b.available)
    .map(({ content: _content, ...rest }) => rest)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  return res.json(publicBlogs);
}
