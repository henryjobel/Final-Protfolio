"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function Dashboard() {
  const [counts, setCounts] = useState({ projects: 0, blogs: 0, reviews: 0 });

  useEffect(() => {
    Promise.all([
      fetch("/api/admin/projects").then((r) => r.json()),
      fetch("/api/admin/blogs").then((r) => r.json()),
      fetch("/api/admin/reviews").then((r) => r.json()),
    ]).then(([projects, blogs, reviews]) => {
      setCounts({
        projects: Array.isArray(projects) ? projects.length : 0,
        blogs: Array.isArray(blogs) ? blogs.length : 0,
        reviews: Array.isArray(reviews) ? reviews.length : 0,
      });
    });
  }, []);

  const cards = [
    { label: "Projects", count: counts.projects, href: "/admin/projects", icon: "◈", color: "from-blue-500/20 to-blue-600/10" },
    { label: "Blog Posts", count: counts.blogs, href: "/admin/blogs", icon: "✎", color: "from-green-500/20 to-green-600/10" },
    { label: "Reviews", count: counts.reviews, href: "/admin/reviews", icon: "★", color: "from-yellow-500/20 to-yellow-600/10" },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#e4ded7]">Dashboard</h1>
        <p className="text-[#e4ded7]/50 mt-1">Manage your portfolio content</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {cards.map((card) => (
          <Link
            key={card.label}
            href={card.href}
            className={`bg-gradient-to-br ${card.color} border border-[#2a2d3a] rounded-2xl p-6 hover:border-[#e4ded7]/30 transition group`}
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-2xl">{card.icon}</span>
              <span className="text-4xl font-bold text-[#e4ded7]">{card.count}</span>
            </div>
            <p className="text-[#e4ded7]/70 font-medium group-hover:text-[#e4ded7] transition">{card.label}</p>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link
          href="/admin/projects/new"
          className="flex items-center gap-3 bg-[#1a1d27] border border-[#2a2d3a] rounded-xl p-5 hover:border-[#e4ded7]/30 transition"
        >
          <span className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center text-blue-400">+</span>
          <span className="text-[#e4ded7]/70 font-medium">New Project</span>
        </Link>
        <Link
          href="/admin/blogs/new"
          className="flex items-center gap-3 bg-[#1a1d27] border border-[#2a2d3a] rounded-xl p-5 hover:border-[#e4ded7]/30 transition"
        >
          <span className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center text-green-400">+</span>
          <span className="text-[#e4ded7]/70 font-medium">New Blog Post</span>
        </Link>
        <Link
          href="/admin/reviews/new"
          className="flex items-center gap-3 bg-[#1a1d27] border border-[#2a2d3a] rounded-xl p-5 hover:border-[#e4ded7]/30 transition"
        >
          <span className="w-10 h-10 bg-yellow-500/20 rounded-lg flex items-center justify-center text-yellow-400">+</span>
          <span className="text-[#e4ded7]/70 font-medium">New Review</span>
        </Link>
      </div>
    </div>
  );
}
