"use client";
import { useEffect, useState } from "react";
import BlogCard from "./BlogCard";
import AnimatedWords2 from "../animations/AnimatedWords2";
import { monaSans } from "../fonts/monaSans";
import AnimatedBody from "../animations/AnimatedBody";
import Link from "next/link";
import localBlogs from "../../data/blogs.json";

type Blog = {
  id: string;
  slug: string;
  title: string;
  image: string;
  date: string;
  available: boolean;
};

const Blog = () => {
  const [blogs, setBlogs] = useState<Blog[]>(localBlogs.filter((blog) => blog.available) as Blog[]);

  useEffect(() => {
    fetch("/api/blogs")
      .then((r) => {
        if (!r.ok) throw new Error("Could not load blogs");
        return r.json();
      })
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) setBlogs(data);
      })
      .catch(() => {});
  }, []);

  return (
    <section className="portfolio-section z-10 flex w-full flex-col items-center justify-center py-20 md:py-24 lg:py-28">
      <div
        className={`relative mb-12 flex w-[90%] max-w-[1200px] flex-col items-start justify-between gap-6 text-[var(--pf-text)] lg:flex-row lg:items-end`}
      >
        <div>
          <p className="portfolio-kicker mb-4 text-[13px] font-bold uppercase tracking-[0.28em]">
            Notes
          </p>
          <AnimatedWords2
            title={"Blog"}
            style={`flex max-w-[1120px] flex-row flex-wrap items-start pr-5 text-left ${monaSans.className} text-[clamp(58px,10vw,116px)] font-extrabold uppercase leading-[0.9em] text-[var(--pf-text)]`}
          />
        </div>
        <AnimatedBody
          text="I write articles to reinforce my knowledge and help out others who might be building something similar."
          className="portfolio-muted max-w-[460px] text-left text-[14px] font-semibold uppercase leading-relaxed md:text-[16px] lg:text-right"
        />
      </div>
      <div className="grid w-[90%] max-w-[1200px] grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
        {blogs.map((blog, index) => (
          <BlogCard
            key={blog.id}
            title={blog.title}
            image={blog.image}
            url={`/blog/${blog.slug}`}
            date={blog.date}
            available={blog.available}
            index={index}
          />
        ))}
      </div>
      {blogs.length > 0 && (
        <Link
          href="/blog"
          className="portfolio-chip mt-10 rounded-full px-5 py-3 text-sm font-semibold uppercase tracking-wider transition hover:-translate-y-0.5"
        >
          View all posts →
        </Link>
      )}
    </section>
  );
};

export default Blog;
