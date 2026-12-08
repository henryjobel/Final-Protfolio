import type { NextApiRequest, NextApiResponse } from "next";
import { getPublicReviews } from "@/lib/publicContent";

export default async function handler(_req: NextApiRequest, res: NextApiResponse) {
  const reviews = await getPublicReviews();
  return res.json(reviews);
}
