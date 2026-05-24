import mongoose, { Schema } from "mongoose";

const BlogSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    excerpt: { type: String, default: "" },
    content: { type: String, default: "" },
    image: { type: String, default: "" },
    date: { type: String, default: "" },
    tags: [{ type: String }],
    available: { type: Boolean, default: true },
  },
  { timestamps: true }
);

// eslint-disable-next-line @typescript-eslint/no-explicit-any
let BlogModel: any;
if (mongoose.models["Blog"]) {
  BlogModel = mongoose.models["Blog"];
} else {
  // @ts-ignore
  BlogModel = mongoose.model("Blog", BlogSchema);
}

export default BlogModel;
