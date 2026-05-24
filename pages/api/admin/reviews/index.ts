import type { NextApiRequest, NextApiResponse } from "next";
import { isAdminRequest } from "@/lib/apiAuth";
import { getReviews } from "@/lib/db";
import { connectDB } from "@/lib/mongodb";
import ReviewModel from "@/lib/models/Review";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (!(await isAdminRequest(req))) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  if (req.method === "GET") {
    const reviews = await getReviews();
    return res.json(reviews);
  }

  if (req.method === "POST") {
    await connectDB();
    const body = req.body;
    const doc = await ReviewModel.create({
      name: body.name,
      role: body.role || "",
      company: body.company || "",
      profileImg: body.profileImg || "",
      testimonial: body.testimonial || "",
    });
    return res.status(201).json({
      id: doc._id.toString(),
      name: doc.name,
      role: doc.role,
      company: doc.company,
      profileImg: doc.profileImg,
      testimonial: doc.testimonial,
    });
  }

  return res.status(405).end();
}
