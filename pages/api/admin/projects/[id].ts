import type { NextApiRequest, NextApiResponse } from "next";
import { isAdminRequest } from "@/lib/apiAuth";
import { createSupabaseClient } from "@/lib/supabase";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (!(await isAdminRequest(req))) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  const { id } = req.query as { id: string };
  const supabase = createSupabaseClient();

  if (req.method === "GET") {
    const { data, error } = await supabase.from("projects").select("*").eq("id", id).single();
    if (error) return res.status(404).json({ error: "Not found" });
    return res.json(data);
  }

  if (req.method === "PUT") {
    const { data, error } = await supabase
      .from("projects")
      .update({ ...req.body, id })
      .eq("id", id)
      .select()
      .single();
    if (error) return res.status(500).json({ error: error.message });
    return res.json(data);
  }

  if (req.method === "DELETE") {
    const { error } = await supabase.from("projects").delete().eq("id", id);
    if (error) return res.status(500).json({ error: error.message });
    return res.json({ success: true });
  }

  return res.status(405).end();
}
