import Link from "next/link";
import { getPublicBlogs } from "@/lib/publicContent";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Blog — Henry Jobel",
  description: "Articles and thoughts on frontend development, design, and technology.",
  alternates: { canonical: "https://www.jobelhenry.com/blog" },
  openGraph: { url: "https://www.jobelhenry.com/blog" },
};

export default async function BlogPage() {
  const blogs = (await getPublicBlogs())
    .filter((b) => b.available)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  return (
    <div className="min-h-screen bg-[#0E1016] py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-14">
          <Link href="/" className="text-[#e4ded7]/50 hover:text-[#e4ded7] text-sm transition mb-6 inline-block">
            ← Back to Portfolio
          </Link>
          <h1 className="text-[64px] font-extrabold text-[#e4ded7] leading-none uppercase tracking-tighter">
            Blog
          </h1>
          <p className="text-[#e4ded7]/50 mt-4">
            Articles on frontend development, design, and the web.
          </p>
        </div>

        {blogs.length === 0 ? (
          <p className="text-[#e4ded7]/40 text-center py-20">No posts yet. Check back soon.</p>
        ) : (
          <div className="space-y-6">
            {blogs.map((blog) => (
              <Link
                key={blog.id}
                href={`/blog/${blog.slug}`}
                className="group flex gap-6 bg-[#1a1d27] border border-[#2a2d3a] rounded-2xl p-6 hover:border-[#e4ded7]/30 transition"
              >
                {blog.image && (
                  <div className="w-32 h-24 rounded-xl overflow-hidden flex-shrink-0">
                    <img src={blog.image} alt={blog.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-[#e4ded7]/40 text-sm">{blog.date}</span>
                    {blog.tags?.slice(0, 2).map((tag) => (
                      <span key={tag} className="text-xs bg-[#0E1016] text-[#e4ded7]/50 px-2 py-0.5 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h2 className="text-[#e4ded7] font-semibold text-xl mb-2 group-hover:text-white transition leading-snug">
                    {blog.title}
                  </h2>
                  {blog.excerpt && (
                    <p className="text-[#e4ded7]/50 text-sm leading-relaxed line-clamp-2">{blog.excerpt}</p>
                  )}
                  <span className="text-[#e4ded7]/40 text-sm mt-3 inline-block group-hover:text-[#e4ded7]/70 transition">
                    Read article →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
