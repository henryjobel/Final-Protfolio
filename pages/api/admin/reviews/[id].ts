import type { NextApiRequest, NextApiResponse } from "next";
import { isAdminRequest } from "@/lib/apiAuth";
import { getReviews, saveReviews } from "@/lib/db";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (!(await isAdminRequest(req))) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  const { id } = req.query as { id: string };

  if (req.method === "GET") {
    const reviews = await getReviews();
    const review = reviews.find((r) => r.id === id);
    if (!review) return res.status(404).json({ error: "Not found" });
    return res.json(review);
  }

  if (req.method === "PUT") {
    const reviews = await getReviews();
    const index = reviews.findIndex((r) => r.id === id);
    if (index === -1) return res.status(404).json({ error: "Not found" });
    reviews[index] = { ...reviews[index], ...req.body, id };
    await saveReviews(reviews);
    return res.json(reviews[index]);
  }

  if (req.method === "DELETE") {
    const reviews = await getReviews();
    const filtered = reviews.filter((r) => r.id !== id);
    if (filtered.length === reviews.length) return res.status(404).json({ error: "Not found" });
    await saveReviews(filtered);
    return res.json({ success: true });
  }

  return res.status(405).end();
}
