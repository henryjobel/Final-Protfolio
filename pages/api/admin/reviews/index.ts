import type { NextApiRequest, NextApiResponse } from "next";
import { isAdminRequest } from "@/lib/apiAuth";
import { getReviews, saveReviews, Review } from "@/lib/db";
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
    const reviews = await getReviews();

    const newReview: Review = {
      id: uuidv4(),
      name: body.name,
      role: body.role || "",
      company: body.company || "",
      profileImg: body.profileImg || "",
      testimonial: body.testimonial,
    };

    reviews.push(newReview);
    await saveReviews(reviews);
    return res.status(201).json(newReview);
  }

  return res.status(405).end();
}
