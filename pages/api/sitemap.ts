import type { NextApiRequest, NextApiResponse } from "next";
import { getPublicBlogs } from "@/lib/publicContent";

const BASE_URL = "https://www.jobelhenry.com";

function escapeXml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&apos;",
  }[character]!));
}

export default async function handler(_req: NextApiRequest, res: NextApiResponse) {
  const blogs = (await getPublicBlogs()).filter((blog) => blog.available);
  const urls = [BASE_URL, `${BASE_URL}/blog`, ...blogs.map((blog) => `${BASE_URL}/blog/${encodeURIComponent(blog.slug)}`)];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((url) => `  <url><loc>${escapeXml(url)}</loc></url>`).join("\n")}\n</urlset>`;
  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.setHeader("Cache-Control", "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400");
  return res.status(200).send(xml);
}
