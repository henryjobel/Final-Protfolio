import type { NextApiRequest, NextApiResponse } from "next";
import { isAdminRequest } from "@/lib/apiAuth";
import formidable from "formidable";
import fs from "fs";
import { createSupabaseClient } from "@/lib/supabase";

export const config = {
  api: { bodyParser: false },
};

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") return res.status(405).end();
  if (!(await isAdminRequest(req))) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  const form = formidable({
    keepExtensions: true,
    maxFileSize: 10 * 1024 * 1024,
  });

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
        const fileBuffer = fs.readFileSync(file.filepath);
        const filename = `${Date.now()}-${file.originalFilename ?? "upload"}`;
        const mimetype = file.mimetype ?? "application/octet-stream";

        const supabase = createSupabaseClient();
        const { error: uploadError } = await supabase.storage
          .from("uploads")
          .upload(filename, fileBuffer, { contentType: mimetype, upsert: false });

        fs.unlinkSync(file.filepath);

        if (uploadError) {
          res.status(500).json({ error: uploadError.message });
          return resolve(undefined);
        }

        const { data } = supabase.storage.from("uploads").getPublicUrl(filename);
        res.json({ url: data.publicUrl });
        resolve(undefined);
      } catch (e: any) {
        res.status(500).json({ error: e.message });
        resolve(undefined);
      }
    });
  });
}
