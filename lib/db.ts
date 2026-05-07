import { createSupabaseClient } from "./supabase";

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
  const supabase = createSupabaseClient();
  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .order("created_at", { ascending: true });
  if (error) throw new Error(error.message);
  return (data ?? []).map((row) => ({
    id: row.id,
    name: row.name,
    description: row.description,
    technologies: row.technologies ?? [],
    github: row.github ?? "",
    demo: row.demo ?? "",
    image: row.image ?? "",
    available: row.available ?? true,
    type: row.type ?? "dev",
  }));
}

export async function saveProjects(projects: Project[]): Promise<void> {
  const supabase = createSupabaseClient();
  const { error } = await supabase
    .from("projects")
    .upsert(projects.map((p) => ({ ...p })), { onConflict: "id" });
  if (error) throw new Error(error.message);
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
  const supabase = createSupabaseClient();
  const { data, error } = await supabase
    .from("blogs")
    .select("*")
    .order("created_at", { ascending: true });
  if (error) throw new Error(error.message);
  return (data ?? []).map((row) => ({
    id: row.id,
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt ?? "",
    content: row.content ?? "",
    image: row.image ?? "",
    date: row.date ?? "",
    tags: row.tags ?? [],
    available: row.available ?? true,
    createdAt: row.created_at ?? "",
  }));
}

export async function saveBlogs(blogs: Blog[]): Promise<void> {
  const supabase = createSupabaseClient();
  const { error } = await supabase.from("blogs").upsert(
    blogs.map((b) => ({
      id: b.id,
      slug: b.slug,
      title: b.title,
      excerpt: b.excerpt,
      content: b.content,
      image: b.image,
      date: b.date,
      tags: b.tags,
      available: b.available,
      created_at: b.createdAt,
    })),
    { onConflict: "id" }
  );
  if (error) throw new Error(error.message);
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
  const supabase = createSupabaseClient();
  const { data, error } = await supabase
    .from("reviews")
    .select("*")
    .order("created_at", { ascending: true });
  if (error) throw new Error(error.message);
  return (data ?? []).map((row) => ({
    id: row.id,
    name: row.name,
    role: row.role ?? "",
    company: row.company ?? "",
    profileImg: row.profile_img ?? "",
    testimonial: row.testimonial ?? "",
  }));
}

export async function saveReviews(reviews: Review[]): Promise<void> {
  const supabase = createSupabaseClient();
  const { error } = await supabase.from("reviews").upsert(
    reviews.map((r) => ({
      id: r.id,
      name: r.name,
      role: r.role,
      company: r.company,
      profile_img: r.profileImg,
      testimonial: r.testimonial,
    })),
    { onConflict: "id" }
  );
  if (error) throw new Error(error.message);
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
  seo: {
    metaTitle: string;
    metaDescription: string;
    keywords: string;
    ogImage: string;
    googleAnalyticsId: string;
    googleVerification: string;
  };
};

export async function getSettings(): Promise<Settings> {
  const supabase = createSupabaseClient();
  const { data, error } = await supabase
    .from("settings")
    .select("data")
    .eq("id", 1)
    .single();
  if (error) throw new Error(error.message);
  return data.data as Settings;
}

export async function saveSettings(settings: Settings): Promise<void> {
  const supabase = createSupabaseClient();
  const { error } = await supabase
    .from("settings")
    .upsert({ id: 1, data: settings }, { onConflict: "id" });
  if (error) throw new Error(error.message);
}
