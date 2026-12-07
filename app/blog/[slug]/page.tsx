import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { ArticleBlock } from "@/components/blog/article-blocks";
import { RichText } from "@/components/blog/rich-text";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-jsonld";
import { blogPage, postBySlug, posts, readMinutes } from "@/content/blog";
import { brand } from "@/brand.config";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = postBySlug(slug);
  if (!p) return {};
  return {
    title: { absolute: `${p.seoTitle} · ${brand.name}` },
    description: p.description,
    authors: [{ name: p.author.name }],
    openGraph: {
      type: "article",
      title: p.title,
      description: p.description,
      url: `/blog/${p.slug}`,
      publishedTime: p.published,
      modifiedTime: p.updated ?? p.published,
      authors: [p.author.name],
      images: [{ url: p.cover.src, alt: p.cover.alt }],
    },
    twitter: { card: "summary_large_image", title: p.title, description: p.description, images: [p.cover.src] },
  };
}

const date = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

/**
 * Article page: a text-first header, the cover in its own frame, then a sticky
 * contents rail beside a 68ch reading column. Takeaways sit at the top for
 * skimmers; FAQ and the closing CTA sit at the end, then two more articles.
 */
export default async function BlogArticle({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = postBySlug(slug);
  if (!p) notFound();

  const L = blogPage.labels;
  const siteUrl = `https://${brand.domain}`;
  const url = `${siteUrl}/blog/${p.slug}`;
  const cover = p.cover.src.startsWith("http") ? p.cover.src : `${siteUrl}${p.cover.src}`;
  const more = posts.filter((x) => x.slug !== p.slug).slice(0, 2);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: p.title,
    description: p.description,
    image: [cover],
    datePublished: p.published,
    dateModified: p.updated ?? p.published,
    author: { "@type": "Person", name: p.author.name, jobTitle: p.author.role, url: `${siteUrl}/team` },
    publisher: { "@type": "Organization", name: brand.name, logo: { "@type": "ImageObject", url: `${siteUrl}/brand/logo-black.png` } },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    keywords: p.keyword,
    articleSection: p.category,
  };
  const faqJsonLd = p.faq.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: p.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a.replace(/\*\*|\[|\]\([^)]*\)/g, "") } })),
      }
    : null;

  return (
    <main className="bg-background">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      {faqJsonLd ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} /> : null}
      <BreadcrumbJsonLd items={[{ name: L.blog, path: "/blog" }, { name: p.title, path: `/blog/${p.slug}` }]} />

      <header className="mx-auto max-w-4xl px-6 pt-16 sm:pt-24">
        <nav aria-label="Breadcrumb" className="font-mono text-sm text-muted-foreground">
          <Link href="/blog" className="cursor-pointer rounded transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none">
            {L.blog}
          </Link>
          <span aria-hidden className="mx-2">/</span>
          <span className="text-primary">{p.category}</span>
        </nav>
        <h1 className="mt-5 font-display text-4xl leading-[1] font-bold tracking-tight text-balance text-foreground sm:text-6xl">{p.title}</h1>
        <p className="mt-6 max-w-3xl text-xl leading-relaxed text-muted-foreground">{p.intro}</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
          <span className="font-semibold text-foreground">{p.author.name}</span>
          <span>{p.author.role}</span>
          <span aria-hidden>·</span>
          <time dateTime={p.published}>{date(p.published)}</time>
          {p.updated ? (
            <>
              <span aria-hidden>·</span>
              <span>
                {L.updated} <time dateTime={p.updated}>{date(p.updated)}</time>
              </span>
            </>
          ) : null}
          <span aria-hidden>·</span>
          <span>
            {readMinutes(p)} {L.minRead}
          </span>
        </div>
      </header>

      <div className="mx-auto mt-12 max-w-6xl px-6">
        <div className="relative aspect-[16/8] overflow-hidden rounded-[1.75rem] ring-1 ring-black/5">
          <Image src={p.cover.src} alt={p.cover.alt} fill priority sizes="(min-width: 1152px) 1104px, 100vw" quality={75} className="object-cover" />
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-16">
        <aside className="hidden lg:block">
          <nav aria-label={L.onThisPage} className="sticky top-28">
            <p className="eyebrow text-muted-foreground">{L.onThisPage}</p>
            <ol className="mt-4 space-y-2.5 text-sm">
              {p.sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="block cursor-pointer rounded leading-snug text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none">
                    {s.heading}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        <article className="max-w-[68ch]">
          <section aria-label={L.takeaways} className="rounded-[1.5rem] bg-[linear-gradient(150deg,#F2C4FF,#F9E3FF)] p-6 sm:p-8">
            <p className="font-display text-lg font-bold text-foreground">{L.takeaways}</p>
            <ul className="mt-4 space-y-3">
              {p.takeaways.map((t) => (
                <li key={t} className="flex gap-3 leading-relaxed text-foreground/85">
                  <Check aria-hidden className="mt-1 size-4 shrink-0 text-foreground" />
                  <span>
                    <RichText text={t} />
                  </span>
                </li>
              ))}
            </ul>
          </section>

          {p.sections.map((s) => (
            <section key={s.id} id={s.id} className="mt-14 scroll-mt-28 space-y-6">
              <h2 className="font-display text-3xl leading-tight font-bold tracking-tight text-balance text-foreground">{s.heading}</h2>
              {s.blocks.map((b, i) => (
                <ArticleBlock key={i} block={b} />
              ))}
            </section>
          ))}

          {p.faq.length ? (
            <section id="faq" className="mt-16 scroll-mt-28">
              <h2 className="font-display text-3xl font-bold tracking-tight text-foreground">{L.faq}</h2>
              <div className="mt-6 space-y-3">
                {p.faq.map((f) => (
                  <details key={f.q} className="group rounded-2xl bg-card p-5 ring-1 ring-border open:shadow-sm">
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-semibold text-foreground focus-visible:outline-none [&::-webkit-details-marker]:hidden">
                      {f.q}
                      <ArrowRight aria-hidden className="mt-1 size-4 shrink-0 transition-transform duration-200 group-open:rotate-90" />
                    </summary>
                    <p className="mt-3 leading-relaxed text-foreground/80">
                      <RichText text={f.a} />
                    </p>
                  </details>
                ))}
              </div>
            </section>
          ) : null}

          <section className="mt-16 rounded-[1.75rem] bg-foreground p-8 text-background sm:p-10">
            <h2 className="font-display text-3xl leading-tight font-bold tracking-tight text-balance">{p.cta.title}</h2>
            <p className="mt-4 max-w-xl leading-relaxed text-background/80">{p.cta.body}</p>
            <Link
              href={p.cta.href}
              className="group mt-7 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#FFDE59] px-6 py-3.5 text-sm font-semibold text-[#1A1A1A] transition duration-200 ease-out hover:-translate-y-0.5 hover:shadow-lg focus-visible:ring-2 focus-visible:ring-[#FFDE59] focus-visible:ring-offset-2 focus-visible:ring-offset-foreground focus-visible:outline-none"
            >
              {p.cta.label}
              <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </section>

          {p.related.length ? (
            <nav aria-label={L.related} className="mt-12">
              <p className="eyebrow text-muted-foreground">{L.related}</p>
              <ul className="mt-4 flex flex-wrap gap-3">
                {p.related.map((r) => (
                  <li key={r.href}>
                    <Link href={r.href} className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-card px-4 py-2 text-sm font-medium text-foreground ring-1 ring-border transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none">
                      {r.label}
                      <ArrowUpRight aria-hidden className="size-3.5" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ) : null}
        </article>
      </div>

      {more.length ? (
        <section className="mx-auto max-w-6xl px-6 pb-28">
          <h2 className="font-display text-3xl font-bold tracking-tight text-foreground">{L.readNext}</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {more.map((m) => (
              <Link key={m.slug} href={`/blog/${m.slug}`} className="group flex cursor-pointer flex-col overflow-hidden rounded-[1.5rem] bg-card ring-1 ring-border transition duration-300 ease-out hover:-translate-y-0.5 hover:shadow-xl focus-visible:ring-2 focus-visible:ring-foreground focus-visible:outline-none">
                <div className="relative aspect-[16/9]">
                  <Image src={m.cover.src} alt={m.cover.alt} fill sizes="(min-width: 768px) 540px, 100vw" quality={70} className="object-cover" />
                </div>
                <div className="p-6">
                  <p className="font-mono text-sm text-primary">{m.category}</p>
                  <h3 className="mt-2 font-display text-2xl leading-tight font-bold tracking-tight text-balance text-foreground">{m.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </section>
      ) : null}
    </main>
  );
}
