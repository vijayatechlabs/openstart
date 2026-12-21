# Examples

A worked sample of what `.ai/docs/` looks like **after** onboarding, so you can
see the target before running `/onboard`. Fictional project — illustration only.

---

## `PROJECT-CONTEXT.md` (filled)

> **What:** Acme Notes — a markdown note-taking web app with offline sync.
> **Problem:** existing note apps lock your data in proprietary formats.
> **In scope (now):** web app (editor, sync, search), public marketing page.
> **Not in scope:** mobile apps, team/collaboration features (later).
> **Constraints:** solo founder; ship MVP in 6 weeks; budget for one paid API.
> **Phase:** Build.

## `STACK.md` (filled)

> **Stack:** TypeScript · Astro (marketing) + React (app) · pnpm · Node 22 ·
> SQLite/Turso · deployed on Cloudflare.
>
> | Purpose | Command |
> |---|---|
> | Install | `pnpm install` |
> | Dev | `pnpm dev` |
> | Build | `pnpm build` |
> | Test | `pnpm test` |
> | Lint | `pnpm lint` |
> | Type-check | `pnpm typecheck` |

## `CURRENT-STATUS.md` (filled)

> **Phase:** Build · **Updated:** 2026-06-05
> **Done:** auth, editor, local persistence.
> **In progress:** Turso sync, conflict resolution.
> **Blocked:** none.

---

## `nextjs-seo.ts` (reference code)

Copy-paste-ready JSON-LD builders for Next.js App Router — `getSiteUrl`,
`serializeJsonLd`, plus `organization`, `website`, `breadcrumbList`,
`localBusiness` (page-scoped `@id` via `path`), and the standalone-page builders
`faqPage` / `aboutPage` / `webPage` (§7.5). Drop into `lib/seo.ts`, set
`metadataBase` in root layout, wire to real data, and keep schema truthful and
aligned with visible content (see `framework/aeo/AEO-FRAMEWORK.md` §8.3).

## `nextjs-analytics.ts` (reference code)

Detects AI-assistant referrals (ChatGPT, Perplexity, Claude, Gemini, Copilot, …)
from `document.referrer` and fires a GA4 `ai_referral_landing` event. Drop into
`lib/analytics.ts`; includes client wiring and the GA4 admin + DebugView checklist
(see `framework/aeo/AEO-FRAMEWORK.md` §9.3.1).

## `nextjs-robots.ts` (reference code)

Next.js App Router `app/robots.ts` for public AEO surfaces — allow-public /
deny-private with an explicit AI-crawler allow-list (GPTBot, ClaudeBot,
PerplexityBot, Google-Extended, …) and a Google-Extended allow-vs-block decision
note (see `framework/aeo/AEO-FRAMEWORK.md` §8.1.1).

## `nextjs-indexnow.ts` (reference code)

IndexNow helpers for post-deploy URL notify: `validateKey`, `getKeyLocation`,
host filter, batch chunking, `submitIndexNow` / `submitIndexNowAll` (200/202/429).
Copy into `lib/indexnow.ts`; add a **project-owned** script or webhook. Do not run
at build time. See `framework/aeo/AEO-FRAMEWORK.md` §8.5 and
`framework/templates/github/indexnow.ADAPTER.md`.

## `llms-txt.TEMPLATE.md` (framework)

Short SaaS/marketing `llms.txt` skeleton under `framework/aeo/` — tour guide,
not a dump. Link full feed only when bodies exist.

## `nextjs-markdown-twin.ts` (reference code)

Preferred markdown twin headers (`Content-Type`, `Content-Disposition`,
`Cache-Control`, canonical `Link`, intentional `X-Robots-Tag`) +
`markdownTwinResponse` + alternate metadata helper (AEO-FRAMEWORK §8.4.3). For
**websites/landings** on Next.js. **Glint blogs** use Glint’s engine twins
instead — see Glint `docs/AEO.md`. Edge Accept/bot negotiation is optional and
human-gated (§8.4.4).

## `astro-markdown-twin.ts` (reference code)

Astro & framework-agnostic markdown twin helpers (`markdownTwinHeaders`,
`markdownTwinResponse`) with an example `src/pages/provider/[slug].md.ts`
endpoint, HTML `<link rel="alternate" type="text/markdown">` head snippet, and
static-host `_headers` / Cloudflare Pages `_middleware.ts` examples for
prerendered builds (AEO-FRAMEWORK §8.4.1–§8.4.3). For **Glint blogs**, use
Glint's built-in twin runtime (`vijayatechlabs/glint` `docs/AEO.md`).

## `verify-sitemaps.mjs` (reference script)

Zero-dependency Node `postbuild` verifier enforcing AEO-FRAMEWORK §8.2 XML
sitemap invariants: strictly 1 index level (zero nested `<sitemapindex>`),
canonical HTML URLs only (zero `.md` twins), zero duplicate `<loc>`, valid
`<lastmod>`, and zero pagination/tag archive leakage. Copy into
`scripts/verify-sitemaps.mjs` and hook into `"postbuild"`.

## `nextjs-seo.ts` extras

Also includes `person`, `blogPosting`, `articleOpenGraph` for long-form
marketing pages (not a substitute for a Glint blog collection), and
`openGraphMetadata` for absolute-URL 1200×630 Open Graph / Twitter cards (§8.6).

---

Delete this folder in your own project — it ships only as a reference in the
template.
