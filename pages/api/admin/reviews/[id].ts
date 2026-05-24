import type { NextApiRequest, NextApiResponse } from "next";
import { isAdminRequest } from "@/lib/apiAuth";
import { connectDB } from "@/lib/mongodb";
import ReviewModel from "@/lib/models/Review";

function toJSON(doc: any) {
  return {
    id: doc._id.toString(),
    name: doc.name,
    role: doc.role,
    company: doc.company,
    profileImg: doc.profileImg,
    testimonial: doc.testimonial,
  };
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (!(await isAdminRequest(req))) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  const { id } = req.query as { id: string };
  await connectDB();

  if (req.method === "GET") {
    const doc = await ReviewModel.findById(id);
    if (!doc) return res.status(404).json({ error: "Not found" });
    return res.json(toJSON(doc));
  }

  if (req.method === "PUT") {
    const body = req.body;
    const doc = await ReviewModel.findByIdAndUpdate(
      id,
      {
        name: body.name,
        role: body.role,
        company: body.company,
        profileImg: body.profileImg,
        testimonial: body.testimonial,
      },
      { new: true }
    );
    if (!doc) return res.status(404).json({ error: "Not found" });
    return res.json(toJSON(doc));
  }

  if (req.method === "DELETE") {
    await ReviewModel.findByIdAndDelete(id);
    return res.json({ success: true });
  }

  return res.status(405).end();
}
