const API_URL = process.env.NEXT_PUBLIC_API_URL;

export type Profile = {
  translations?: string;
  name: string;
  role: string;
  tagline: string;
  headline?: string;
  about: string;
  email: string;
  location: string | null;
  whatsapp: string | null;
  githubUrl: string | null;
  linkedinUrl: string | null;
  cvUrl: string | null;
};

export type Project = {
  translations?: string;
  id: string;
  slug: string;
  title: string;
  summary: string;
  description: string;
  // case study sections (optional; older CMS deploys don't send them)
  context?: string;
  problem?: string;
  strategy?: string;
  metrics?: string;
  reflection?: string;
  role: string | null;
  techStack: string;
  category: string;
  coverImage: string | null;
  screenshots: string;
  liveUrl?: string | null;
  repoUrl?: string | null;
  featured: boolean;
  accentColor?: string | null;
  createdAt: string;
};

const REVALIDATE_SECONDS = 60;

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null;
const hasStrings = (value: unknown, keys: string[]) => isRecord(value) && keys.every((key) => typeof value[key] === "string");

// Reads the CMS envelope { data } and checks its shape at the boundary; any network,
// HTTP, or shape problem resolves to null so a page can render its empty state.
// revalidate: content refreshes at most every 60s (ISR), no redeploy needed after editing in the CMS.
async function fetchData(path: string): Promise<unknown> {
  if (!API_URL) return null;
  try {
    const response = await fetch(`${API_URL}/api/${path}`, { next: { revalidate: REVALIDATE_SECONDS } });
    if (!response.ok) return null;
    const body: unknown = await response.json();
    return isRecord(body) && "data" in body ? body.data : null;
  } catch {
    return null;
  }
}

const listOf = <T>(data: unknown, requiredKeys: string[]): T[] =>
  Array.isArray(data) ? (data.filter((item) => hasStrings(item, requiredKeys)) as T[]) : [];

const PROJECT_KEYS = ["id", "slug", "title", "summary", "category", "techStack", "screenshots", "createdAt"];

export async function getProfile(): Promise<Profile | null> {
  const data = await fetchData("profile");
  return hasStrings(data, ["name", "role", "tagline", "about", "email"]) ? (data as Profile) : null;
}

export async function getProjects(): Promise<Project[]> {
  return listOf<Project>(await fetchData("projects"), PROJECT_KEYS);
}

// Resume PDF shipped with the landing page; the CMS cvUrl overrides it.
export const RESUME_PATH = "/cv/CV_Muhammad_Faiz_Rizky.pdf";
export const getResumeUrl = (profile: Profile | null) => profile?.cvUrl || RESUME_PATH;

export type Service = {
  translations?: string;
  id: string;
  stage: string;
  icon: string;
  title: string;
  description: string;
  points: string;
  benefits: string;
};

export type Testimonial = {
  translations?: string;
  id: string;
  name: string;
  title: string | null;
  quote: string;
  avatar: string | null;
  rating: number;
};

export const getServices = async () => listOf<Service>(await fetchData("services"), ["id", "title", "description"]);
export const getTestimonials = async () => listOf<Testimonial>(await fetchData("testimonials"), ["id", "name", "quote"]);

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const projects = listOf<Project>(await fetchData(`projects?slug=${encodeURIComponent(slug)}`), PROJECT_KEYS);
  return projects[0] ?? null;
}
