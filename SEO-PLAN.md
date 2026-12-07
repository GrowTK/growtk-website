# SEO plan for growtk.co

Last updated: 2026-12-07. Owner: Muhammad.

## Where things stand

| Item | Status |
| --- | --- |
| Canonical host | `https://www.growtk.co` (apex `growtk.co` 308s to www) |
| Canonical tags | Every page, self-referencing, set in `app/layout.tsx` |
| Sitemap | `https://www.growtk.co/sitemap.xml`, 49 URLs, built in `app/sitemap.ts` |
| Structured data | Blog, BlogPosting, FAQPage, BreadcrumbList on blog pages |
| Search Console | Domain property verified by DNS TXT on growtk.co |
| GA4 | Code ready (`components/seo/google-analytics.tsx`); loads only when `NEXT_PUBLIC_GA_ID` is set on Vercel |

## Strategy

The domain is new, so head terms ("contact center services", "BPO") are out of
reach for a year or more. We win on long-tail, problem-shaped searches that
owners and technical founders actually type, and on topics where we have real
build experience (Yetti, Jerry's POS, UMR, Corwinn, Supabase and AWS work).

Rules for every article:
- One primary keyword, in the title, the slug, the first 100 words and one H2.
- Answer the question in the intro. Then the detail.
- 1,200 to 2,000 words, a takeaways box, a table or steps, an FAQ of 3 to 5
  questions (these feed the FAQPage schema).
- Link to 1 service or solution page and 2 other articles. Link back to the new
  article from 1 older one.
- Real experience only. No invented stats, clients or results (CONSTITUTION Art. 8).
- No em or en dashes.

## Keyword clusters

### 1. AI for customer operations (feeds /services)
- ai customer support for small business
- how to automate customer support emails
- ai phone answering service for small business
- missed call text back (published)
- after hours call answering with ai
- ai receptionist vs answering service
- how to set up a helpdesk for a small team

### 2. Integrations and automation (feeds /services, /work/umr)
- shopify gohighlevel integration (published)
- gohighlevel missed call text back setup
- n8n vs zapier vs make for small business
- connect website form to crm automatically
- whatsapp business api for customer support
- stripe webhook best practices

### 3. Building SaaS that is ready for customers (technical founders)
- supabase row level security checklist (published)
- lovable app to production checklist
- supabase vs firebase for saas
- multi tenant saas with supabase rls
- how to secure an ai built app
- stripe vs paddle for saas billing

### 4. Industry playbooks (feeds /industries)
- ai customer support for ecommerce returns and refunds
- automating driver onboarding for ride hailing
- restaurant inventory tracking with a pos (Jerry's)
- online booking system for tour operators (Yetti)

## Publishing calendar (2 articles a week)

| Week of | Article | Cluster |
| --- | --- | --- |
| Dec 8 | Lovable app to production: a checklist | 3 |
| Dec 8 | AI receptionist vs answering service | 1 |
| Dec 15 | How to automate customer support emails | 1 |
| Dec 15 | n8n vs Zapier vs Make for a small business | 2 |
| Dec 22 | Multi tenant SaaS with Supabase RLS | 3 |
| Dec 22 | WhatsApp Business API for customer support | 2 |
| Dec 29 | Stripe vs Paddle for SaaS billing | 3 |
| Dec 29 | Online booking system for tour operators | 4 |
| Jan 5 | After hours call answering with AI | 1 |
| Jan 5 | How to secure an AI built app | 3 |

## Off-page

- Share each article on LinkedIn (personal and company page) the week it ships.
- Answer 2 to 3 real questions a week on Reddit (r/Supabase, r/SaaS,
  r/smallbusiness) and Indie Hackers, linking only when the article truly answers it.
- List Growtk on Clutch, GoodFirms and Google Business Profile with the same
  name, address and site.
- Link growtk.co from GitHub, Upwork and LinkedIn profiles.

## Monthly check (Search Console)

1. Pages: any "Crawled, not indexed"? Improve or merge those posts.
2. Queries with impressions but position 8 to 20: refresh that article, add a
   section for the query.
3. Pages with high impressions and low CTR: rewrite the title and description.
