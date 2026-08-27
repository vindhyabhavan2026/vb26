import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BookOpen, Calendar, ArrowRight, PenLine } from "lucide-react";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";

export const revalidate = 300;

const localImageOverrides: Record<string, { src: string; alt: string }> = {
  "indian-restaurants-in-abu-dhabi-for-families": {
    src: "/blog-images/indian-restaurants-in-abu-dhabi-for-families.png",
    alt: "Vegetarian thali spread at Vindhya Bhavan — ideal for family dining in Abu Dhabi",
  },
  "best-indian-restaurants-abu-dhabi-vegetarian-family-dining": {
    src: "/blog-images/best-indian-restaurants-abu-dhabi-vegetarian-family-dining.avif",
    alt: "Pure vegetarian Indian food for family dining at Vindhya Bhavan, Abu Dhabi",
  },
  "banaras-style-chaat-abu-dhabi-vindhya-bhavan": {
    src: "/blog-images/banaras-style-chaat-abu-dhabi-vindhya-bhavan.jpg",
    alt: "Banaras style chaat spread with pani puri, dahi puri, bhel puri and sev puri at Vindhya Bhavan, Abu Dhabi",
  },
};

export const metadata: Metadata = {
  title: { absolute: "Blog | Indian Vegetarian Food and Recipes | Vindhya Bhavan" },
  description:
    "Read about Indian vegetarian food, chaat, thalis, Jain dining, and life at Vindhya Bhavan Restaurant in Mohammed Bin Zayed City, Abu Dhabi.",
  alternates: { canonical: "https://vindhyabhavan.ae/blog/" },
  openGraph: {
    title: "Blog | Vindhya Bhavan Restaurant Abu Dhabi",
    description:
      "Stories, guides, and food articles from Vindhya Bhavan, Abu Dhabi's pure vegetarian Indian restaurant.",
    url: "https://vindhyabhavan.ae/blog/",
  },
};

const WP_API = "https://vindhyabhavan.ae/blog/wp-json/wp/v2";

type WPPost = {
  id: number;
  slug: string;
  link: string;
  date: string;
  title: { rendered: string };
  excerpt: { rendered: string };
  featured_media: number;
  categories: number[];
};

type WPMedia = {
  id: number;
  source_url: string;
  alt_text: string;
};

type WPCategory = {
  id: number;
  name: string;
  slug: string;
};

async function getPosts(): Promise<WPPost[]> {
  try {
    const res = await fetch(
      `${WP_API}/posts?per_page=100&status=publish&orderby=date&order=desc&_fields=id,slug,link,date,title,excerpt,featured_media,categories`,
      { next: { revalidate: 300 } }
    );
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

async function getMediaMap(ids: number[]): Promise<Map<number, WPMedia>> {
  const map = new Map<number, WPMedia>();
  if (!ids.length) return map;
  // Fetch all media in one request using the include param
  const unique = [...new Set(ids)].filter(Boolean);
  try {
    const res = await fetch(
      `${WP_API}/media?include=${unique.join(",")}&per_page=100&_fields=id,source_url,alt_text`,
      { next: { revalidate: 300 } }
    );
    if (!res.ok) return map;
    const items: WPMedia[] = await res.json();
    for (const item of items) map.set(item.id, item);
  } catch {}
  return map;
}

async function getCategoryMap(ids: number[]): Promise<Map<number, WPCategory>> {
  const map = new Map<number, WPCategory>();
  if (!ids.length) return map;
  const unique = [...new Set(ids)].filter(Boolean);
  try {
    const res = await fetch(
      `${WP_API}/categories?include=${unique.join(",")}&per_page=100&_fields=id,name,slug`,
      { next: { revalidate: 300 } }
    );
    if (!res.ok) return map;
    const items: WPCategory[] = await res.json();
    for (const item of items) map.set(item.id, item);
  } catch {}
  return map;
}

function decodeHtmlEntities(str: string): string {
  // Decode ALL decimal numeric entities: &#8217; &#8211; etc.
  str = str.replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)));
  // Decode ALL hex numeric entities: &#x2019; etc.
  str = str.replace(/&#x([0-9a-fA-F]+);/g, (_, code) => String.fromCharCode(parseInt(code, 16)));
  // Decode named entities
  str = str.replace(/&amp;/gi, "&");
  str = str.replace(/&nbsp;/gi, " ");
  str = str.replace(/&lt;/gi, "<");
  str = str.replace(/&gt;/gi, ">");
  str = str.replace(/&quot;/gi, '"');
  str = str.replace(/&apos;/gi, "'");
  // Convert any remaining curly/smart Unicode quotes to straight (in case already decoded)
  str = str.replace(/[‘’]/g, "'");
  str = str.replace(/[“”]/g, '"');
  str = str.replace(/–/g, "-");
  str = str.replace(/—/g, ",");
  str = str.replace(/…/g, "...");
  return str;
}

function stripHtml(html: string): string {
  // First decode numeric entities BEFORE stripping tags, so entities inside
  // tag attributes don't interfere with the HTML stripping regex
  const decoded = decodeHtmlEntities(html);
  return decoded
    .replace(/<[^>]*>/g, " ")
    .replace(/\s{2,}/g, " ")
    .trim();
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-AE", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function BlogPage() {
  const posts = await getPosts();
  const mediaIds = posts.map((p) => p.featured_media).filter(Boolean);
  const catIds = posts.flatMap((p) => p.categories ?? []);
  const [mediaMap, catMap] = await Promise.all([
    getMediaMap(mediaIds),
    getCategoryMap(catIds),
  ]);

  return (
    <>
      <BreadcrumbJsonLd crumbs={[{ name: "Blog", item: "https://vindhyabhavan.ae/blog/" }]} />
      {/* HERO */}
      <section className="bg-maroon text-cream">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 md:py-16">
          <p className="inline-flex items-center gap-2 text-saffron text-sm tracking-[0.2em] uppercase mb-4">
            <PenLine size={14} aria-hidden /> Vindhya Bhavan Blog
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-bold max-w-2xl">
            Recipes, Guides and Stories from Our Kitchen
          </h1>
          <p className="mt-4 text-cream/80 text-lg max-w-2xl">
            Explore Indian vegetarian food, chaat, thalis, and the flavours that bring Abu Dhabi closer to home.
          </p>
        </div>
      </section>

      {/* POSTS GRID */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12 md:py-16">
        {posts.length === 0 ? (
          <div className="text-center py-16 text-charcoal/50">
            <BookOpen size={40} className="mx-auto mb-4 opacity-40" />
            <p className="text-lg">Posts are loading. Check back in a moment.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, index) => {
              const override = localImageOverrides[post.slug];
              const mediaItem = mediaMap.get(post.featured_media);
              const img = override ?? (mediaItem ? { src: mediaItem.source_url, alt: mediaItem.alt_text || stripHtml(post.title.rendered) } : null);
              const cat = post.categories?.[0] ? (catMap.get(post.categories[0])?.name ?? null) : null;
              const excerpt = stripHtml(post.excerpt.rendered).slice(0, 140);
              const title = stripHtml(post.title.rendered);
              const date = formatDate(post.date);
              const href = `/blog/${post.slug}/`;

              return (
                <article
                  key={post.id}
                  className="group flex flex-col bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow ring-1 ring-charcoal/8"
                >
                  {/* Image */}
                  <Link href={href} className="block relative aspect-[4/3] overflow-hidden bg-saffron/20 shrink-0">
                    {img ? (
                      <Image
                        src={img.src}
                        alt={img.alt}
                        width={800}
                        height={600}
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        priority={index < 3}
                        className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center bg-saffron/10">
                        <BookOpen size={36} className="text-saffron opacity-60" />
                      </div>
                    )}
                  </Link>

                  {/* Body */}
                  <div className="flex flex-col flex-1 p-5">
                    {/* Meta row */}
                    <div className="flex items-center gap-3 mb-3 flex-wrap">
                      {cat && (
                        <span className="text-xs font-medium bg-saffron/20 text-maroon rounded-full px-3 py-0.5">
                          {cat}
                        </span>
                      )}
                      <span className="flex items-center gap-1 text-xs text-[#73706f]">
                        <Calendar size={12} aria-hidden />
                        {date}
                      </span>
                    </div>

                    {/* Title */}
                    <h2 className="font-display text-xl font-semibold text-charcoal leading-snug mb-2">
                      <Link
                        href={href}
                        className="hover:text-maroon transition-colors line-clamp-2"
                      >
                        {title}
                      </Link>
                    </h2>

                    {/* Excerpt */}
                    <p className="text-sm text-charcoal/70 leading-relaxed line-clamp-3 flex-1">
                      {excerpt}
                      {excerpt.length === 140 && "…"}
                    </p>

                    {/* Read more */}
                    <Link
                      href={href}
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-maroon hover:text-lotus transition-colors"
                      aria-label={`Read: ${title}`}
                    >
                      Read article
                      <ArrowRight size={15} aria-hidden />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </>
  );
}
