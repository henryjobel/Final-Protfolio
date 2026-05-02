import { NextApiRequest } from "next";
import { verifyToken } from "./auth";

export async function isAdminRequest(req: NextApiRequest): Promise<boolean> {
  const token = req.cookies["admin_token"];
  if (!token) return false;
  const payload = await verifyToken(token);
  return !!payload;
}
