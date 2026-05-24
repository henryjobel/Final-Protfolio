import type { NextApiRequest, NextApiResponse } from "next";
import { isAdminRequest } from "@/lib/apiAuth";
import formidable from "formidable";
import { v2 as cloudinary } from "cloudinary";

export const config = {
  api: { bodyParser: false },
};

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") return res.status(405).end();
  if (!(await isAdminRequest(req))) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  const form = formidable({ keepExtensions: true, maxFileSize: 10 * 1024 * 1024 });

  return new Promise((resolve) => {
    form.parse(req, async (err, _fields, files) => {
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

      try {
        const result = await cloudinary.uploader.upload(file.filepath, {
          folder: "portfolio",
          resource_type: "image",
        });
        res.json({ url: result.secure_url });
        resolve(undefined);
      } catch (e: any) {
        res.status(500).json({ error: e.message });
        resolve(undefined);
      }
    });
  });
}
