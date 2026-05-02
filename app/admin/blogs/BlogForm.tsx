"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

type BlogData = {
  id?: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  image: string;
  date: string;
  tags: string;
  available: boolean;
};

type Props = {
  initial?: Record<string, any>;
  mode: "new" | "edit";
};

export default function BlogForm({ initial, mode }: Props) {
  const router = useRouter();
  const [form, setForm] = useState<BlogData>({
    title: initial?.title || "",
    slug: initial?.slug || "",
    excerpt: initial?.excerpt || "",
    content: initial?.content || "",
    image: initial?.image || "",
    date: initial?.date || new Date().toLocaleDateString("en-US", { month: "short", year: "numeric" }).toUpperCase(),
    tags: Array.isArray(initial?.tags) ? (initial?.tags as string[]).join(", ") : (initial?.tags as string | undefined) || "",
    available: initial?.available ?? true,
  });
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [tab, setTab] = useState<"write" | "preview">("write");

  function generateSlug(title: string) {
    return title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  }

  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const fd = new FormData();
    fd.append("file", file);
    const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
    const data = await res.json();
    if (data.url) setForm((f) => ({ ...f, image: data.url }));
    setUploading(false);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");

    const payload = {
      ...form,
      tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean),
    };

    const url = mode === "edit" ? `/api/admin/blogs/${initial?.id}` : "/api/admin/blogs";
    const method = mode === "edit" ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (res.ok) {
      router.push("/admin/blogs");
      router.refresh();
    } else {
      setError("Failed to save. Please try again.");
    }
    setSaving(false);
  }

  const inputClass = "w-full bg-[#0E1016] border border-[#2a2d3a] rounded-lg px-4 py-3 text-[#e4ded7] placeholder-[#e4ded7]/30 focus:outline-none focus:border-[#e4ded7]/40 transition text-sm";
  const labelClass = "block text-sm font-medium text-[#e4ded7]/70 mb-2";

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className={labelClass}>Title *</label>
          <input
            required
            value={form.title}
            onChange={(e) => {
              const title = e.target.value;
              setForm((f) => ({
                ...f,
                title,
                slug: f.slug || generateSlug(title),
              }));
            }}
            placeholder="Blog post title"
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Slug (URL)</label>
          <input
            value={form.slug}
            onChange={(e) => setForm((f) => ({ ...f, slug: generateSlug(e.target.value) }))}
            placeholder="blog-post-slug"
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label className={labelClass}>Excerpt (short description)</label>
        <textarea
          value={form.excerpt}
          onChange={(e) => setForm((f) => ({ ...f, excerpt: e.target.value }))}
          rows={2}
          placeholder="A short description of the blog post..."
          className={inputClass}
        />
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <label className={labelClass + " mb-0"}>Content (Markdown) *</label>
          <div className="flex bg-[#0E1016] border border-[#2a2d3a] rounded-lg overflow-hidden">
            <button
              type="button"
              onClick={() => setTab("write")}
              className={`px-4 py-1.5 text-xs font-medium transition ${tab === "write" ? "bg-[#e4ded7] text-[#0E1016]" : "text-[#e4ded7]/50 hover:text-[#e4ded7]"}`}
            >
              Write
            </button>
            <button
              type="button"
              onClick={() => setTab("preview")}
              className={`px-4 py-1.5 text-xs font-medium transition ${tab === "preview" ? "bg-[#e4ded7] text-[#0E1016]" : "text-[#e4ded7]/50 hover:text-[#e4ded7]"}`}
            >
              Preview
            </button>
          </div>
        </div>

        {tab === "write" ? (
          <textarea
            required
            value={form.content}
            onChange={(e) => setForm((f) => ({ ...f, content: e.target.value }))}
            rows={18}
            placeholder="# My Blog Post&#10;&#10;Write your content in Markdown..."
            className={inputClass + " font-mono text-xs leading-relaxed"}
          />
        ) : (
          <div className="w-full bg-[#0E1016] border border-[#2a2d3a] rounded-lg px-6 py-4 min-h-[360px] text-[#e4ded7] prose prose-invert max-w-none text-sm leading-relaxed whitespace-pre-wrap">
            {form.content || <span className="text-[#e4ded7]/30 italic">Nothing to preview yet...</span>}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className={labelClass}>Cover Image</label>
          <div className="space-y-2">
            <input
              value={form.image}
              onChange={(e) => setForm((f) => ({ ...f, image: e.target.value }))}
              placeholder="Image URL or upload"
              className={inputClass}
            />
            <label className="cursor-pointer inline-block bg-[#1a1d27] border border-[#2a2d3a] hover:border-[#e4ded7]/30 text-[#e4ded7]/70 text-sm px-4 py-2 rounded-lg transition">
              {uploading ? "Uploading..." : "Upload Image"}
              <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
            </label>
            {form.image && <img src={form.image} alt="Preview" className="w-24 h-14 rounded object-cover mt-1" />}
          </div>
        </div>
        <div>
          <label className={labelClass}>Date</label>
          <input
            value={form.date}
            onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
            placeholder="MAY 2024"
            className={inputClass}
          />
          <label className={labelClass + " mt-4"}>Tags (comma separated)</label>
          <input
            value={form.tags}
            onChange={(e) => setForm((f) => ({ ...f, tags: e.target.value }))}
            placeholder="React, Next.js, Tutorial"
            className={inputClass}
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          id="available"
          checked={form.available}
          onChange={(e) => setForm((f) => ({ ...f, available: e.target.checked }))}
          className="w-4 h-4 rounded"
        />
        <label htmlFor="available" className="text-sm text-[#e4ded7]/70">
          Published (visible on portfolio)
        </label>
      </div>

      {error && <p className="text-red-400 text-sm bg-red-400/10 px-3 py-2 rounded-lg">{error}</p>}

      <div className="flex gap-4 pt-2">
        <button
          type="submit"
          disabled={saving}
          className="bg-[#e4ded7] text-[#0E1016] font-semibold px-6 py-3 rounded-lg hover:bg-white transition disabled:opacity-50"
        >
          {saving ? "Saving..." : mode === "edit" ? "Update Post" : "Publish Post"}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="px-6 py-3 border border-[#2a2d3a] text-[#e4ded7]/60 rounded-lg hover:text-[#e4ded7] transition"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
