import { supabase } from "./supabase";

export interface BlogPost {
  id: number;
  title: string;
  slug: string;
  shortDescription: string;
  content: string;
  metaTitle: string;
  metaDescription: string;
  heroImageUrl: string;
  status: string;
  categoryId: number;
  categoryName?: string;
  categorySlug?: string;
  publishedAt: string;
  createdAt: string;
  updatedAt: string;
}

function transformPost(row: Record<string, unknown>): BlogPost {
  return {
    id: row.id as number,
    title: row.title as string,
    slug: row.slug as string,
    shortDescription: (row.short_description as string) || "",
    content: (row.content as string) || "",
    metaTitle: (row.meta_title as string) || (row.title as string),
    metaDescription: (row.meta_description as string) || (row.short_description as string) || "",
    heroImageUrl: (row.hero_image_url as string) || "",
    status: row.status as string,
    categoryId: row.category_id as number,
    categoryName: (row.blog_categories as Record<string, unknown>)?.name as string | undefined,
    categorySlug: (row.blog_categories as Record<string, unknown>)?.slug as string | undefined,
    publishedAt: row.published_at as string,
    createdAt: row.created_at as string,
    updatedAt: row.updated_at as string,
  };
}

export async function getPublishedBlogs(
  page = 1,
  limit = 12
): Promise<{ posts: BlogPost[]; total: number }> {
  const from = (page - 1) * limit;
  const to = from + limit - 1;

  const { data, error, count } = await supabase
    .from("blog_posts")
    .select("*, blog_categories(name, slug)", { count: "exact" })
    .eq("status", "ACTIVE")
    .order("published_at", { ascending: false })
    .range(from, to);

  if (error) throw error;

  return {
    posts: (data || []).map(transformPost),
    total: count || 0,
  };
}

export async function getBlogBySlug(slug: string): Promise<BlogPost | null> {
  const { data, error } = await supabase
    .from("blog_posts")
    .select("*, blog_categories(name, slug)")
    .eq("slug", slug)
    .eq("status", "ACTIVE")
    .single();

  if (error || !data) return null;
  return transformPost(data);
}

export function calculateReadTime(html: string): number {
  const text = html.replace(/<[^>]+>/g, "");
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 230));
}

export function extractHeadings(html: string): { id: string; text: string; level: number }[] {
  const regex = /<h([1-3])[^>]*id="([^"]*)"[^>]*>(.*?)<\/h[1-3]>/gi;
  const headings: { id: string; text: string; level: number }[] = [];
  let match;
  while ((match = regex.exec(html)) !== null) {
    headings.push({
      level: parseInt(match[1]),
      id: match[2],
      text: match[3].replace(/<[^>]+>/g, ""),
    });
  }
  return headings;
}
