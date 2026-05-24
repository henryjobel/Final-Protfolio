import { connectDB } from "./mongodb";
import ProjectModel from "./models/Project";
import BlogModel from "./models/Blog";
import ReviewModel from "./models/Review";
import SettingsModel from "./models/Settings";

// Types
export type Project = {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  github: string;
  demo: string;
  image: string;
  available: boolean;
  type: "dev" | "design";
};

export type Blog = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  date: string;
  tags: string[];
  available: boolean;
  createdAt: string;
};

export type Review = {
  id: string;
  name: string;
  role: string;
  company: string;
  profileImg: string;
  testimonial: string;
};

export type Settings = {
  hero: {
    name: string;
    tagline: string;
    taglineRight: string;
    bookingUrl: string;
    github: string;
    linkedin: string;
    twitter: string;
    contra: string;
  };
  about: {
    title: string;
    bio1: string;
    bio2: string;
    bio3: string;
    bio4: string;
    frontendTools: string;
    uiLibraries: string;
    designTools: string;
  };
  contact: {
    email: string;
  };
  seo: {
    metaTitle: string;
    metaDescription: string;
    keywords: string;
    ogImage: string;
    googleAnalyticsId: string;
    googleVerification: string;
  };
};

// Projects
export async function getProjects(): Promise<Project[]> {
  await connectDB();
  const docs = await ProjectModel.find().sort({ createdAt: 1 });
  return docs.map((doc: any) => ({
    id: doc._id.toString(),
    name: doc.name,
    description: doc.description ?? "",
    technologies: doc.technologies ?? [],
    github: doc.github ?? "",
    demo: doc.demo ?? "",
    image: doc.image ?? "",
    available: doc.available ?? true,
    type: doc.type ?? "dev",
  }));
}

export async function saveProjects(projects: Project[]): Promise<void> {
  await connectDB();
  for (const p of projects) {
    await ProjectModel.findByIdAndUpdate(
      p.id,
      { name: p.name, description: p.description, technologies: p.technologies, github: p.github, demo: p.demo, image: p.image, available: p.available, type: p.type },
      { upsert: true, new: true }
    );
  }
}

// Blogs
export async function getBlogs(): Promise<Blog[]> {
  await connectDB();
  const docs = await BlogModel.find().sort({ createdAt: 1 });
  return docs.map((doc: any) => ({
    id: doc._id.toString(),
    slug: doc.slug,
    title: doc.title,
    excerpt: doc.excerpt ?? "",
    content: doc.content ?? "",
    image: doc.image ?? "",
    date: doc.date ?? "",
    tags: doc.tags ?? [],
    available: doc.available ?? true,
    createdAt: (doc as any).createdAt?.toISOString() ?? "",
  }));
}

export async function saveBlogs(blogs: Blog[]): Promise<void> {
  await connectDB();
  for (const b of blogs) {
    await BlogModel.findByIdAndUpdate(
      b.id,
      { slug: b.slug, title: b.title, excerpt: b.excerpt, content: b.content, image: b.image, date: b.date, tags: b.tags, available: b.available },
      { upsert: true, new: true }
    );
  }
}

// Reviews
export async function getReviews(): Promise<Review[]> {
  await connectDB();
  const docs = await ReviewModel.find().sort({ createdAt: 1 });
  return docs.map((doc: any) => ({
    id: doc._id.toString(),
    name: doc.name,
    role: doc.role ?? "",
    company: doc.company ?? "",
    profileImg: doc.profileImg ?? "",
    testimonial: doc.testimonial ?? "",
  }));
}

export async function saveReviews(reviews: Review[]): Promise<void> {
  await connectDB();
  for (const r of reviews) {
    await ReviewModel.findByIdAndUpdate(
      r.id,
      { name: r.name, role: r.role, company: r.company, profileImg: r.profileImg, testimonial: r.testimonial },
      { upsert: true, new: true }
    );
  }
}

// Settings
const defaultSettings: Settings = {
  hero: { name: "", tagline: "", taglineRight: "", bookingUrl: "", github: "", linkedin: "", twitter: "", contra: "" },
  about: { title: "", bio1: "", bio2: "", bio3: "", bio4: "", frontendTools: "", uiLibraries: "", designTools: "" },
  contact: { email: "" },
  seo: { metaTitle: "", metaDescription: "", keywords: "", ogImage: "", googleAnalyticsId: "", googleVerification: "" },
};

export async function getSettings(): Promise<Settings> {
  await connectDB();
  const doc = await SettingsModel.findOne();
  if (!doc) return defaultSettings;
  return doc.data as Settings;
}

export async function saveSettings(settings: Settings): Promise<void> {
  await connectDB();
  await SettingsModel.findOneAndUpdate({}, { data: settings }, { upsert: true, new: true });
}
