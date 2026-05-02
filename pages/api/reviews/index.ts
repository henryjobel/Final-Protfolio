import type { NextApiRequest, NextApiResponse } from "next";
import { getReviews } from "@/lib/db";

export default async function handler(_req: NextApiRequest, res: NextApiResponse) {
  const reviews = await getReviews();
  return res.json(reviews);
}
