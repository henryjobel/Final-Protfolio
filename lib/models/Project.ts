import mongoose, { Schema } from "mongoose";

const ProjectSchema = new Schema(
  {
    name: { type: String, required: true },
    description: { type: String, default: "" },
    technologies: [{ type: String }],
    github: { type: String, default: "" },
    demo: { type: String, default: "" },
    image: { type: String, default: "" },
    available: { type: Boolean, default: true },
    type: { type: String, enum: ["dev", "design"], default: "dev" },
  },
  { timestamps: true }
);

// ts-ignore needed due to Mongoose 9 deep type inference
// eslint-disable-next-line @typescript-eslint/no-explicit-any
let ProjectModel: any;
if (mongoose.models["Project"]) {
  ProjectModel = mongoose.models["Project"];
} else {
  // @ts-ignore
  ProjectModel = mongoose.model("Project", ProjectSchema);
}

export default ProjectModel;
