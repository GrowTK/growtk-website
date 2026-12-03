/**
 * Shared content primitives. Copy lives in content/*.ts, never inside components.
 *
 * One file per page: content/home.ts, content/about.ts, content/contact.ts ...
 * Shared chrome (nav, footer) lives in content/site.ts.
 * Components import the typed object and render it. That keeps copy edits in one
 * place and out of JSX.
 *
 * Rule that applies to every string in these files: no em dashes or en dashes.
 * Use a period, comma, colon, or parentheses.
 */

/** A link. `href` is an internal route or an absolute URL. */
export type Link = {
  label: string;
  href: string;
  /** Optional lucide-react icon name, resolved by the component. */
  icon?: string;
  external?: boolean;
  /** Optional one line description shown under the label in dropdowns. */
  desc?: string;
};

/** A nav entry, optionally with a dropdown / mega-menu group. */
export type NavItem = Link & {
  children?: Link[];
  /** Dropdown style: "thumbs" shows industry figure thumbnails (default), "list" shows icon tiles and labels. */
  menu?: "thumbs" | "list";
  /** Label of the "see all" row at the bottom of the dropdown. */
  seeAll?: string;
  /** Mega menu columns on desktop. `children` stays the flat list for mobile. */
  groups?: { title: string; links: Link[] }[];
};

/** A call to action. `variant` maps to the button styles. */
export type Cta = Link & {
  variant?: "primary" | "secondary" | "ghost";
};

/** An image with real alt text in the brand voice. */
export type Img = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  caption?: string;
};

/** One row in the ImageStatement step stack. `icon` keys a lookup in the component. */
export type StatementStep = {
  icon: "visit" | "leak" | "fix";
  title: string;
  body: string;
};

/** Small tracked label above a heading. Not a heading itself. */
export type Eyebrow = string;

/** The standard heading block a section opens with. */
export type SectionHeading = {
  eyebrow?: Eyebrow;
  title: string;
  body?: string;
};

export type Feature = {
  /** lucide-react icon name, e.g. "ShieldCheck". */
  icon?: string;
  title: string;
  body: string;
  href?: string;
  image?: Img;
};

export type Stat = {
  value: string;
  label: string;
  /** Optional numeric target so a count-up animation can use it. */
  to?: number;
  suffix?: string;
};

export type Testimonial = {
  quote: string;
  name: string;
  role?: string;
  avatar?: Img;
};

export type PriceTier = {
  name: string;
  price: string;
  period?: string;
  body?: string;
  features: string[];
  cta?: Cta;
  featured?: boolean;
};

/**
 * Anything the booking widget can be opened against: a tour, a class, a
 * table, an appointment slot. `Tour` (content/demo.ts) and `BookableTour`
 * (components/sections/contact/contact-03.tsx) already satisfy this
 * structurally, so real per-site content needs no rewrite to use it.
 */
export type Activity = {
  title: string;
  /** Falls back to a slugified title when absent (see components/booking). */
  id?: string;
  duration?: string;
  price?: string;
  capacity?: number;
  image?: Img;
  tags?: string[];
};

export type FaqItem = {
  q: string;
  a: string;
};

/** A named team member. No photo field: use an initials/monogram avatar until a real headshot exists. */
export type TeamMember = {
  name: string;
  role: string;
  bio: string;
  initials: string;
  skills?: string[];
  links?: Link[];
};

export type Step = {
  n: number;
  title: string;
  body: string;
};

/** A showcased project card, linked through to its own detail page at /work/[slug]. */
export type Project = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  /** Centered logo mark shown on the thumbnail and carried into the detail hero. */
  logo: Img;
  /** "square" for a mark like a face or icon (sized by height); omit for a wide wordmark. */
  logoShape?: "square";
  /** Literal background utility classes for the thumbnail/hero (no dynamic template strings). */
  thumbnailClassName: string;
  /** The project's own brand colour, as a hex value. Never substitute Growtk's own brand colour here. */
  accentHex: string;
  /** Short label on the card, e.g. "Our product" or "Client build". */
  kind?: string;
  /** Three or four short tags under the card: what was built. */
  tags?: string[];
  /** A real screenshot of the product, shown in a window on the homepage card. */
  preview?: Img & { width: number; height: number };
  /**
   * Hide the project everywhere on the site (grids, outcome cards, service page
   * case studies, its /work page). Delete the line to show it again.
   */
  hidden?: boolean;
};

/** Per-page metadata. Feeds the Next.js `metadata` export. */
export type PageMeta = {
  title: string;
  description: string;
  /** Route path, e.g. "/about". Home is "/". */
  path: string;
};

/** Every page content file exports this shape at minimum. */
export type PageContent = {
  meta: PageMeta;
};
