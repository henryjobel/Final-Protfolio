"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

type ReviewData = {
  id?: string;
  name: string;
  role: string;
  company: string;
  profileImg: string;
  testimonial: string;
};

type Props = {
  initial?: Record<string, any>;
  mode: "new" | "edit";
};

export default function ReviewForm({ initial, mode }: Props) {
  const router = useRouter();
  const [form, setForm] = useState<ReviewData>({
    name: initial?.name || "",
    role: initial?.role || "",
    company: initial?.company || "",
    profileImg: initial?.profileImg || "",
    testimonial: initial?.testimonial || "",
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
    if (data.url) setForm((f) => ({ ...f, profileImg: data.url }));
    setUploading(false);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");

    const url = mode === "edit" ? `/api/admin/reviews/${initial?.id}` : "/api/admin/reviews";
    const method = mode === "edit" ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (res.ok) {
      router.push("/admin/reviews");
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
          <label className={labelClass}>Name *</label>
          <input
            required
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            placeholder="John Doe"
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Role</label>
          <input
            value={form.role}
            onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))}
            placeholder="CEO"
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label className={labelClass}>Company</label>
        <input
          value={form.company}
          onChange={(e) => setForm((f) => ({ ...f, company: e.target.value }))}
          placeholder="Company Name"
          className={inputClass}
        />
      </div>

      <div>
        <label className={labelClass}>Profile Photo</label>
        <div className="space-y-2">
          <input
            value={form.profileImg}
            onChange={(e) => setForm((f) => ({ ...f, profileImg: e.target.value }))}
            placeholder="Image URL or upload"
            className={inputClass}
          />
          <div className="flex items-center gap-3">
            <label className="cursor-pointer inline-block bg-[#1a1d27] border border-[#2a2d3a] hover:border-[#e4ded7]/30 text-[#e4ded7]/70 text-sm px-4 py-2 rounded-lg transition">
              {uploading ? "Uploading..." : "Upload Photo"}
              <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
            </label>
            {form.profileImg && (
              <img src={form.profileImg} alt="Preview" className="w-10 h-10 rounded-full object-cover" />
            )}
          </div>
        </div>
      </div>

      <div>
        <label className={labelClass}>Testimonial *</label>
        <textarea
          required
          value={form.testimonial}
          onChange={(e) => setForm((f) => ({ ...f, testimonial: e.target.value }))}
          rows={5}
          placeholder="What did they say about your work?"
          className={inputClass}
        />
      </div>

      {error && <p className="text-red-400 text-sm bg-red-400/10 px-3 py-2 rounded-lg">{error}</p>}

      <div className="flex gap-4 pt-2">
        <button
          type="submit"
          disabled={saving}
          className="bg-[#e4ded7] text-[#0E1016] font-semibold px-6 py-3 rounded-lg hover:bg-white transition disabled:opacity-50"
        >
          {saving ? "Saving..." : mode === "edit" ? "Update Review" : "Add Review"}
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
