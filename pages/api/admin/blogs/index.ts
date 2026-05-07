import type { NextApiRequest, NextApiResponse } from "next";
import { isAdminRequest } from "@/lib/apiAuth";
import { getBlogs } from "@/lib/db";
import { createSupabaseClient } from "@/lib/supabase";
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
    const supabase = createSupabaseClient();

    const slug =
      body.slug ||
      body.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");

    const newBlog = {
      id: uuidv4(),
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
      created_at: new Date().toISOString(),
    };

    const { data, error } = await supabase
      .from("blogs")
      .insert(newBlog)
      .select()
      .single();

    if (error) return res.status(500).json({ error: error.message });
    return res.status(201).json({ ...data, createdAt: data.created_at });
  }

  return res.status(405).end();
}
