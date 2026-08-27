import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export const revalidate = 300;

const staticPages: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"]; lastModified: string }[] = [
  { path: "/", priority: 1.0, changeFrequency: "weekly", lastModified: "2026-05-14" },
  { path: "/menu/", priority: 0.9, changeFrequency: "weekly", lastModified: "2026-05-14" },
  { path: "/about/", priority: 0.7, changeFrequency: "monthly", lastModified: "2026-05-14" },
  { path: "/contact/", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-05-14" },
  { path: "/grand-opening/", priority: 0.3, changeFrequency: "yearly", lastModified: "2026-05-25" },
  { path: "/blog/", priority: 0.8, changeFrequency: "weekly", lastModified: "2026-05-25" },
  { path: "/gallery/", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-05-14" },
  { path: "/chaat-abu-dhabi/", priority: 0.9, changeFrequency: "monthly", lastModified: "2026-05-26" },
  { path: "/south-indian-breakfast-mbz-city/", priority: 0.9, changeFrequency: "monthly", lastModified: "2026-05-26" },
  { path: "/vegetarian-thali-abu-dhabi/", priority: 0.9, changeFrequency: "monthly", lastModified: "2026-05-26" },
  { path: "/jain-food-abu-dhabi/", priority: 0.9, changeFrequency: "monthly", lastModified: "2026-05-26" },
  { path: "/monthly-tiffin-abu-dhabi/", priority: 0.9, changeFrequency: "monthly", lastModified: "2026-05-26" },
  { path: "/vegetarian-catering-abu-dhabi/", priority: 0.9, changeFrequency: "monthly", lastModified: "2026-05-26" },
  { path: "/delivery-areas/", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-05-26" },
  { path: "/privacy-policy/", priority: 0.3, changeFrequency: "yearly", lastModified: "2026-05-26" },
];

async function getWPBlogPosts(): Promise<MetadataRoute.Sitemap> {
  try {
    const res = await fetch(
      "https://vindhyabhavan.ae/blog/wp-json/wp/v2/posts?per_page=100&status=publish&_fields=slug,modified&orderby=date&order=desc",
      { next: { revalidate: 3600 } }
    );
    if (!res.ok) return [];
    const posts: { slug: string; modified: string }[] = await res.json();
    return posts.map((p) => ({
      url: `${site.url}/blog/${p.slug}/`,
      lastModified: new Date(p.modified),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));
  } catch {
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const wpPosts = await getWPBlogPosts();
  const staticEntries = staticPages.map((p) => ({
    url: `${site.url}${p.path}`,
    lastModified: new Date(p.lastModified),
    changeFrequency: p.changeFrequency,
    priority: p.priority,
  }));
  return [...staticEntries, ...wpPosts];
}
