import matter from "gray-matter";

// MDX content is bundled as raw strings via Vite so it works in every runtime
// (build-time prerender and the Cloudflare Worker alike) with no fs access.
const blogFiles = import.meta.glob("/content/blog/*.mdx", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

const caseStudyFiles = import.meta.glob("/content/case-studies/*.mdx", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

const slugOf = (path: string) => path.split("/").pop()!.replace(/\.mdx$/, "");

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  author: string;
  tags: string[];
  featured: boolean;
  published: boolean;
  content: string;
}

export interface CaseStudy {
  slug: string;
  title: string;
  description: string;
  client: string;
  industry: string;
  date: string;
  tags: string[];
  featured: boolean;
  published: boolean;
  results: Array<{ metric: string; value: string; description: string }>;
  content: string;
}

function parseAll<T>(files: Record<string, string>): T[] {
  return Object.entries(files).map(([path, raw]) => {
    const { data, content } = matter(raw);
    return { slug: slugOf(path), content, ...data } as T;
  });
}

export function getBlogPosts(): BlogPost[] {
  return parseAll<BlogPost>(blogFiles)
    .filter((p) => p.published !== false)
    .sort((a, b) => +new Date(b.date) - +new Date(a.date));
}

export function getBlogPost(slug: string): BlogPost | null {
  return getBlogPosts().find((p) => p.slug === slug) ?? null;
}

export function getCaseStudies(): CaseStudy[] {
  return parseAll<CaseStudy>(caseStudyFiles)
    .filter((c) => c.published !== false)
    .sort((a, b) => +new Date(b.date) - +new Date(a.date));
}

export function getCaseStudy(slug: string): CaseStudy | null {
  return getCaseStudies().find((c) => c.slug === slug) ?? null;
}
