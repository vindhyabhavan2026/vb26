import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar, ArrowLeft, Tag } from "lucide-react";
import CtaRow from "@/components/CtaRow";

// ISR: revalidate cached blog pages every hour; never force-dynamic.
// New slugs not listed in generateStaticParams fall through to on-demand ISR.
export const revalidate = 3600;

const localImageOverrides: Record<string, { source_url: string; alt_text: string }> = {
  "indian-restaurants-in-abu-dhabi-for-families": {
    source_url: "/blog-images/indian-restaurants-in-abu-dhabi-for-families.png",
    alt_text: "Vegetarian thali spread at Vindhya Bhavan — ideal for family dining in Abu Dhabi",
  },
  "best-indian-restaurants-abu-dhabi-vegetarian-family-dining": {
    source_url: "/blog-images/best-indian-restaurants-abu-dhabi-vegetarian-family-dining.avif",
    alt_text: "Pure vegetarian Indian food for family dining at Vindhya Bhavan, Abu Dhabi",
  },
  "banaras-style-chaat-abu-dhabi-vindhya-bhavan": {
    source_url: "/blog-images/banaras-style-chaat-abu-dhabi-vindhya-bhavan.jpg",
    alt_text: "Banaras style chaat spread with pani puri, dahi puri, bhel puri and sev puri at Vindhya Bhavan, Abu Dhabi",
  },
};

const AZURE = "https://vindhyabhavan-blog.azurewebsites.net";

type WPPost = {
  id: number;
  slug: string;
  date: string;
  modified: string;
  title: { rendered: string };
  content: { rendered: string };
  excerpt: { rendered: string };
  _embedded?: {
    "wp:featuredmedia"?: Array<{
      source_url: string;
      alt_text: string;
    }>;
    "wp:term"?: Array<Array<{ id: number; name: string; slug: string }>>;
  };
};

// Pre-build all known post slugs at deploy time so they land in the edge cache.
export async function generateStaticParams(): Promise<Array<{ slug: string }>> {
  try {
    const res = await fetch(
      `${AZURE}/wp-json/wp/v2/posts?per_page=100&_fields=slug&status=publish`,
      { next: { revalidate: 3600 } }
    );
    if (!res.ok) return [];
    const posts: Array<{ slug: string }> = await res.json();
    return posts.map((p) => ({ slug: p.slug }));
  } catch {
    return [];
  }
}

async function getPost(slug: string): Promise<WPPost | null> {
  try {
    const res = await fetch(
      `${AZURE}/wp-json/wp/v2/posts?slug=${encodeURIComponent(slug)}&_embed=1&status=publish`,
      { next: { revalidate: 3600 } }
    );
    if (!res.ok) return null;
    const posts: WPPost[] = await res.json();
    return posts[0] ?? null;
  } catch {
    return null;
  }
}

function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, "").replace(/&[a-z]+;/gi, " ").trim();
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-AE", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function cleanContent(html: string): string {
  return html
    .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, "")
    .replace(/<img(?![^>]*\bloading\s*=)/gi, '<img loading="lazy"')
    .trim();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};
  const rawTitle = stripHtml(post.title.rendered);
  // Cap at ~55 chars so the full SERP title (with site suffix) stays under 60.
  const title = rawTitle.length > 55 ? rawTitle.slice(0, 52) + "..." : rawTitle;
  const description = stripHtml(post.excerpt.rendered).slice(0, 155);
  const img = post._embedded?.["wp:featuredmedia"]?.[0]?.source_url;
  const canonical = `https://vindhyabhavan.ae/blog/${slug}/`;
  return {
    title: { absolute: `${title} | Vindhya Bhavan` },
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      ...(img ? { images: [{ url: img }] } : {}),
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const title = stripHtml(post.title.rendered);
  const date = formatDate(post.date);
  const img = localImageOverrides[slug] ?? post._embedded?.["wp:featuredmedia"]?.[0];
  const terms = post._embedded?.["wp:term"]?.[0];
  const cat = terms?.find((t) => t.slug !== "uncategorized");
  const content = cleanContent(post.content.rendered);
  const canonical = `https://vindhyabhavan.ae/blog/${slug}/`;

  // BlogPosting schema (C4)
  const blogPosting = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description: stripHtml(post.excerpt.rendered).slice(0, 155),
    author: {
      "@type": "Organization",
      name: "Vindhya Bhavan Restaurant",
      url: "https://vindhyabhavan.ae/",
    },
    publisher: {
      "@type": "Organization",
      name: "Vindhya Bhavan Restaurant",
      url: "https://vindhyabhavan.ae/",
      logo: { "@type": "ImageObject", url: "https://vindhyabhavan.ae/logo-hero.webp" },
    },
    datePublished: post.date,
    dateModified: post.modified || post.date,
    ...(img?.source_url
      ? { image: { "@type": "ImageObject", url: img.source_url } }
      : {}),
    mainEntityOfPage: { "@type": "WebPage", "@id": canonical },
    url: canonical,
    inLanguage: "en-AE",
  };

  // BreadcrumbList schema (C5)
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://vindhyabhavan.ae/" },
      { "@type": "ListItem", position: 2, name: "Blog", item: "https://vindhyabhavan.ae/blog/" },
      { "@type": "ListItem", position: 3, name: title, item: canonical },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPosting) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />

      {/* HERO */}
      <section className="bg-maroon text-cream">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 pt-8 pb-10 md:pb-14">
          {/* Breadcrumb nav (visible) */}
          <nav aria-label="breadcrumb" className="flex items-center gap-1.5 text-[#c59b92] text-sm mb-6">
            <Link href="/" className="hover:text-saffron transition-colors">Home</Link>
            <span aria-hidden>/</span>
            <Link href="/blog/" className="hover:text-saffron transition-colors">Blog</Link>
            <span aria-hidden>/</span>
            <span className="text-cream/80 truncate max-w-[240px]">{title}</span>
          </nav>

          {/* Category + date */}
          <div className="flex items-center gap-3 flex-wrap mb-5">
            {cat && (
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold bg-saffron/25 text-[#ffc25c] rounded-full px-3 py-0.5 uppercase tracking-wide">
                <Tag size={11} aria-hidden />
                {cat.name}
              </span>
            )}
            <span className="flex items-center gap-1.5 text-sm text-cream/75">
              <Calendar size={13} aria-hidden />
              {date}
            </span>
          </div>

          <h1 className="font-display text-3xl md:text-5xl font-bold leading-tight max-w-3xl">
            {title}
          </h1>
        </div>
      </section>

      {/* FEATURED IMAGE */}
      {img?.source_url && (
        <div className="bg-cream">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 pt-8">
            <div className="relative rounded-2xl overflow-hidden shadow-md aspect-[4/3] sm:aspect-[16/9]">
              <Image
                src={img.source_url}
                alt={img.alt_text || title}
                fill
                sizes="(min-width: 1024px) 896px, 100vw"
                className="object-cover object-center"
                priority
              />
            </div>
          </div>
        </div>
      )}

      {/* ARTICLE CONTENT */}
      <div className="bg-cream">
        <article className="mx-auto max-w-3xl px-4 sm:px-6 py-10 md:py-14">
          <div
            className="wp-content"
            dangerouslySetInnerHTML={{ __html: content }}
          />

          {/* Back to blog */}
          <div className="mt-12 pt-8 border-t border-charcoal/10">
            <Link
              href="/blog/"
              className="inline-flex items-center gap-2 text-sm font-medium text-maroon hover:text-lotus transition-colors"
            >
              <ArrowLeft size={15} aria-hidden />
              Back to all articles
            </Link>
          </div>
        </article>
      </div>

      {/* CTA */}
      <section className="bg-saffron/15 border-t border-saffron/30">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 text-center">
          <h2 className="font-display text-3xl md:text-4xl text-maroon mb-3">
            Come eat with us
          </h2>
          <p className="text-charcoal/70 mb-7 max-w-xl mx-auto">
            Shabiya ME-10, near Al Surour Park, Mohammed Bin Zayed City, Abu Dhabi.
            Open every day, 6:30 AM to 11:30 PM.
          </p>
          <CtaRow centered />
        </div>
      </section>
    </>
  );
}
