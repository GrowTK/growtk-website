import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-jsonld";
import { Reveal, RevealGroup, RevealItem } from "@/components/magic/reveal";
import { blogPage, posts, readMinutes } from "@/content/blog";
import { brand } from "@/brand.config";

export const metadata: Metadata = { title: blogPage.meta.title, description: blogPage.meta.description };

const date = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

/**
 * Blog index: a tall featured article on a yellow wash, then the rest as
 * alternating image and text rows (not a card grid), all on the same background.
 */
export default function BlogIndex() {
  const [featured, ...rest] = posts;
  const L = blogPage.labels;
  const siteUrl = `https://${brand.domain}`;
  const blogJsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: `${brand.name} blog`,
    url: `${siteUrl}/blog`,
    blogPost: posts.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: `${siteUrl}/blog/${p.slug}`, datePublished: p.published })),
  };

  return (
    <main className="bg-background">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }} />
      <BreadcrumbJsonLd items={[{ name: L.blog, path: "/blog" }]} />

      <section className="mx-auto max-w-7xl px-6 pt-20 pb-12 sm:pt-28">
        <Reveal>
          <p className="eyebrow text-primary">{blogPage.eyebrow}</p>
          <h1 className="mt-4 max-w-4xl font-display text-5xl leading-[0.95] font-bold tracking-tight text-balance text-foreground sm:text-7xl">{blogPage.title}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">{blogPage.body}</p>
        </Reveal>
      </section>

      {featured ? (
        <section className="mx-auto max-w-7xl px-6 pb-16" aria-label={blogPage.featuredLabel}>
          <Reveal>
            <Link
              href={`/blog/${featured.slug}`}
              className="group grid cursor-pointer overflow-hidden rounded-[1.75rem] bg-[linear-gradient(150deg,#FFDE59,#FFF0AD)] ring-1 ring-black/5 transition duration-300 ease-out hover:-translate-y-0.5 hover:shadow-2xl focus-visible:ring-2 focus-visible:ring-foreground focus-visible:outline-none lg:grid-cols-[1.15fr_1fr]"
            >
              <div className="relative aspect-[16/10] lg:aspect-auto lg:min-h-[460px]">
                <Image src={featured.cover.src} alt={featured.cover.alt} fill priority sizes="(min-width: 1024px) 640px, 100vw" quality={75} className="object-cover" />
              </div>
              <div className="flex flex-col justify-between gap-10 p-8 sm:p-12">
                <div>
                  <p className="font-mono text-sm text-foreground/70">
                    {blogPage.featuredLabel} · {featured.category}
                  </p>
                  <h2 className="mt-4 font-display text-3xl leading-[1.05] font-bold tracking-tight text-balance text-foreground sm:text-5xl">{featured.title}</h2>
                  <p className="mt-5 text-lg leading-relaxed text-foreground/80">{featured.intro}</p>
                </div>
                <div className="flex items-center justify-between gap-4 text-sm text-foreground/75">
                  <span>
                    {date(featured.published)} · {readMinutes(featured)} {L.minRead}
                  </span>
                  <span className="inline-flex items-center gap-2 font-semibold text-foreground">
                    {L.readArticle}
                    <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </span>
                </div>
              </div>
            </Link>
          </Reveal>
        </section>
      ) : null}

      {rest.length ? (
        <section className="mx-auto max-w-7xl px-6 pb-28">
          <h2 className="eyebrow text-muted-foreground">{blogPage.allLabel}</h2>
          <RevealGroup className="mt-6 space-y-6">
            {rest.map((p, i) => (
              <RevealItem key={p.slug}>
                <Link
                  href={`/blog/${p.slug}`}
                  className={`group grid cursor-pointer items-center gap-6 rounded-[1.5rem] bg-card p-4 ring-1 ring-border transition duration-300 ease-out hover:-translate-y-0.5 hover:shadow-xl focus-visible:ring-2 focus-visible:ring-foreground focus-visible:outline-none sm:p-5 md:grid-cols-[320px_1fr] ${i % 2 ? "md:grid-cols-[1fr_320px]" : ""}`}
                >
                  <div className={`relative aspect-[4/3] overflow-hidden rounded-2xl ${i % 2 ? "md:order-2" : ""}`}>
                    <Image src={p.cover.src} alt={p.cover.alt} fill sizes="(min-width: 768px) 320px, 100vw" quality={70} className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]" />
                  </div>
                  <div className="px-2 pb-3 md:px-4 md:pb-0">
                    <p className="font-mono text-sm text-primary">{p.category}</p>
                    <h3 className="mt-2 font-display text-2xl leading-tight font-bold tracking-tight text-balance text-foreground sm:text-3xl">{p.title}</h3>
                    <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">{p.description}</p>
                    <p className="mt-5 text-sm text-muted-foreground">
                      {date(p.published)} · {readMinutes(p)} {L.minRead}
                    </p>
                  </div>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </section>
      ) : null}
    </main>
  );
}
