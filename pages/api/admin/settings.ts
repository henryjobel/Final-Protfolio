import type { NextApiRequest, NextApiResponse } from "next";
import { isAdminRequest } from "@/lib/apiAuth";
import { getSettings, saveSettings } from "@/lib/db";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (!(await isAdminRequest(req))) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  if (req.method === "GET") {
    const settings = await getSettings();
    return res.json(settings);
  }

  if (req.method === "PUT") {
    const current = await getSettings();
    const updated = { ...current, ...req.body };
    await saveSettings(updated);
    return res.json(updated);
  }

  return res.status(405).end();
}
