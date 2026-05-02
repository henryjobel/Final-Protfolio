import type { NextApiRequest, NextApiResponse } from "next";
import { getProjects } from "@/lib/db";

export default async function handler(_req: NextApiRequest, res: NextApiResponse) {
  const projects = await getProjects();
  return res.json(projects.filter((p) => p.available));
}
