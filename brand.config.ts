/**
 * BRAND CONFIG — the single source of truth for this site.
 *
 * Edit values here, then run `npm run brand` to propagate the build-time-only
 * surfaces (package.json name, globals.css theme, lib/fonts.ts, README title).
 * Everything else (UI text, <title>, OG tags, footer) imports this file directly.
 *
 * Colors are OKLCH. Change the hue (0-360) to re-skin the whole site:
 *   265 violet · 230 blue · 160 emerald · 25 red · 70 amber
 *
 * Copy does NOT live here. Page copy lives in content/*.ts (see content/types.ts).
 */

export const brand = {
  /** Company name. Nav, hero, footer, <title>, OG tags. `/build` sets it. */
  name: "Growtk",

  /** One-line value prop. Hero sub-headline + meta description. `/build` sets it. */
  tagline: "AI-first contact center, support, lead generation and back office outsourcing",

  /** Longer SEO / Open Graph description, ~150 chars. `/build` sets it. */
  description:
    "Growtk runs customer operations AI first: contact center, customer and technical support, lead generation, sales support and back office, with a person on every escalation.",

  /**
   * Production host, no protocol. Only used for metadataBase, canonical URLs, the sitemap
   * and robots. It is the www host because that is the one Vercel serves; growtk.co
   * redirects to it, so canonicals and the sitemap must point here, not at the redirect.
   */
  domain: "www.growtk.co",

  /** Theme. Run `npm run brand` after editing. */
  theme: {
    /** Brand hue in OKLCH degrees (0-360). This one number re-skins the site. */
    hue: 70,
    /** Corner style. "sharp" = editorial, "rounded" = friendly, "pill" = playful. */
    corners: "rounded" as "sharp" | "rounded" | "pill",
    /** Light only. Dark mode is not supported. */
    defaultScheme: "light" as const,
  },

  /** Any Google Font name works. Run `npm run brand` after editing. */
  fonts: {
    /**
     * Headlines. Not actually used right now: `--font-display` is hardcoded to
     * a Helvetica system stack in app/globals.css (Helvetica isn't on Google
     * Fonts, so it can't come from this pipeline). This value stays here so
     * `npm run brand` has something valid to codegen from lib/fonts.ts if that
     * override is ever removed; edit the globals.css line to change the real
     * rendered heading font.
     */
    display: "Space Grotesk",
    /**
     * Body / UI. Also not used right now: `--font-sans` is hardcoded to the
     * same Helvetica stack in app/globals.css, and app/layout.tsx no longer
     * loads lib/fonts.ts.
     */
    sans: "Geist",
    /** Code / labels. Also overridden by Helvetica in app/globals.css. */
    mono: "JetBrains Mono",
  },

  /** Footer links. Empty strings are skipped. */
  social: {
    instagram: "",
    facebook: "",
    linkedin: "",
    x: "",
    github: "",
    email: "",
  },

  /**
   * Contact. `npm run clone` fills these from the scraped site.
   * - whatsapp: digits only, country code first, no "+". Set it and the click-to-chat
   *   widget appears (components/widget/whatsapp-widget.tsx).
   * - address + mapQuery: set them and a map section can render a pin + embed.
   */
  contact: {
    whatsapp: "",
    phone: "",
    email: "hello@growtk.co",
    address: "",
    mapQuery: "",
  },
} as const;

export type Brand = typeof brand;
export default brand;
