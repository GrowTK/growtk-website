/**
 * Blog content model. Every article is one typed file in content/blog/posts/,
 * registered in content/blog/index.ts. All copy lives in these files, never in JSX.
 *
 * Inline text (paragraphs, list items, callouts, table cells, FAQ answers) supports
 * two marks only: **bold** and [link text](/path or https://...).
 */

export type BlogCategory = "Security" | "Automation" | "Integrations" | "AI agents" | "Customer operations";

export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h3"; text: string }
  | { type: "list"; items: string[] }
  | { type: "steps"; items: { title: string; text: string }[] }
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "callout"; tone: "tip" | "warning" | "note"; title: string; text: string }
  | { type: "code"; lang: string; code: string };

export type BlogSection = {
  /** Anchor id for the table of contents, kebab-case. */
  id: string;
  heading: string;
  blocks: BlogBlock[];
};

export type BlogPost = {
  slug: string;
  /** H1 on the page. */
  title: string;
  /** <title> tag, under 60 characters, holds the main keyword. */
  seoTitle: string;
  /** Meta description, 140 to 160 characters. */
  description: string;
  /** The search phrase this article is written to rank for. */
  keyword: string;
  category: BlogCategory;
  /** ISO date, YYYY-MM-DD. */
  published: string;
  updated?: string;
  author: { name: string; role: string };
  /** One or two sentences under the title. */
  intro: string;
  cover: { src: string; alt: string };
  /** 3 to 5 one-line takeaways shown in a box near the top. */
  takeaways: string[];
  sections: BlogSection[];
  faq: { q: string; a: string }[];
  /** Closing call to action. */
  cta: { title: string; body: string; label: string; href: string };
  /** Internal pages this article supports (service, solution or work pages). */
  related: { label: string; href: string }[];
};
