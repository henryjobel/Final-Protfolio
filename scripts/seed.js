const fs = require("fs");
const path = require("path");
const mongoose = require("mongoose");

// Load .env.local
const envPath = path.join(__dirname, "../.env.local");
if (fs.existsSync(envPath)) {
  fs.readFileSync(envPath, "utf8")
    .split("\n")
    .forEach((line) => {
      const match = line.match(/^([^#=\s][^=]*)=(.*)$/);
      if (match) process.env[match[1].trim()] = match[2].trim();
    });
}

const MONGODB_URI = process.env.MONGODB_URI;
if (!MONGODB_URI) {
  console.error("MONGODB_URI not found in .env.local");
  process.exit(1);
}

// ── Schemas ─────────────────────────────────────────────────────────────────
const ProjectSchema = new mongoose.Schema(
  {
    name: String,
    description: { type: String, default: "" },
    technologies: { type: [String], default: [] },
    github: { type: String, default: "" },
    demo: { type: String, default: "" },
    image: { type: String, default: "" },
    available: { type: Boolean, default: true },
    type: { type: String, default: "dev" },
  },
  { timestamps: true }
);

const BlogSchema = new mongoose.Schema(
  {
    slug: String,
    title: String,
    excerpt: { type: String, default: "" },
    content: { type: String, default: "" },
    image: { type: String, default: "" },
    date: { type: String, default: "" },
    tags: { type: [String], default: [] },
    available: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const ReviewSchema = new mongoose.Schema(
  {
    name: String,
    role: { type: String, default: "" },
    company: { type: String, default: "" },
    profileImg: { type: String, default: "" },
    testimonial: { type: String, default: "" },
  },
  { timestamps: true }
);

const SettingsSchema = new mongoose.Schema({ data: mongoose.Schema.Types.Mixed });

// ── Data ─────────────────────────────────────────────────────────────────────
const dataDir = path.join(__dirname, "../data");

const projects = JSON.parse(fs.readFileSync(path.join(dataDir, "projects.json"), "utf8"));
const blogs    = JSON.parse(fs.readFileSync(path.join(dataDir, "blogs.json"),    "utf8"));
const reviews  = JSON.parse(fs.readFileSync(path.join(dataDir, "reviews.json"), "utf8"));
const settings = JSON.parse(fs.readFileSync(path.join(dataDir, "settings.json"),"utf8"));

// ── Seed ─────────────────────────────────────────────────────────────────────
async function seed() {
  await mongoose.connect(MONGODB_URI, { bufferCommands: false });
  console.log("Connected to MongoDB");

  const Project  = mongoose.models.Project  || mongoose.model("Project",  ProjectSchema);
  const Blog     = mongoose.models.Blog     || mongoose.model("Blog",     BlogSchema);
  const Review   = mongoose.models.Review   || mongoose.model("Review",   ReviewSchema);
  const Settings = mongoose.models.Settings || mongoose.model("Settings", SettingsSchema);

  // Projects
  await Project.deleteMany({});
  const insertedProjects = await Project.insertMany(
    projects.map(({ id, ...p }) => p)
  );
  console.log(`✓ Projects seeded: ${insertedProjects.length}`);

  // Blogs
  await Blog.deleteMany({});
  const insertedBlogs = await Blog.insertMany(
    blogs.map(({ id, createdAt, ...b }) => b)
  );
  console.log(`✓ Blogs seeded: ${insertedBlogs.length}`);

  // Reviews
  await Review.deleteMany({});
  const insertedReviews = await Review.insertMany(
    reviews.map(({ id, ...r }) => r)
  );
  console.log(`✓ Reviews seeded: ${insertedReviews.length}`);

  // Settings
  await Settings.deleteMany({});
  await Settings.create({ data: settings });
  console.log("✓ Settings seeded");

  await mongoose.disconnect();
  console.log("\nAll data seeded successfully!");
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
