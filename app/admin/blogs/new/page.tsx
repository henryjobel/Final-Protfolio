import BlogForm from "../BlogForm";

export default function NewBlog() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#e4ded7]">New Blog Post</h1>
        <p className="text-[#e4ded7]/50 mt-1">Write a new article for your portfolio</p>
      </div>
      <div className="bg-[#1a1d27] border border-[#2a2d3a] rounded-2xl p-8">
        <BlogForm mode="new" />
      </div>
    </div>
  );
}
