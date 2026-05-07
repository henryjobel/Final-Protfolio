import type { NextApiRequest, NextApiResponse } from "next";
import { isAdminRequest } from "@/lib/apiAuth";
import { getReviews } from "@/lib/db";
import { createSupabaseClient } from "@/lib/supabase";
import { v4 as uuidv4 } from "uuid";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (!(await isAdminRequest(req))) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  if (req.method === "GET") {
    const reviews = await getReviews();
    return res.json(reviews);
  }

  if (req.method === "POST") {
    const body = req.body;
    const supabase = createSupabaseClient();

    const newReview = {
      id: uuidv4(),
      name: body.name,
      role: body.role || "",
      company: body.company || "",
      profile_img: body.profileImg || "",
      testimonial: body.testimonial || "",
    };

    const { data, error } = await supabase
      .from("reviews")
      .insert(newReview)
      .select()
      .single();

    if (error) return res.status(500).json({ error: error.message });
    return res.status(201).json({ ...data, profileImg: data.profile_img });
  }

  return res.status(405).end();
}
