"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

type Review = {
  id: string;
  name: string;
  role: string;
  company: string;
  profileImg: string;
  testimonial: string;
};

export default function AdminReviews() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/reviews")
      .then((r) => r.json())
      .then((data) => {
        setReviews(Array.isArray(data) ? data : []);
        setLoading(false);
      });
  }, []);

  async function handleDelete(id: string, name: string) {
    if (!confirm(`Delete review from "${name}"?`)) return;
    await fetch(`/api/admin/reviews/${id}`, { method: "DELETE" });
    setReviews((prev) => prev.filter((r) => r.id !== id));
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-[#e4ded7]">Reviews</h1>
          <p className="text-[#e4ded7]/50 mt-1">{reviews.length} testimonials</p>
        </div>
        <Link
          href="/admin/reviews/new"
          className="bg-[#e4ded7] text-[#0E1016] font-semibold px-5 py-2.5 rounded-lg hover:bg-white transition"
        >
          + New Review
        </Link>
      </div>

      {loading ? (
        <div className="text-[#e4ded7]/50 text-center py-20">Loading...</div>
      ) : reviews.length === 0 ? (
        <div className="text-center py-20 text-[#e4ded7]/40">No reviews yet.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="bg-[#1a1d27] border border-[#2a2d3a] rounded-xl p-5"
            >
              <div className="flex items-start gap-4 mb-3">
                {review.profileImg && (
                  <img
                    src={review.profileImg}
                    alt={review.name}
                    className="w-12 h-12 rounded-full object-cover flex-shrink-0"
                  />
                )}
                <div>
                  <p className="text-[#e4ded7] font-semibold">{review.name}</p>
                  <p className="text-[#e4ded7]/50 text-sm">{review.role} @ {review.company}</p>
                </div>
              </div>
              <p className="text-[#e4ded7]/70 text-sm leading-relaxed line-clamp-3">{review.testimonial}</p>
              <div className="flex gap-2 mt-4">
                <Link
                  href={`/admin/reviews/${review.id}`}
                  className="px-4 py-2 bg-[#e4ded7]/10 text-[#e4ded7] rounded-lg text-sm hover:bg-[#e4ded7]/20 transition"
                >
                  Edit
                </Link>
                <button
                  onClick={() => handleDelete(review.id, review.name)}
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
