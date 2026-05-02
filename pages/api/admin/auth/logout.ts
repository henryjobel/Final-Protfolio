import type { NextApiRequest, NextApiResponse } from "next";
import { serialize } from "cookie";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") return res.status(405).end();
  res.setHeader(
    "Set-Cookie",
    serialize("admin_token", "", { httpOnly: true, maxAge: 0, path: "/" })
  );
  return res.json({ success: true });
}
