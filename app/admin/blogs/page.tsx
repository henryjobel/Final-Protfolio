"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

type Blog = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  image: string;
  date: string;
  tags: string[];
  available: boolean;
};

export default function AdminBlogs() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/blogs")
      .then((r) => r.json())
      .then((data) => {
        setBlogs(Array.isArray(data) ? data : []);
        setLoading(false);
      });
  }, []);

  async function handleDelete(id: string, title: string) {
    if (!confirm(`Delete "${title}"?`)) return;
    await fetch(`/api/admin/blogs/${id}`, { method: "DELETE" });
    setBlogs((prev) => prev.filter((b) => b.id !== id));
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-[#e4ded7]">Blog Posts</h1>
          <p className="text-[#e4ded7]/50 mt-1">{blogs.length} total</p>
        </div>
        <Link
          href="/admin/blogs/new"
          className="bg-[#e4ded7] text-[#0E1016] font-semibold px-5 py-2.5 rounded-lg hover:bg-white transition"
        >
          + New Post
        </Link>
      </div>

      {loading ? (
        <div className="text-[#e4ded7]/50 text-center py-20">Loading...</div>
      ) : blogs.length === 0 ? (
        <div className="text-center py-20 text-[#e4ded7]/40">No blog posts yet.</div>
      ) : (
        <div className="space-y-4">
          {blogs.map((blog) => (
            <div
              key={blog.id}
              className="bg-[#1a1d27] border border-[#2a2d3a] rounded-xl p-5 flex items-center gap-5"
            >
              {blog.image && (
                <div className="w-20 h-14 rounded-lg overflow-hidden flex-shrink-0 bg-[#0E1016]">
                  <img src={blog.image} alt={blog.title} className="w-full h-full object-cover" />
                </div>
              )}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-[#e4ded7] font-semibold truncate">{blog.title}</h3>
                  <span className={`text-xs px-2 py-0.5 rounded-full flex-shrink-0 ${blog.available ? "bg-green-500/20 text-green-400" : "bg-red-500/20 text-red-400"}`}>
                    {blog.available ? "Published" : "Draft"}
                  </span>
                </div>
                <p className="text-[#e4ded7]/50 text-sm truncate">{blog.excerpt}</p>
                <div className="flex items-center gap-3 mt-2">
                  <span className="text-xs text-[#e4ded7]/40">{blog.date}</span>
                  <div className="flex gap-1">
                    {blog.tags?.slice(0, 3).map((tag) => (
                      <span key={tag} className="text-xs bg-[#0E1016] text-[#e4ded7]/60 px-2 py-0.5 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex gap-2 flex-shrink-0">
                <Link
                  href={`/blog/${blog.slug}`}
                  target="_blank"
                  className="px-3 py-2 bg-[#e4ded7]/5 text-[#e4ded7]/50 rounded-lg text-sm hover:text-[#e4ded7] transition"
                >
                  View
                </Link>
                <Link
                  href={`/admin/blogs/${blog.id}`}
                  className="px-4 py-2 bg-[#e4ded7]/10 text-[#e4ded7] rounded-lg text-sm hover:bg-[#e4ded7]/20 transition"
                >
                  Edit
                </Link>
                <button
                  onClick={() => handleDelete(blog.id, blog.title)}
                  className="px-4 py-2 bg-red-500/10 text-red-400 rounded-lg text-sm hover:bg-red-500/20 transition"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
