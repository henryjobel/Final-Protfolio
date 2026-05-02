import type { NextApiRequest, NextApiResponse } from "next";
import { isAdminRequest } from "@/lib/apiAuth";
import { writeFile, mkdir } from "fs/promises";
import path from "path";
import formidable from "formidable";
import fs from "fs";

export const config = {
  api: { bodyParser: false },
};

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") return res.status(405).end();
  if (!(await isAdminRequest(req))) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  const uploadsDir = path.join(process.cwd(), "public", "uploads");
  await mkdir(uploadsDir, { recursive: true });

  const form = formidable({
    uploadDir: uploadsDir,
    keepExtensions: true,
    maxFileSize: 10 * 1024 * 1024,
  });

  return new Promise((resolve) => {
    form.parse(req, (err, _fields, files) => {
      if (err) {
        res.status(500).json({ error: "Upload failed" });
        return resolve(undefined);
      }

      const fileArray = Array.isArray(files.file) ? files.file : [files.file];
      const file = fileArray[0];

      if (!file) {
        res.status(400).json({ error: "No file" });
        return resolve(undefined);
      }

      const filename = path.basename(file.filepath);
      res.json({ url: `/uploads/${filename}` });
      resolve(undefined);
    });
  });
}
