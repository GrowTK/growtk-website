/**
 * Blog registry and page copy. To publish an article: add a file in ./posts that
 * exports `post: BlogPost`, then add it to `posts` below. The sitemap, the blog
 * index and the article route all read from here.
 */
import type { BlogPost } from "./types";
import { post as supabaseRls } from "./posts/supabase-row-level-security-checklist";
import { post as missedCallTextBack } from "./posts/missed-call-text-back";
import { post as shopifyGohighlevel } from "./posts/shopify-gohighlevel-integration";

/** Newest first. */
export const posts: BlogPost[] = [supabaseRls, missedCallTextBack, shopifyGohighlevel].sort((a, b) => b.published.localeCompare(a.published));

export const postBySlug = (slug: string) => posts.find((p) => p.slug === slug);

/** Words in an article, for the read time. */
export function readMinutes(p: BlogPost) {
  const text = [p.intro, ...p.sections.flatMap((s) => s.blocks.map((b) => JSON.stringify(b))), ...p.faq.map((f) => f.q + f.a)].join(" ");
  return Math.max(3, Math.round(text.split(/\s+/).length / 220));
}

export const blogPage = {
  meta: {
    title: "Blog: automation, AI agents and secure software for service businesses",
    description:
      "Practical guides from Growtk on automating customer operations, AI agents, integrations like Shopify and GoHighLevel, and keeping apps built with AI secure.",
  },
  eyebrow: "Growtk blog",
  title: "Guides for running a business on systems that work together",
  body: "Practical, step by step articles from the engineers who build Growtk's automations, AI agents and integrations. No fluff, no made up numbers.",
  featuredLabel: "Latest",
  allLabel: "All articles",
  labels: {
    blog: "Blog",
    minRead: "min read",
    published: "Published",
    updated: "Updated",
    onThisPage: "On this page",
    takeaways: "Key takeaways",
    faq: "Questions people ask",
    related: "Related at Growtk",
    readNext: "Read next",
    readArticle: "Read the article",
  },
};
