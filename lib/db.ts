import fs from "fs/promises";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");

async function readJSON<T>(filename: string): Promise<T> {
  const filePath = path.join(DATA_DIR, filename);
  const content = await fs.readFile(filePath, "utf-8");
  return JSON.parse(content);
}

async function writeJSON<T>(filename: string, data: T): Promise<void> {
  const filePath = path.join(DATA_DIR, filename);
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), "utf-8");
}

// Projects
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

export async function getProjects(): Promise<Project[]> {
  return readJSON<Project[]>("projects.json");
}

export async function saveProjects(projects: Project[]): Promise<void> {
  return writeJSON("projects.json", projects);
}

// Blogs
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

export async function getBlogs(): Promise<Blog[]> {
  return readJSON<Blog[]>("blogs.json");
}

export async function saveBlogs(blogs: Blog[]): Promise<void> {
  return writeJSON("blogs.json", blogs);
}

// Reviews
export type Review = {
  id: string;
  name: string;
  role: string;
  company: string;
  profileImg: string;
  testimonial: string;
};

export async function getReviews(): Promise<Review[]> {
  return readJSON<Review[]>("reviews.json");
}

export async function saveReviews(reviews: Review[]): Promise<void> {
  return writeJSON("reviews.json", reviews);
}

// Settings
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
};

export async function getSettings(): Promise<Settings> {
  return readJSON<Settings>("settings.json");
}

export async function saveSettings(settings: Settings): Promise<void> {
  return writeJSON("settings.json", settings);
}
