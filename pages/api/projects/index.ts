import type { NextApiRequest, NextApiResponse } from "next";
import { getPublicProjects } from "@/lib/publicContent";

export default async function handler(_req: NextApiRequest, res: NextApiResponse) {
  const projects = await getPublicProjects();
  return res.json(projects.filter((p) => p.available));
}
