import type { Blog, Project, Review } from "./db";
import fallbackProjects from "../data/projects.json";
import fallbackBlogs from "../data/blogs.json";
import fallbackReviews from "../data/reviews.json";

async function withFallback<T>(
  collection: string,
  load: () => Promise<T[]>,
  fallback: T[]
): Promise<T[]> {
  try {
    const data = await load();
    return data.length > 0 ? data : fallback;
  } catch (error) {
    console.error(`Could not load ${collection} from database; using local content.`, error);
    return fallback;
  }
}

export function getPublicProjects(): Promise<Project[]> {
  return withFallback("projects", async () => (await import("./db")).getProjects(), fallbackProjects as Project[]);
}

export function getPublicBlogs(): Promise<Blog[]> {
  return withFallback("blogs", async () => (await import("./db")).getBlogs(), fallbackBlogs as Blog[]);
}

export function getPublicReviews(): Promise<Review[]> {
  return withFallback("reviews", async () => (await import("./db")).getReviews(), fallbackReviews as Review[]);
}
