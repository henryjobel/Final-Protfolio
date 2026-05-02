"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

type ProjectData = {
  id?: string;
  name: string;
  description: string;
  technologies: string;
  github: string;
  demo: string;
  image: string;
  available: boolean;
  type: "dev" | "design";
};

type Props = {
  initial?: Record<string, any>;
  mode: "new" | "edit";
};

export default function ProjectForm({ initial, mode }: Props) {
  const router = useRouter();
  const [form, setForm] = useState<ProjectData>({
    name: initial?.name || "",
    description: initial?.description || "",
    technologies: Array.isArray(initial?.technologies)
      ? (initial?.technologies as string[]).join(", ")
      : (initial?.technologies as string | undefined) || "",
    github: initial?.github || "",
    demo: initial?.demo || "",
    image: initial?.image || "",
    available: initial?.available ?? true,
    type: (initial?.type as "dev" | "design") || "dev",
  });
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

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
      technologies: form.technologies.split(",").map((t) => t.trim()).filter(Boolean),
    };

    const url = mode === "edit" ? `/api/admin/projects/${initial?.id}` : "/api/admin/projects";
    const method = mode === "edit" ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (res.ok) {
      router.push("/admin/projects");
      router.refresh();
    } else {
      setError("Failed to save. Please try again.");
    }
    setSaving(false);
  }

  const inputClass = "w-full bg-[#0E1016] border border-[#2a2d3a] rounded-lg px-4 py-3 text-[#e4ded7] placeholder-[#e4ded7]/30 focus:outline-none focus:border-[#e4ded7]/40 transition text-sm";
  const labelClass = "block text-sm font-medium text-[#e4ded7]/70 mb-2";

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className={labelClass}>Project Name *</label>
          <input
            required
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            placeholder="e.g. My Awesome Project"
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Type</label>
          <select
            value={form.type}
            onChange={(e) => setForm((f) => ({ ...f, type: e.target.value as "dev" | "design" }))}
            className={inputClass}
          >
            <option value="dev">Development</option>
            <option value="design">Design</option>
          </select>
        </div>
      </div>

      <div>
        <label className={labelClass}>Description *</label>
        <textarea
          required
          value={form.description}
          onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
          rows={3}
          placeholder="Short project description..."
          className={inputClass}
        />
      </div>

      <div>
        <label className={labelClass}>Technologies (comma separated)</label>
        <input
          value={form.technologies}
          onChange={(e) => setForm((f) => ({ ...f, technologies: e.target.value }))}
          placeholder="React, Next.js, Tailwind CSS"
          className={inputClass}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className={labelClass}>GitHub URL</label>
          <input
            value={form.github}
            onChange={(e) => setForm((f) => ({ ...f, github: e.target.value }))}
            placeholder="https://github.com/..."
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Demo URL</label>
          <input
            value={form.demo}
            onChange={(e) => setForm((f) => ({ ...f, demo: e.target.value }))}
            placeholder="https://yourproject.vercel.app"
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label className={labelClass}>Project Image</label>
        <div className="space-y-3">
          <input
            value={form.image}
            onChange={(e) => setForm((f) => ({ ...f, image: e.target.value }))}
            placeholder="Image URL or upload below"
            className={inputClass}
          />
          <div className="flex items-center gap-4">
            <label className="cursor-pointer bg-[#1a1d27] border border-[#2a2d3a] hover:border-[#e4ded7]/30 text-[#e4ded7]/70 text-sm px-4 py-2.5 rounded-lg transition">
              {uploading ? "Uploading..." : "Upload Image"}
              <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
            </label>
            {form.image && (
              <img src={form.image} alt="Preview" className="w-12 h-12 rounded-lg object-cover" />
            )}
          </div>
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
          Show on portfolio (available)
        </label>
      </div>

      {error && <p className="text-red-400 text-sm bg-red-400/10 px-3 py-2 rounded-lg">{error}</p>}

      <div className="flex gap-4 pt-2">
        <button
          type="submit"
          disabled={saving}
          className="bg-[#e4ded7] text-[#0E1016] font-semibold px-6 py-3 rounded-lg hover:bg-white transition disabled:opacity-50"
        >
          {saving ? "Saving..." : mode === "edit" ? "Update Project" : "Create Project"}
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
