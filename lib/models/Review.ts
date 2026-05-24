import mongoose, { Schema } from "mongoose";

const ReviewSchema = new Schema(
  {
    name: { type: String, required: true },
    role: { type: String, default: "" },
    company: { type: String, default: "" },
    profileImg: { type: String, default: "" },
    testimonial: { type: String, default: "" },
  },
  { timestamps: true }
);

// eslint-disable-next-line @typescript-eslint/no-explicit-any
let ReviewModel: any;
if (mongoose.models["Review"]) {
  ReviewModel = mongoose.models["Review"];
} else {
  // @ts-ignore
  ReviewModel = mongoose.model("Review", ReviewSchema);
}

export default ReviewModel;
