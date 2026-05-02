import BlogForm from "../BlogForm";
import { getBlogs } from "@/lib/db";

type Props = { params: { id: string } };

export default async function EditBlog({ params }: Props) {
  const blogs = await getBlogs();
  const blog = blogs.find((b) => b.id === params.id);

  if (!blog) {
    return <div className="text-red-400 text-center py-20">Blog post not found.</div>;
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#e4ded7]">Edit Blog Post</h1>
        <p className="text-[#e4ded7]/50 mt-1">{blog.title}</p>
      </div>
      <div className="bg-[#1a1d27] border border-[#2a2d3a] rounded-2xl p-8">
        <BlogForm mode="edit" initial={{ ...blog, id: params.id }} />
      </div>
    </div>
  );
}
