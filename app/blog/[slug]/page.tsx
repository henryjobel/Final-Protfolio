import Link from "next/link";
import { getPublicBlogs } from "@/lib/publicContent";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import BlogContent from "./BlogContent";

export const dynamic = "force-dynamic";

type Props = {
  params: { slug: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const blogs = await getPublicBlogs();
  const blog = blogs.find((b) => b.slug === params.slug && b.available);
  if (!blog) return { title: "Post Not Found" };
  return {
    title: `${blog.title} — Henry Jobel`,
    description: blog.excerpt,
    alternates: { canonical: `https://www.jobelhenry.com/blog/${blog.slug}` },
    openGraph: {
      title: blog.title,
      description: blog.excerpt,
      url: `https://www.jobelhenry.com/blog/${blog.slug}`,
      images: blog.image ? [{ url: blog.image }] : [],
    },
  };
}

export default async function BlogPost({ params }: Props) {
  const blogs = await getPublicBlogs();
  const blog = blogs.find((b) => b.slug === params.slug && b.available);
  if (!blog) notFound();

  return (
    <div className="min-h-screen bg-[#0E1016] py-20 px-6">
      <div className="max-w-3xl mx-auto">
        <Link href="/blog" className="text-[#e4ded7]/50 hover:text-[#e4ded7] text-sm transition mb-8 inline-block">
          ← All Posts
        </Link>

        {blog.image && (
          <div className="w-full h-72 rounded-2xl overflow-hidden mb-10">
            <img src={blog.image} alt={blog.title} className="w-full h-full object-cover" />
          </div>
        )}

        <div className="flex items-center gap-3 mb-4">
          <span className="text-[#e4ded7]/40 text-sm">{blog.date}</span>
          {blog.tags?.map((tag) => (
            <span key={tag} className="text-xs bg-[#1a1d27] border border-[#2a2d3a] text-[#e4ded7]/60 px-3 py-1 rounded-full">
              {tag}
            </span>
          ))}
        </div>

        <h1 className="text-4xl md:text-5xl font-bold text-[#e4ded7] leading-tight mb-6">
          {blog.title}
        </h1>

        {blog.excerpt && (
          <p className="text-xl text-[#e4ded7]/60 leading-relaxed mb-10 border-b border-[#2a2d3a] pb-10">
            {blog.excerpt}
          </p>
        )}

        <BlogContent content={blog.content} />

        <div className="mt-16 pt-8 border-t border-[#2a2d3a]">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 bg-[#1a1d27] border border-[#2a2d3a] text-[#e4ded7]/70 hover:text-[#e4ded7] hover:border-[#e4ded7]/30 px-6 py-3 rounded-xl transition"
          >
            ← Back to all posts
          </Link>
        </div>
      </div>
    </div>
  );
}
