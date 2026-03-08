/**
 * Sitemap Generator for Rav Lanka Travels
 *
 * Fetches all published content from the API and produces a comprehensive
 * sitemap.xml in /public. Run at build-time or via `npm run sitemap`.
 *
 * Usage:
 *   npx tsx scripts/generate-sitemap.ts
 *   API_URL=https://api.ravlankatravels.com/api/v1 npx tsx scripts/generate-sitemap.ts
 */

import { writeFileSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));

const SITE_URL = "https://ravlankatravels.com";
const API_URL =
  process.env.API_URL ||
  process.env.VITE_API_URL ||
  "https://api.ravlankatravels.com/api/v1";

const OUTPUT_PATH = resolve(__dirname, "../public/sitemap.xml");

// ─── Types ──────────────────────────────────────────────────────────────

interface PaginatedResponse<T> {
  data: {
    items: T[];
    meta: {
      page: number;
      totalPages: number;
      hasNextPage: boolean;
    };
  };
}

interface TourSummary {
  slug: string;
  heroImage?: string;
  updatedAt?: string;
  publishedAt?: string;
  createdAt?: string;
}

interface DestinationSummary {
  slug: string;
  coverImage?: string;
  updatedAt?: string;
  publishedAt?: string;
  createdAt?: string;
}

interface ThingToDoSummary {
  slug: string;
  heroImage?: string;
  coverImage?: string;
  updatedAt?: string;
  publishedAt?: string;
  createdAt?: string;
}

interface BlogSummary {
  slug: string;
  coverImage?: string;
  updatedAt?: string;
  publishedAt?: string;
  createdAt?: string;
}

interface SitemapEntry {
  loc: string;
  lastmod?: string;
  changefreq?: string;
  priority?: string;
  images?: { loc: string; title?: string }[];
}

// ─── Helpers ────────────────────────────────────────────────────────────

function toW3CDate(raw?: string): string | undefined {
  if (!raw) return undefined;
  try {
    const d = new Date(raw);
    if (isNaN(d.getTime())) return undefined;
    return d.toISOString().split("T")[0];
  } catch {
    return undefined;
  }
}

function today(): string {
  return new Date().toISOString().split("T")[0];
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

async function fetchJson<T>(url: string): Promise<T | null> {
  try {
    const res = await fetch(url, {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(15_000),
    });
    if (!res.ok) {
      console.warn(`  ⚠ ${url} → ${res.status}`);
      return null;
    }
    return (await res.json()) as T;
  } catch (err) {
    console.warn(`  ⚠ ${url} → ${(err as Error).message}`);
    return null;
  }
}

async function fetchAllPages<T>(
  pathTemplate: (page: number) => string
): Promise<T[]> {
  const items: T[] = [];
  let page = 1;
  const maxPages = 50;

  while (page <= maxPages) {
    const url = `${API_URL}${pathTemplate(page)}`;
    const res = await fetchJson<PaginatedResponse<T>>(url);
    if (!res?.data?.items?.length) break;

    items.push(...res.data.items);

    if (!res.data.meta?.hasNextPage) break;
    page++;
  }
  return items;
}

// ─── Build entries ──────────────────────────────────────────────────────

function buildStaticEntries(): SitemapEntry[] {
  const now = today();
  return [
    {
      loc: `${SITE_URL}/`,
      lastmod: now,
      changefreq: "daily",
      priority: "1.0",
    },
    {
      loc: `${SITE_URL}/tour-packages`,
      lastmod: now,
      changefreq: "daily",
      priority: "0.9",
    },
    {
      loc: `${SITE_URL}/destinations`,
      lastmod: now,
      changefreq: "daily",
      priority: "0.9",
    },
    {
      loc: `${SITE_URL}/things-to-do`,
      lastmod: now,
      changefreq: "daily",
      priority: "0.9",
    },
    {
      loc: `${SITE_URL}/blog`,
      lastmod: now,
      changefreq: "daily",
      priority: "0.9",
    },
    {
      loc: `${SITE_URL}/about`,
      lastmod: now,
      changefreq: "monthly",
      priority: "0.7",
    },
    {
      loc: `${SITE_URL}/contact`,
      lastmod: now,
      changefreq: "monthly",
      priority: "0.7",
    },
  ];
}

function buildTourEntries(tours: TourSummary[]): SitemapEntry[] {
  return tours
    .filter((t) => t.slug)
    .map((tour) => ({
      loc: `${SITE_URL}/tour-packages/${tour.slug}`,
      lastmod: toW3CDate(tour.updatedAt || tour.publishedAt || tour.createdAt),
      changefreq: "weekly",
      priority: "0.8",
      images: tour.heroImage
        ? [{ loc: tour.heroImage, title: tour.slug.replace(/-/g, " ") }]
        : undefined,
    }));
}

function buildDestinationEntries(
  destinations: DestinationSummary[]
): SitemapEntry[] {
  return destinations
    .filter((d) => d.slug)
    .map((dest) => ({
      loc: `${SITE_URL}/destinations/${dest.slug}`,
      lastmod: toW3CDate(dest.updatedAt || dest.publishedAt || dest.createdAt),
      changefreq: "weekly",
      priority: "0.8",
      images: dest.coverImage
        ? [{ loc: dest.coverImage, title: dest.slug.replace(/-/g, " ") }]
        : undefined,
    }));
}

function buildThingsToDoEntries(
  things: ThingToDoSummary[]
): SitemapEntry[] {
  return things
    .filter((t) => t.slug)
    .map((thing) => ({
      loc: `${SITE_URL}/things-to-do/${thing.slug}`,
      lastmod: toW3CDate(
        thing.updatedAt || thing.publishedAt || thing.createdAt
      ),
      changefreq: "weekly",
      priority: "0.8",
      images: (thing.heroImage || thing.coverImage)
        ? [
            {
              loc: (thing.heroImage || thing.coverImage)!,
              title: thing.slug.replace(/-/g, " "),
            },
          ]
        : undefined,
    }));
}

function buildBlogEntries(posts: BlogSummary[]): SitemapEntry[] {
  return posts
    .filter((p) => p.slug)
    .map((post) => ({
      loc: `${SITE_URL}/blog/${post.slug}`,
      lastmod: toW3CDate(post.updatedAt || post.publishedAt || post.createdAt),
      changefreq: "monthly",
      priority: "0.7",
      images: post.coverImage
        ? [{ loc: post.coverImage, title: post.slug.replace(/-/g, " ") }]
        : undefined,
    }));
}

// ─── XML rendering ──────────────────────────────────────────────────────

function renderSitemap(entries: SitemapEntry[]): string {
  const hasImages = entries.some((e) => e.images?.length);

  const namespaces = [
    'xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
    hasImages
      ? 'xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"'
      : "",
  ]
    .filter(Boolean)
    .join("\n    ");

  const urls = entries
    .map((entry) => {
      const parts: string[] = [`    <loc>${escapeXml(entry.loc)}</loc>`];

      if (entry.lastmod) {
        parts.push(`    <lastmod>${entry.lastmod}</lastmod>`);
      }
      if (entry.changefreq) {
        parts.push(`    <changefreq>${entry.changefreq}</changefreq>`);
      }
      if (entry.priority) {
        parts.push(`    <priority>${entry.priority}</priority>`);
      }
      if (entry.images?.length) {
        for (const img of entry.images) {
          parts.push(`    <image:image>`);
          parts.push(`      <image:loc>${escapeXml(img.loc)}</image:loc>`);
          if (img.title) {
            parts.push(
              `      <image:title>${escapeXml(img.title)}</image:title>`
            );
          }
          parts.push(`    </image:image>`);
        }
      }

      return `  <url>\n${parts.join("\n")}\n  </url>`;
    })
    .join("\n");

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    `<urlset ${namespaces}>`,
    urls,
    "</urlset>",
    "",
  ].join("\n");
}

// ─── Main ───────────────────────────────────────────────────────────────

async function main() {
  console.log("🗺  Sitemap Generator — Rav Lanka Travels");
  console.log(`   API: ${API_URL}`);
  console.log(`   Site: ${SITE_URL}\n`);

  const staticEntries = buildStaticEntries();
  console.log(`✓ ${staticEntries.length} static pages`);

  console.log("  Fetching tour packages...");
  const tours = await fetchAllPages<TourSummary>(
    (p) => `/tour-packages/package/summary/?page=${p}`
  );
  const tourEntries = buildTourEntries(tours);
  console.log(`✓ ${tourEntries.length} tour packages`);

  console.log("  Fetching destinations...");
  const destinations = await fetchAllPages<DestinationSummary>(
    (p) => `/destinations/summary/list?page=${p}`
  );
  const destEntries = buildDestinationEntries(destinations);
  console.log(`✓ ${destEntries.length} destinations`);

  console.log("  Fetching things to do...");
  const thingsToDo = await fetchAllPages<ThingToDoSummary>(
    (p) => `/things-to-do/summary/list?page=${p}`
  );
  const thingsEntries = buildThingsToDoEntries(thingsToDo);
  console.log(`✓ ${thingsEntries.length} things to do`);

  console.log("  Fetching blog posts...");
  const blogs = await fetchAllPages<BlogSummary>(
    (p) => `/blogs/summary/list?page=${p}`
  );
  const blogEntries = buildBlogEntries(blogs);
  console.log(`✓ ${blogEntries.length} blog posts`);

  const allEntries = [
    ...staticEntries,
    ...tourEntries,
    ...destEntries,
    ...thingsEntries,
    ...blogEntries,
  ];

  const xml = renderSitemap(allEntries);
  writeFileSync(OUTPUT_PATH, xml, "utf-8");

  console.log(
    `\n✅ Sitemap generated → public/sitemap.xml (${allEntries.length} URLs)\n`
  );
}

main().catch((err) => {
  console.error("❌ Sitemap generation failed:", err);
  process.exit(1);
});
