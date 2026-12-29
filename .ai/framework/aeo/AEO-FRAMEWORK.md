# VijayaTech Labs AI Visibility Framework v2

This document defines **two complementary standards** for all VijayaTech Labs projects:

1. **AEO Implementation Framework** — for visibility across AI assistants and answer engines broadly.
2. **Google AI Visibility Framework** — for eligibility and performance within Google Search AI features such as AI Overviews and AI Mode.

These standards overlap, but they are **not identical**.

---

## 1. Core principle

Do not treat AEO as a collection of hacks.

For Google, the baseline remains:
- helpful, reliable, people-first content,
- strong technical SEO,
- crawlability and indexability,
- good page experience,
- visible text aligned with structured data,
- high-quality images/video where relevant.

For broader AI visibility, add:
- machine-readable discovery assets,
- markdown twins or equivalent clean text surfaces,
- answer-first content formatting,
- analytics and monitoring for AI assistant referrals.

---

## 2. Two-framework model

### 2.1 AEO Implementation Framework

Use this when the goal is broader AI visibility across tools such as ChatGPT, Perplexity, Claude, Gemini, and similar systems.

Focus areas:
- llms.txt
- robots.txt crawler policy
- sitemap.xml and optional sitemap.md
- markdown twins for priority pages
- clean content negotiation / AI bot routing where appropriate
- structured data
- answer-first content structure
- GA4 AI referral tracking

### 2.2 Google AI Visibility Framework

Use this when the goal is to maximize visibility inside Google AI Overviews / AI Mode.

Focus areas:
- eligibility for Google Search snippets
- crawlability and indexability
- page experience
- useful, unique, non-commodity content
- textual accessibility of important content
- image/video support
- truthful structured data
- preview controls policy
- Search Console verification and diagnostics
- local business / Merchant Center freshness where relevant

### 2.3 OpenStart (sites) + Glint (blogs) — paired brands

| Product | Primary surface |
|---------|-----------------|
| **OpenStart** (this standard) | Websites, landing pages, product/marketing apps |
| **Glint** | Blogs and long-form content runtime |
| **Together** | Content handoff keeps product features and posts aligned; shared SEO + AI citation **eligibility** (not guarantees) |

**Paired-brand checklist** (when both repos exist):

- [ ] **Site (OpenStart):** crawlability, schema, robots, llms, landings answer-first
- [ ] **Blog (Glint):** `glint doctor`, twin headers, llms; upgrade via Glint `docs/UPGRADE.md` — do **not** re-implement the blog engine in the app
- [ ] **GSC** verified on the domain(s)
- [ ] **Bing Webmaster** verified (IndexNow / Bing matter for some AI-adjacent paths; Google does **not** use IndexNow)
- [ ] IndexNow configured on the stack that owns public URL deltas (often the blog)
- [ ] Content handoff configured (`CONTENT_DIR` / `CONTENT_REPO` → Glint inbox)
- [ ] No claims that headers or IndexNow alone guarantee citations

### 2.4 Commercial landing (“money page”) pattern

Priority commercial URLs (pricing, product, service, primary CTA pages) should:

1. **Answer first** — the core promise / answer in the first ~100 words of visible text (not only in a hero image).
2. **One clear H1** that matches the decision the page supports.
3. **First-hand proof** — real product screenshots, reproducible benchmarks, original data, or verifiable operational evidence (never generic AI filler).
4. **Author / practitioner attribution** — priority commercial, technical, editorial, comparison, and alternative pages must name the person who built, tested, wrote, or maintains the content. Match any visible bio and `Person` markup to this person.
5. **FAQ only if visible** — `FAQPage` JSON-LD only for Q&A rendered on the page; prefer a dedicated `/faq` when the list is long (§7.5).
6. **Comparison & alternative blueprints** — where buyers compare options, start from the lean templates in `.ai/framework/templates/pages/` (`comparison.TEMPLATE.md`, `alternative.TEMPLATE.md`) and keep all competitor claims truthful and dated.
7. Prefer real routes over `/#anchors` for trust content that should be cited.

Eligibility for AI answers still depends on quality and third-party signals — this pattern only improves **structure and fetchability**.

---

## 3. Mandatory discovery questions for every project

Before making changes, the AI agent must ask and wait for answers.

### 3.1 Stack and deployment
- What framework is used? (Next.js App Router, Astro, WordPress, React SPA, static site, etc.)
- Where is the site hosted? (Vercel, Netlify, Cloudflare, VPS, cPanel, etc.)
- Is rendering SSR, SSG, CSR, ISR, or mixed?
- Is there any middleware, CDN edge logic, or reverse proxy?
- Is there CI/CD? If yes, where?

### 3.2 Analytics and webmaster tooling
- Is GA4 installed? If yes, what is the Measurement ID and installation method?
- Is Google Tag Manager used?
- Is Google Search Console verified?
- Is **Bing Webmaster Tools** verified? (Recommended for AI-adjacent discovery; pairs with IndexNow.)
- Is IndexNow planned or already live on this host?
- Are there other analytics tools in use (PostHog, Mixpanel, Plausible, Matomo)?
- Is AI referral measurement (e.g. GA4 `ai_referral_landing`) installed or intentionally skipped?

### 3.3 SEO and content systems
- Is there an existing robots.txt?
- Is there a sitemap.xml?
- Is canonical logic already implemented?
- Is JSON-LD schema already implemented?
- Is there a CMS or content source (MDX, CMS, WordPress, Sanity, Contentful, etc.)?

### 3.4 Business context
- What is the exact business model?
- What are the top 5-15 pages that matter commercially?
- What countries/cities matter most?
- What are the top customer questions this site should answer?
- Which competitors currently get cited in AI tools?

### 3.5 Constraints
- Any restrictions on allowing AI crawlers?
- Any legal/compliance issues?
- Any constraints on adding new URLs, routes, or files?
- Any sections that must remain private, gated, or noindexed?

The agent must summarize the answers in 5-10 bullets before implementation.

---

## 4. Implementation order: do this first

This order is mandatory. Do not start with markdown twins or llms.txt blindly.

### Phase 1 — Baseline SEO and eligibility
1. Verify Google Search Console exists; if not, ask the user to set it up.
2. Audit priority pages for:
   - HTTP 200 status
   - indexability
   - correct canonical tags
   - no accidental noindex
   - crawlability by Googlebot
   - visible textual main content
3. Verify robots.txt is not blocking important content.
4. Verify sitemap.xml exists and includes canonical priority URLs.
5. Check internal linking to priority pages.
6. Check heading hierarchy and obvious duplicate/thin content issues.

If these fail, stop and fix them before advanced AEO work.

### Phase 2 — Google AI visibility essentials
7. Improve page experience on key pages:
   - mobile readability
   - fast loading
   - clear distinction between main content and chrome
   - reduced clutter / intrusive overlays
8. Ensure important information exists in textual form, not only in JS widgets, images, or tabs.
9. Add or validate high-quality images and/or video where relevant.
10. Add or validate truthful structured data matching visible content.
11. Define preview controls policy:
   - whether any pages use noindex
   - whether any pages use nosnippet / data-nosnippet / max-snippet
   - ensure the policy is intentional, not accidental
12. For local business / ecommerce projects, verify Business Profile / Merchant Center freshness.

### Phase 3 — Broader AEO implementation
13. Create/update llms.txt.
14. Create/update robots.txt AI crawler policy.
15. Consider adding markdown twins for top-priority **public content** pages.
16. If the stack supports it and the **user approves**, implement stack-native twin
    routes (and optional edge content negotiation — human gate; see §8.4.4).
17. Optionally add `llms-full.txt` and/or sitemap.md for machine-readable discovery.
18. Add answer-first intros and FAQ sections to priority pages.
19. Set up GA4 AI referral measurement instructions.
20. Document everything in .ai/docs/AEO-CHANGES.md.
21. If the project has a **Glint blog**, keep blog AEO on Glint (`docs/AEO.md` /
    `docs/UPGRADE.md`); use OpenStart for the website/app and content handoff so
    product and posts stay aligned.

---

## 5. Hard rule: Google framework vs broader AEO framework

### 5.1 For Google AI visibility, do **not** assume these are required
The agent must explicitly know that for Google Search AI features, the following are **not required**:
- llms.txt
- markdown twins
- special AEO markup
- chunking content into tiny sections
- rewriting copy only for AI phrasing

These may still be used for broader AI visibility strategy, but they are not Google requirements.

### 5.2 For Google AI visibility, the real priorities are
- Search eligibility and snippet eligibility
- unique, non-commodity content
- crawlability and indexability
- good page experience
- text availability
- supporting images/video
- truthful structured data
- preview-control correctness

---

## 6. Required audits before coding

The AI agent must first perform and report these audits:

### 6.1 Technical audit
- robots.txt present? correct?
- sitemap.xml present? valid?
- canonical tags present on priority pages?
- status codes correct?
- any accidental redirects/canonical loops?
- any noindex tags or X-Robots-Tag headers?
- important content blocked behind client rendering?

### 6.2 Content audit
- Is the page useful and unique?
- Is the opening section a direct answer?
- Are headings clear and descriptive?
- Is the page commodity content or first-hand / expert content?
- Does the page include real evidence, examples, proof, or specifics?

### 6.3 Page experience audit
- Does the page render well on mobile?
- Is the main content visually dominant?
- Are popups/banners/interstitials intrusive?
- Are there heavy images/scripts causing poor load?
- Is the page readable without interaction tricks?

### 6.4 Media audit
- Are there meaningful images?
- Are alt texts useful?
- Are there captions or surrounding text that explain the media?
- Should this page include a diagram, screenshot, or short video?

### 6.5 Measurement audit
- Is GA4 installed?
- Is Search Console connected?
- Are conversions defined?
- Do we know how to attribute AI referral traffic?

---

## 7. Content standards the agent must enforce

### 7.1 Answer-first standard
Each priority page should begin with 1-2 paragraphs that clearly explain:
- what the company/product/service is,
- who it is for,
- what problem it solves,
- where relevant, location / market / pricing signal.

**Filtered listing pages (query-param or path-segment).** When `<title>`/metadata is
generated per filter — whether from query params (e.g. `generateMetadata` reading
`?city=` or `?brand=`) or from path segments (e.g. `/directory/cars/pune/koregaon-park`)
— the **visible H1 and answer-first intro must reflect the same filter**, not a
generic page title. A page whose metadata says "Cars in Pune" while the visible H1
says "All Cars" is misaligned: it weakens snippet eligibility and trust, and the
structured data no longer matches visible content. Drive the H1, intro, and metadata
from one source of truth for the active filter.

### 7.2 Non-commodity content standard
The agent must push the user for content that contains:
- first-hand experience,
- real examples,
- case-study specifics,
- strong point of view,
- distinctive process or methodology,
- original visuals where possible.

If the page is generic commodity content, the agent must explicitly label it weak.

### 7.3 FAQ and comparison standard
The agent may propose FAQ sections and comparison tables, but must not treat them as hacks.
They should exist only where they genuinely help users understand the offering.

### 7.4 Textual accessibility standard
Important facts must exist as text in the DOM and not only inside:
- images,
- sliders,
- accordions that fail without JS,
- client-only widgets,
- inaccessible visual components.

### 7.6 Grounding & anti-abuse guardrails (Bing / Copilot GEO)
To stay eligible for Copilot grounding and avoid demotion or delisting:
- **Single-topic URLs:** Focus each priority URL on one clear topic; align `<title>`, `<h1>`, and body intent.
- **Self-contained facts:** State key definitions, numbers, and claims explicitly on the page rather than relying on implied context.
- **Consistent entities:** Use the same canonical name for people, organizations, products, and locations across pages and JSON-LD.
- **No prompt injection or AI manipulation:** Never hide LLM-targeting instructions in DOM/CSS/comments — Bing explicitly treats this as a delisting offense.
- **No unreviewed scaled auto-generation or thin scraping:** Aggregated/programmatic pages (e.g., listings, directories, comparisons) must add original structure, filtering, or synthesis — never republish raw third-party text at scale without oversight.

### 7.5 Standalone trust / about / faq pages
Answer engines cite **dedicated, indexable pages** more reliably than homepage
sections behind `/#anchors`. For queries like "how does X verify providers", "is X
affiliated with the government", or "is X legit", a fragment URL is a weak citation
target; a standalone page is a strong one.

When the homepage carries meaningful trust/about/FAQ content, the agent should
propose splitting it into dedicated routes backed by a **shared content module**
(single source of truth, rendered in both places):

- `marketing-content.ts` — FAQs, verification pillars, company facts.
- The homepage shows an **excerpt** and links to the full page (real route, not
  `/#faq`); footers link to the dedicated pages.

Minimal layout and schema mapping:

| Route | Content | JSON-LD `@type` |
|---|---|---|
| `/faq` | full FAQ list | `FAQPage` |
| `/about` | company story, mission, team | `AboutPage` |
| `/trust` | verification, safety, policies | `WebPage` |
| `/` (home) | FAQ **excerpt** + links | `WebSite` / `Organization` (existing) |

Rules: only mark up Q&A/claims that are **visible** on the page; link the dedicated
pages from real navigation/footer (not anchors); keep one content source feeding
both excerpt and full page. See `.ai/examples/nextjs-seo.ts` for `faqPage`,
`aboutPage`, and `webPage` builders.

---

## 8. Technical standards the agent must enforce

### 8.1 robots.txt & preview-control standard
The agent must:
- preserve important existing rules,
- keep both **Googlebot** and **Bingbot** access open to public pages unless the user instructs otherwise,
- explicitly review Google-Extended policy with the user,
- add sitemap reference,
- review AI crawler allowances for broader AEO strategy,
- **Copilot grounding meta guardrails:** never ship accidental `NOARCHIVE` (blocks Copilot grounding completely) or `NOCACHE` (restricts Copilot to URL/title/snippet only) on public pages; when restricting excerpts, prefer `data-snippet` over blanket `nosnippet`/`data-nosnippet`.

#### 8.1.1 AI crawler allow-list template (opt-in)
For a project that has decided it **wants** AI visibility on its public pages, the
agent may propose an explicit allow-list rather than relying on defaults. The
pattern is **allow-public / deny-private**: every crawler (including named AI bots)
gets the same private exclusions (`/admin`, `/dashboard`, auth/API routes) and is
welcomed elsewhere.

**Three owner postures** (align with Glint `aiCrawlers` language):

| Posture | Allow | Block |
|---------|-------|--------|
| **all** | Named AI bots + `*` | Private paths only |
| **retrieval-first** (recommended when owner wants **answers/citations** but not training scrapers) | User-action / search bots: ChatGPT-User, OAI-SearchBot, Perplexity-User, Claude-User, Claude-SearchBot, … | Training-oriented: GPTBot, CCBot, Google-Extended, Applebot-Extended, Bytespider, … |
| **none** | Classic search (Googlebot/Bingbot via `*`) | Named AI bots |

Decision guide before allowing:
- **Retrieval / user-action bots** — usually allow if the owner wants AI answers and citations.
- **Training crawlers** — allow only if the owner accepts training use.
- **Google-Extended** — generative AI opt-out; **does not** affect normal Googlebot Search. Decide deliberately.

See `.ai/examples/nextjs-robots.ts` for App Router `robots.ts` (includes retrieval vs training split comments).

### 8.2 sitemap standard
The agent must enforce these non-negotiable sitemap invariants:
- **Strictly 1 index level (zero sub-indexing):** A root `sitemap.xml` (`<sitemapindex>`) may ONLY point directly to leaf `<urlset>` sitemaps (`sitemap.xml` → leaf `<urlset>` → canonical HTML URL). **Never** nest a `<sitemapindex>` inside another `<sitemapindex>` — Google Search Console rejects nested sitemap indexes.
- **Canonical HTML URLs only:** Include only indexable, canonical HTML URLs (matching exact host and trailing-slash policy) with zero duplicates across child sitemaps. **Do NOT include `.md` twins in SEO XML sitemaps** — Google ignores `<priority>`, and listing URLs whose responses emit `Link: <html-canonical>; rel="canonical"` creates canonical conflicts and pollutes IndexNow queues. Discover `.md` twins via HTML `<link rel="alternate" type="text/markdown">`, `/llms.txt`, and optional `/sitemap.md` (§8.4.1).
- **Exclude crawl-budget bloat:** Never list pagination (`/blog/2/`), thin tag archives (`/tag/*`), drafts, redirects, or `noindex` pages in XML sitemaps. Pair removal with `<meta name="robots" content="noindex, follow">` on paginated/thin archive pages while keeping analytics active on non-draft human visits.
- **Path-scoped multi-silo splits:** When splitting by market or surface (e.g., Global vs. regional, landing pages vs. blogs), place each leaf `<urlset>` inside its URL prefix where supported (e.g., `/sitemap-global.xml`, `/in/sitemap.xml`, `/blog/sitemap.xml`, `/in/blog/sitemap.xml`) so URL-prefix Search Console properties can submit them directly.
- **Truthful `<lastmod>` & HTTP freshness (`ETag`):** Emit accurate `YYYY-MM-DD` `<lastmod>` from content `updatedAt ?? publishedAt` or explicit per-route dates (shallow-clone safe — avoid `git log` on CI shallow clones and avoid stamping unchanged static pages with build date every deploy). Omit `<lastmod>` on independently deployed child sitemaps inside root `sitemap.xml`. Preserve `ETag` / `Last-Modified` HTTP validation headers on public HTML responses so crawlers detect updates cleanly.
- **Crawl-waste & parameter control:** Consolidate duplicate/parameterized URLs via canonicals and parameter rules, and promptly remove deleted or redirected URLs from sitemaps.
- **Automated build gate:** Check XML after the build. Reject nested indexes, Markdown twins, duplicate URLs, missing or malformed `<lastmod>` values, pagination and tag archives. Check static HTML where available.
- Consider image/video sitemap support when relevant.

#### Install or update the postbuild verifier

Use Node.js 20 or later. The verifier has no dependencies outside Node.js.
`sync.sh` mirrors the page templates. It leaves `.ai/examples/` and your project's `scripts/` unchanged.

1. Use a local checkout of [OpenStart](https://github.com/vijayatechlabs/openstart) at the same revision used for sync. Set `OPENSTART` to that checkout's absolute path.
2. For a new install, run these commands from the consumer project root.

   ```sh
   mkdir -p scripts
   if [ -e scripts/verify-sitemaps.mjs ] || [ -L scripts/verify-sitemaps.mjs ]; then
     echo "Existing verifier. Review the upgrade diff."
   else
     cp "$OPENSTART/.ai/examples/verify-sitemaps.mjs" scripts/verify-sitemaps.mjs
   fi
   ```

3. For an update, run `diff -u scripts/verify-sitemaps.mjs "$OPENSTART/.ai/examples/verify-sitemaps.mjs"`. Review the differences and merge the changes. Preserve local edits.
4. Run `node scripts/verify-sitemaps.mjs dist` after the build. Replace `dist` with the output directory. Choose the options below.

| Build | Options | Required result |
|---|---|---|
| Static site | `--check-reachability` | Require every local sitemap URL to have HTML and a link path from `/` or the specified `--entry=/,/hub/`. |
| Static site without a link check | `--check-html` | Require at least one local sitemap URL and HTML for every listed URL. |
| Mixed site | No flags, or `--priority-path=/pricing/,/compare/` | Check available HTML and report the skipped count. The optional crawl requires the entry files and all named targets. |
| Server-rendered site (SSR) | No flags | Check XML. If HTML is absent, report skipped pages. Use a preview or live crawl for rendered routes. |
| XML-only migration | `--skip-html` | Retain the earlier XML-only behavior. Do not combine this option with HTML or crawl options. |

**Upgrade impact.** The default command can now fail on existing static pages.
Reject missing, empty or duplicate document titles and listed pages with `noindex` or meta refresh.
Exclude these nonindexable pages from title comparisons. Remove them from the sitemap.
Explicit checks fail when required files are missing, including on SSR builds.
For mixed builds, crawl the remaining rendered routes in preview or production.
The verifier reads static markup only. Check HTTP redirects, response headers and JavaScript navigation separately.

Example valid 1-level split (`sitemap.xml` → leaf `<urlset>`):
```xml
<!-- /sitemap.xml (Level 1 — sitemap index; omit <lastmod> for independently deployed child sitemaps) -->
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap><loc>https://example.com/sitemap-global.xml</loc></sitemap>
  <sitemap><loc>https://example.com/blog/sitemap.xml</loc></sitemap>
</sitemapindex>

<!-- /sitemap-global.xml (Level 2 — leaf urlset; canonical HTML only; omit <priority>/<changefreq>) -->
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://example.com/pricing/</loc>
    <lastmod>2026-12-15</lastmod>
  </url>
</urlset>
```

### 8.3 schema standard
The agent must:
- add only schema that matches visible content,
- use Organization / LocalBusiness where applicable,
- add Service / Product / SoftwareApplication / Article / FAQPage / HowTo as appropriate,
- set Organization `sameAs` (social/profile URLs) when real profiles exist,
- avoid fake reviews, fake FAQs, fake prices, or invisible content.

**Entity clarity:** strengthen Organization, Product/SoftwareApplication, Person
(authors), and AboutPage. Do **not** invent proprietary “entity map” files unless
the project already uses them — schema + sameAs + real pages are enough.

For Next.js App Router, see `.ai/examples/nextjs-seo.ts` for reference
`serializeJsonLd` + Organization / WebSite / BreadcrumbList / LocalBusiness /
Person / BlogPosting builders.

### 8.4 Markdown twins (optional infrastructure)

Markdown twins are optional broader-AEO infrastructure — **not** a Google requirement
and **not** tied to any third-party product. Prefer **stack-native** twin routes
(Next.js App Router, Astro endpoints, Glint `/raw/…`, etc.).

Only recommend twins when:
- the stack can support them cleanly,
- priority pages are content-heavy enough (landing pages, docs, marketing long-form),
- the owner wants broader AI assistant fetchability beyond Google.

**OpenStart vs Glint:**
- **Website / landing (OpenStart project):** implement twins via this standard + examples.
- **Blog (Glint):** use Glint’s built-in twins and headers (`markdownTwinResponse`);
  follow Glint `docs/AEO.md` / `docs/UPGRADE.md` — do not re-implement the blog
  engine in the app repo.
- **Paired app + blog:** both share this eligibility bar; content handoff keeps
  product releases and posts in sync.

If twins are not justified, implement the rest of the framework without forcing them.

#### 8.4.1 Markdown twin discovery (when twins exist)
A markdown twin only helps if crawlers can find it — without polluting SEO XML
sitemaps. When twins are implemented, wire these discovery surfaces (do **not**
list `.md` twins inside SEO XML `<urlset>` sitemaps; see §8.2 — v1.8.0 retired
the older v1.2.1 sitemap-twin guidance and supersedes the XML-sitemap portion of
`openstart#12` / `vijayatechlabs/glint#25` because Google ignores `<priority>`
and flags `Link: rel="canonical"` sitemap URLs as canonical conflicts):

1. **HTML alternate link** — every HTML page that has a twin must expose it:
   ```html
   <link rel="alternate" type="text/markdown" href="https://example.com/provider/acme/md">
   ```
   In **Next.js App Router**, emit this from `generateMetadata`. The alternate `href`
   must match the **actual twin route shape** (suffix for single dynamic segments;
   prefix for catch-all directory twins — see §8.4.2):

   *Single dynamic segment* (suffix twin):
   ```ts
   export async function generateMetadata({ params }): Promise<Metadata> {
     const pageUrl = `https://example.com/provider/${params.slug}`;
     return {
       alternates: {
         canonical: pageUrl,
         types: { 'text/markdown': `${pageUrl}/md` },
       },
     };
   }
   ```

   *Catch-all directory* (prefix twin — `/md/directory/...`, not `/directory/.../md`):
   ```ts
   export async function generateMetadata({ params }): Promise<Metadata> {
     const segments = (params.segments as string[]).join('/');
     const pageUrl = `https://example.com/directory/${segments}`;
     return {
       alternates: {
         canonical: pageUrl,
         types: { 'text/markdown': `https://example.com/md/directory/${segments}` },
       },
     };
   }
   ```

   In **Astro / framework-agnostic layouts**, render the same `<link>` inside `<head>`
   (see `.ai/examples/astro-markdown-twin.ts`; for Glint blogs, use Glint's built-in
   layout/twin engine per `vijayatechlabs/glint` `docs/AEO.md`):
   ```astro
   ---
   const canonicalUrl = new URL(Astro.url.pathname, Astro.site).href;
   const twinUrl = `${canonicalUrl.replace(/\/$/, '')}.md`;
   ---
   <link rel="canonical" href={canonicalUrl} />
   <link rel="alternate" type="text/markdown" href={twinUrl} />
   ```
2. **`llms.txt` (and optional `llms-full.txt`)** — cross-reference the twins so
   AI-first crawlers discover them directly.
3. **`/sitemap.md` (optional LLM-readable Markdown sitemap)** — pair each canonical
   HTML URL with its `.md` twin URL in a dedicated Markdown index, keeping SEO XML
   sitemaps strictly canonical HTML only:
   ```markdown
   # Sitemap (Markdown Index)
   - [Pricing](https://example.com/pricing/) — [Markdown](https://example.com/pricing.md)
   - [Acme Provider](https://example.com/provider/acme) — [Markdown](https://example.com/provider/acme/md)
   ```

#### 8.4.2 Routing patterns for twins (Next.js App Router & Astro)
- **Next.js App Router catch-all constraint:** Next.js rejects a catch-all that is
  **not the last URL segment**, so twin routes like `app/[[...segments]]/md/route.ts`
  or `app/[...segments]/md/route.ts` will not build — the `/md` suffix cannot
  follow an optional or required catch-all.
  - **Single dynamic segment** → suffix works: `app/provider/[slug]/md/route.ts`
    serves `/provider/acme/md`. ✅
  - **Catch-all (directory) twins** → move `/md` to the front as a fixed prefix:
    `app/md/directory/[[...segments]]/route.ts` serves `/md/directory/foo/bar`
    instead of the invalid `/directory/foo/bar/md`. ✅
- **Astro / framework-agnostic endpoints:** Astro supports file-extension endpoints
  cleanly — e.g. `src/pages/provider/[slug].md.ts` → `/provider/acme.md` or
  `src/pages/[...slug].md.ts` → `/docs/guide.md` returning `markdownTwinResponse(...)`.
  See `.ai/examples/astro-markdown-twin.ts` for sites/landings; for Glint blogs,
  keep twin serving in Glint (`vijayatechlabs/glint`, aligning `glint#25` with this
  v1.8.0+ standard).

Keep the twin URL shape consistent across HTML alternate links, `llms.txt`, and
`/sitemap.md`.

#### 8.4.3 Twin canonical/indexing policy and serving headers
To prevent twin markdown from competing with primary HTML in search engines and
to ensure AI fetchers receive clean markdown instead of mis-typed HTML/downloads:
- **Minimum:** twin response returns `Content-Type: text/markdown; charset=utf-8`
  and `Link: <html-canonical>; rel="canonical"` pointing at the HTML page.
- **Recommended:** `X-Robots-Tag: noindex, follow` when twins are for AI
  retrieval only (not a second indexable search result).
- **Robots & middleware isolation:** Twin routes must set `Content-Type` and
  `X-Robots-Tag` explicitly and must **not** accidentally inherit HTML-page
  middleware behavior (such as inherited `text/html`, `X-Robots-Tag: none` /
  `nosnippet`, or HTML auth/locale redirects).
- **Caching:** Set an explicit public `Cache-Control` default (e.g.
  `public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400`, tuned to
  content cadence) so crawlers and edge caches do not hammer origins.
- **Mounted / static hosts:** Prerendered `.md` routes (e.g. Astro SSG) drop
  runtime `Response` headers — enforce `Content-Type: text/markdown; charset=utf-8`,
  `Content-Disposition: inline`, `Link: <html-canonical>; rel="canonical"`,
  `X-Robots-Tag`, and `Cache-Control` via host `_headers` or edge proxy/middleware
  (prefer edge/middleware when twin count approaches static `_headers` rule caps
  such as Cloudflare Pages' 100-rule limit). See `.ai/examples/astro-markdown-twin.ts`.
- Maintain identical twin URL shapes across HTML alternate links, `llms.txt`, and
  `/sitemap.md`.

##### Preferred twin response headers (align with Glint)

| Header | Preferred value |
|--------|-----------------|
| `Content-Type` | `text/markdown; charset=utf-8` (never `text/html` or `application/octet-stream`) |
| `Content-Disposition` | `inline` |
| `Cache-Control` | `public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400` (tune to update cadence) |
| `Link` | `<{htmlCanonical}>; rel="canonical"` |
| `X-Robots-Tag` | `noindex, follow` (intentional policy; do not inherit unintended HTML robots middleware) |
| `X-Markdown-Tokens` | integer estimate, e.g. `ceil(utf8Bytes / 4)` |
| `Vary` | includes `Accept` (add `User-Agent` if UA negotiation is used) |
| `X-AEO-Version` | e.g. `1.0` |
| `X-Content-Type-Options` | `nosniff` |

`Content-Type: text/plain` remains a **compatibility option** only (some clients
download unknown MIME types less often). Keep HTML alternate
`type="text/markdown"` either way. See `.ai/examples/nextjs-markdown-twin.ts` and
`.ai/examples/astro-markdown-twin.ts`.

##### Static hosts and AI fetch lag (evidence-labelled)

| Practice | Status in framework |
|----------|---------------------|
| Keep `.md` twins **out** of SEO XML sitemaps; discover via HTML alternate + `llms.txt` + `/sitemap.md` | **Required** when twins exist (§8.2 / §8.4.1) |
| Preferred header set above (`Link: rel="canonical"` + `Content-Disposition: inline`) | **Recommended** (canonical `Link` is **minimum**) |
| Host `_headers` / edge proxy / `vercel.json` / Nginx for twin MIME + canonical `Link` (prerender drops route headers) | **Required** on static hosts |
| IndexNow canonical HTML URLs post-deploy | **Recommended** for Bing-family discovery speed |
| Expect assistant fetch lag | **Document** — not a deploy-day pass/fail |
| “IndexNow causes ChatGPT/training” | **Forbidden claim** — receipt only |

#### 8.4.4 Optional edge content negotiation (human-gated)

Same-URL negotiation (`Accept: text/markdown` **or** `text/plain` → twin/clean
text; optional AI bot UA; `406` when neither HTML nor markdown is acceptable)
requires edge/middleware. It is **not** required for strong SEO/AEO eligibility.

**Prefer platform-native first (still human-approved):**

1. **Cloudflare Markdown for Agents** — Accept → markdown at the edge ([docs](https://developers.cloudflare.com/fundamentals/reference/markdown-for-agents/)).
2. Host-specific Transform Rules / middleware when native product is unavailable.
3. Custom Worker only when you need origin twin files + custom headers (e.g. paired Glint `/raw` paths).

- Agents **must not** deploy Workers, middleware, or CDN routes without
  **explicit human approval**.
- If approved: honor explicit `Accept: text/html` over bot UA; treat `*/*` as
  wildcard (not “wants HTML”); set `Vary` correctly; loop-safe origin fetches.
- Document platform choice in `AEO-CHANGES.md`.

#### 8.4.5 `llms.txt` and optional `llms-full.txt`

- **`llms.txt`:** recommended for public marketing/docs sites; intentionally skip
  for private apps or when there is no stable public URL set.
- **`llms-full.txt` (optional):** full markdown bodies of priority public pages
  for one-fetch AI eligibility. Apply a size guard (e.g. ~500KB total or top N
  newest pages). Link from `llms.txt`. Never include gated/member content.
- Eligibility only — not a citation guarantee.

#### 8.4.6 Article / long-form page metadata

For post-like or article landing pages (not every SPA route):
- Prefer Open Graph article protocol when dates/authors exist
  (`article:published_time`, `modified_time`, `author`, `tag`, `section`).
- Prefer `BlogPosting` / `Article` JSON-LD only when it matches **visible** content.
- Blog *collections* on Glint use Glint’s post templates; marketing pages use this
  section + `.ai/examples/nextjs-seo.ts`.

#### 8.4.7 Google Web Search Indexing API

Do **not** recommend the Google Web Search Indexing API for general website or
**BlogPosting** URLs. Google documents it for **JobPosting** / **BroadcastEvent**
only. For Google discovery use: Search Console sitemap + URL Inspection + quality
content. Use IndexNow for Bing/Yandex/Naver-style notify (§8.5).

---

### 8.5 IndexNow standard
IndexNow is a protocol that allows website owners to notify participating search
engines about recent URL changes (add, update, delete). Submit via
`https://api.indexnow.org/indexnow` (or an engine-specific endpoint). Shared
submissions may be distributed among participants. A successful call is a
**receipt**, not a crawl or ranking guarantee — see §8.5.5.

Reference helpers: `.ai/examples/nextjs-indexnow.ts`. CI contract:
`.ai/framework/templates/github/indexnow.ADAPTER.md`.

#### 8.5.1 keyLocation and ownership verification
The IndexNow protocol requires hosting a unique UTF-8 text key file on your host to verify domain ownership. The key must be between 8 and 128 characters and contain only characters `[A-Za-z0-9-]`.
- **Option 1: Root-level (`/{key}.txt`)** - Preferred. Verification covers the entire domain.
- **Option 2: Path-scoped (`/path/{key}.txt`)** - Allowed for mounted sites or subdirectories. Verification is scoped only to URLs matching that subdirectory path prefix. The key file location (`keyLocation`) must match the scope of URLs submitted.

#### 8.5.2 Timing & deployment gate
- **Deploy completion signal:** Submissions must run only AFTER the deploy completion signal is received (e.g., using a webhook, or `needs: deploy` step in CI/CD). Never run the submit step during build or pre-deployment phases.
- **Stable key URL returning 200** is a necessary condition, but not sufficient proof of a *new* deployment (as it may return the key from a previous deployment). A revision-specific deploy completion signal or version hash check is required.

#### 8.5.3 URL selection (order of preference)
When determining which URLs to submit to IndexNow, apply these strategies:
1. **Primary (Content/deploy delta):** Query the actual git commit diff, CMS webhooks, or dynamic publish event logs to compile the list of added, updated, and deleted URLs since the last successful deployment. This is the only strategy that correctly handles edits and deletes.
2. **Fallback (RSS/Atom):** Can be used for net-new items only when no deployment cursor exists, and the operator explicitly opts in. **Never** rely on RSS `pubDate` for edits/deletes.
3. **Bootstrap / full site:** A full sitemap submit is supported only via an explicit operator flag (e.g. `--bootstrap`); it must **never** be triggered automatically on the first enable.

#### 8.5.4 Submission and error handling
- **Prefer streaming over periodic batches:** When the stack supports event-driven webhooks (CMS publish, job/listing create/expire, CI post-deploy), push changed or deleted URLs immediately via streaming IndexNow calls instead of waiting for large scheduled batches. Fall back to batching (≤ **10,000** URLs/request) for bulk syncs.
- **Canonical URLs only (default):** Submit canonical HTML URLs on creation, update, and **deletion** (after verifying 404/410/301) so IndexNow matches XML sitemaps and clears stale URLs from Bing/Copilot grounding. (Pairing `.md` twins is opt-in only if a project explicitly chooses to index twin routes.)
- **Concurrency & Backoff:** Implement concurrency protection. Honor the `Retry-After` HTTP header if the engine returns a 429 status code.
- **Response handling:**
  - **200 OK** and **202 Accepted** must both be handled as successful receipts (where 202 means key validation or crawl queuing is pending). Do not treat 202 as a failure.
  - Retain submission logs for diagnostic verification.

#### 8.5.5 Explicit non-claims (copy verbatim in agent summaries)
> IndexNow notifies participating engines that URLs changed. A 200 or 202 response means the request was **received** (202: key validation may still be pending). It does **not** mean the URL was crawled, indexed, ranked, or made available inside any AI assistant. Sitemap discovery, robots policy, content quality, and engine-side systems remain separate.

### 8.6 Open Graph & Social Link Preview Standard

Social networks (X/Twitter, LinkedIn, Facebook), messaging apps (Slack, WhatsApp, iMessage, Discord), and AI search scrapers generate rich link previews using Open Graph and Twitter Card metadata. Broken previews harm click-through rates, brand authority, and E-E-A-T perception.

#### 8.6.1 Absolute URL Mandate (Non-Negotiable)
- `og:image` and `twitter:image` **MUST ALWAYS be absolute URLs** (`https://domain.com/og-image.png`).
- Social crawlers (`Twitterbot`, `LinkedInBot`, `facebookexternalhit`) do **not** resolve relative paths like `/og-image.png` or `/logo.png`. Emitting a relative path causes a broken placeholder thumbnail.
- Base layout / head components must normalize all image props against the canonical origin:
  ```ts
  const ogImageUrl = image.startsWith('http://') || image.startsWith('https://')
    ? image
    : new URL(image, canonicalOrigin).href;
  ```

#### 8.6.2 Image Dimensions & Aspect Ratio
- **Standard Share Card (Default):** 1.91:1 aspect ratio, **1200 × 630 px** (min 600 × 315 px).
- **Format:** PNG or WebP/JPEG under 5MB.
- **Card Type:** Set `<meta name="twitter:card" content="summary_large_image" />`.
- Every scaffolded project must ship with a baseline `public/og-image.png` (or `public/media/og-default.png`) crafted at 1200 × 630 px. Never default `og:image` to a square favicon or uncomposed raw logo.

#### 8.6.3 Complete Meta Tag Suite
Every production page must emit the complete tag set:
```html
<meta property="og:site_name" content="Brand Name" />
<meta property="og:locale" content="en_US" />
<meta property="og:type" content="website" />
<meta property="og:url" content="https://domain.com/page" />
<meta property="og:title" content="Page Title" />
<meta property="og:description" content="Page Description" />
<meta property="og:image" content="https://domain.com/og-image.png" />
<meta property="og:image:secure_url" content="https://domain.com/og-image.png" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta property="og:image:type" content="image/png" />
<meta property="og:image:alt" content="Page Title" />

<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:site" content="@brandhandle" />
<meta name="twitter:creator" content="@brandhandle" />
<meta name="twitter:title" content="Page Title" />
<meta name="twitter:description" content="Page Description" />
<meta name="twitter:image" content="https://domain.com/og-image.png" />
<meta name="twitter:image:alt" content="Page Title" />
```

#### 8.6.4 Social Bot Caching & Cache-Busting
- Crawlers cache metadata aggressively upon first scrape.
- To verify or bust cache:
  1. Inspect via [OpenGraph.xyz](https://www.opengraph.xyz), [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/), or [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/).
  2. For immediate testing on X/Twitter, append a dummy query parameter (e.g. `https://domain.com/?v=1`) to force a fresh scrape.

### 8.7 Redirects, removals & URL stability
- **Permanent moves:** Use `301` redirects (never substitute `<link rel="canonical">` for a redirect).
- **Temporary moves:** Use `302` strictly for very short-term changes (< 2 days).
- **Permanent deletions:** Return a true `404` (or `410`) status code, remove the URL from XML sitemaps promptly, and notify IndexNow so Bing/Copilot stop citing deleted pages.
- **Preserve URL stability:** Avoid unnecessary slug/path churn; when restructuring, ship 1-to-1 `301` redirects preserving page intent.

---

## 9. Measurement framework

### 9.1 Google-focused measurement
The agent must recommend:
- Google Search Console verification,
- monitoring overall web search performance,
- comparing landing page behavior in GA4,
- tracking quality metrics, not just clicks.

### 9.2 GA4 quality metrics
The agent must ask which of these matter most:
- lead form submissions
- booked calls
- trial starts
- purchases
- engaged sessions
- average engagement time
- scroll depth
- assisted conversions

### 9.3 AI assistant traffic measurement
If GA4 exists, the agent should provide instructions for:
- AI referral channel grouping,
- source regex patterns,
- landing-page analysis,
- conversion analysis by AI referrals.

But the agent must state clearly: Google AI Overviews / AI Mode traffic is not separated into a special Search Console search type; it appears within regular web search reporting.

#### 9.3.1 Concrete implementation — `ai_referral_landing` event
For sites with GA4 (`gtag.js`), the assistants that send a real `document.referrer`
(ChatGPT, Perplexity, Claude, Copilot, etc. — *not* Google AI Overviews) can be
captured with a custom event:

1. On client-side landing, match `document.referrer`'s host against a source
   pattern list and, on a hit, fire:
   ```ts
   gtag('event', 'ai_referral_landing', {
     ai_source,            // 'chatgpt' | 'perplexity' | 'claude' | …
     page_path,            // location.pathname + search
     referrer,             // raw document.referrer
   });
   ```
2. In the GA4 UI: register `ai_source` as an event-scoped custom dimension, build a
   free-form exploration on the event, and optionally add an "AI Assistants" channel
   group.
3. Verify in GA4 **DebugView** before shipping.

See `.ai/examples/nextjs-analytics.ts` for a reference implementation (source
regex list, `detectAiSource`, `trackAiReferral`, client wiring, and the GA4 admin
+ DebugView checklist).

### 9.4 Bing Webmaster Tools & Copilot visibility (beyond clicks)
- Verify the site in Bing Webmaster Tools and monitor **impressions, indexing status, and grounding/citation visibility** alongside GSC and GA4.
- Treat declining clicks separately from declining impressions: content surfaced as Copilot citations or grounding references can drive brand visibility even without a traditional click.

---

## 10. Required deliverables from the AI agent

The agent must not silently change everything. It must produce:

1. **Discovery summary**
2. **Audit report** with:
   - top SEO blockers
   - top Google AI visibility blockers
   - top broader AEO blockers
3. **Priority implementation plan**
4. **Proposed diffs/snippets** for:
   - robots.txt
   - llms.txt
   - sitemap setup
   - schema blocks
   - markdown routing (if applicable)
5. **Content rewrite proposals** for opening sections and FAQs
6. **Measurement setup instructions** for GA4 / Search Console
7. **.ai/docs/AEO-CHANGES.md** after implementation

---

## 11. Reusable prompts for AI agents

### Prompt A — Discovery first
```text
You are my AI visibility implementation agent for VijayaTech Labs.
Use `.ai/framework/aeo/AEO-FRAMEWORK.md` in this repository as your operating standard.
Do not start coding.
Ask every discovery question from Section 3, grouped clearly.
After I answer, summarize the project in 5-10 bullets and wait for approval.
```

### Prompt B — Dual audit
```text
Use `.ai/framework/aeo/AEO-FRAMEWORK.md`.
Audit this project against BOTH frameworks:
1. broader AEO implementation readiness
2. Google AI visibility readiness
Do not make changes yet.
Return:
- stack summary
- SEO blockers
- Google AI blockers
- broader AEO blockers
- priority-ordered action plan
- open questions
```

### Prompt C — Minimal high-impact plan
```text
Using `.ai/framework/aeo/AEO-FRAMEWORK.md`, propose the smallest high-impact implementation plan for this project.
Prioritize baseline eligibility first, then Google AI visibility, then broader AEO.
Do not implement until approved.
```

### Prompt D — Implement carefully
```text
Implement the approved plan using `.ai/framework/aeo/AEO-FRAMEWORK.md`.
Rules:
- keep changes minimal and framework-native
- show diffs/snippets for major files before finalizing
- do not force markdown twins or edge negotiation unless justified and approved
- use preferred twin headers (§8.4.3); stack-native routes only
- keep schema truthful
- on filtered listing pages, drive H1, answer-first intro, and metadata from one source of truth (§7.1)
- keep XML sitemaps strictly 1 index level deep (`sitemap.xml` → leaf `<urlset>` → canonical HTML URL; zero nested `<sitemapindex>`), canonical HTML only (no `.md` twins, no pagination, no `/tag/*`, no drafts), with truthful `<lastmod>` (§8.2)
- if you add markdown twins, wire HTML `<link rel="alternate" type="text/markdown">`, `llms.txt`, and optional `/sitemap.md` (§8.4.1) — never SEO XML sitemaps; alternate href must match the actual twin route shape
- on Next.js App Router, never suffix /md after a catch-all — use /md/directory/[[...segments]] for directory twins (§8.4.2)
- if this is a Glint blog, follow Glint upgrade docs instead of re-implementing twins
- document every important change in .ai/docs/AEO-CHANGES.md
After implementation, give me a verification checklist.
```

### Prompt E — Content strengthening
```text
Using `.ai/framework/aeo/AEO-FRAMEWORK.md`, review the top priority pages.
Identify weak commodity content and propose stronger non-commodity rewrites.
Rewrite only the opening section first.
Also propose better headings, FAQs, proof elements, and media opportunities.
Do not edit files yet.
```

### Prompt F — Measurement setup
```text
Using `.ai/framework/aeo/AEO-FRAMEWORK.md`, inspect the analytics setup in this project.
Tell me whether GA4 appears installed, whether Search Console setup is referenced, and what information you still need.
Then provide exact next steps for:
- Search Console verification
- GA4 AI referral grouping
- quality/conversion measurement
Do not assume access to external accounts.
```

---

## 12. Final mandatory checklist

Before calling a project complete, the agent must confirm:

### SEO / Google eligibility
- [ ] Priority pages return 200 and are indexable.
- [ ] Googlebot is not accidentally blocked.
- [ ] sitemap.xml exists, is strictly 1 index level deep (zero nested `<sitemapindex>`), lists canonical HTML URLs only (zero `.md` twins, pagination, thin `/tag/*`, or drafts), and uses truthful `<lastmod>` (§8.2).
- [ ] canonical logic is correct.
- [ ] visible main content is accessible as text.
- [ ] on filtered listing pages (query-param or path-segment), the visible H1 and answer-first intro match the per-filter metadata, not a generic title (see §7.1).
- [ ] Priority commercial and technical pages include real screenshots, reproducible benchmarks, original data, or verifiable operational evidence (§2.4).
- [ ] Priority commercial, technical, editorial, comparison, and alternative pages name a real author or practitioner (§2.4).
- [ ] Install or update `verify-sitemaps.mjs` separately from sync (§8.2). Check XML, static titles, indexability and priority links. Verify SSR routes in preview or production.
- [ ] page experience issues on key pages were reviewed.
- [ ] structured data matches visible content.
- [ ] preview-control policy was reviewed intentionally.
- [ ] Search Console setup was checked or requested.
- [ ] Flat hub-and-spoke Entity Graph `@id`s standardized (legal parent `https://viswavardhan.in/#organization` vs studio `https://vijayatechlabs.com/#organization` vs ring-fenced brands) with no cross-vertical footer link wheels (§13.1).
- [ ] Primary data citation pages use median + p25–p75 + `n >= 5` floor + 40–60 word citation atoms + `Dataset` JSON/CSV `DataDownload` (§13.2).
- [ ] Programmatic filter pages capped at 2–3 dimensions with hysteresis (`mint >= 5`, hold `1..4`, `0` for `14–30d` → `noindex, follow`) (§13.3).
- [ ] Closed/sold listings hold 7-day grace state (`200 OK` + 3 similar active items) before `410 Gone` + Signal `delete` (§13.4).
- [ ] `Accept: text/markdown` negotiation parses `q`-values strictly (ignores `*/*`) and emits `Vary: Accept` on both HTML and Markdown (§13.5).

### Broader AEO
- [ ] llms.txt created or intentionally skipped.
- [ ] llms-full.txt considered (optional) or intentionally skipped — §8.4.5.
- [ ] robots.txt AI crawler policy reviewed (owner decision).
- [ ] markdown twins created or intentionally skipped.
- [ ] HTML `<link rel="alternate" type="text/markdown">` / `alternates.types` present on every page with a twin, matching the actual twin route shape (§8.4.1 / §8.4.2).
- [ ] `llms.txt` (and optional `/sitemap.md`) cross-reference twin URLs; SEO XML sitemaps exclude `.md` twins (§8.2 / §8.4.1).
- [ ] twin routes serve `Content-Type: text/markdown; charset=utf-8`, `Content-Disposition: inline`, `Cache-Control`, `Link: <html-canonical>; rel="canonical"`, and intentional `X-Robots-Tag` (no accidental HTML middleware leakage) — §8.4.3.
- [ ] static-host `_headers` or edge proxy rules enforce twin canonical `Link` + MIME when prerender drops `Response` headers (including mounted blogs) — §8.4.3.
- [ ] edge content negotiation approved by human **or** intentionally skipped — §8.4.4.
- [ ] Google Indexing API **not** used for BlogPosting/general pages — §8.4.7.
- [ ] If Glint blog: blog AEO via Glint docs; site/app via OpenStart.
- [ ] IndexNow integrated or intentionally skipped — see §8.5:
  - [ ] valid key + live key file; keyLocation matches submitted URL prefixes (root or path-scoped).
  - [ ] submit runs only after deploy completion signal for this revision.
  - [ ] URL delta uses durable cursor (adds + updates + deletes); no auto full historic on first enable.
  - [ ] 200/202 treated as receipt; 429 backoff; batches ≤ 10_000; canonical HTML URLs only by default.
- [ ] answer-first improvements proposed.
- [ ] FAQ/comparison/alternative structure proposed where helpful (`.ai/framework/templates/pages/`).

### Measurement
- [ ] GA4 presence checked.
- [ ] AI referral measurement guidance prepared.
- [ ] conversion-quality metrics identified.
- [ ] .ai/docs/AEO-CHANGES.md added/updated.

This checklist is mandatory for every VijayaTech Labs project.

---

## 13. Ecosystem Execution Standards (v1.10.0)

### 13.1 Flat Hub-and-Spoke Entity Graph & Anti-Link-Wheel Rule
- Express corporate ownership in JSON-LD using stable `@id` URIs, never sitewide cross-vertical footer link wheels.
- Canonical hierarchy:
  - Legal parent: `https://viswavardhan.in/#organization` (**ViswaVardhan Vyapara OPC Private Limited**).
  - Ventures operated directly under the parent (each setting `parentOrganization: { "@id": "https://viswavardhan.in/#organization", ... }`): `https://vijayatechlabs.com/#organization` (services studio + `creator` of OpenStart/Glint/Signal), `https://panihq.com/#organization`, `https://atharva.app/#organization`, etc.
  - Ring-fenced / regulated brands (e.g., `https://shrikarealty.in/#organization`) keep separate trust anchors (e.g., AP RERA registration, `@shrikarealty`) unless legal/compliance policy authorizes linking.
- Anchor `sameAs` on third-party authorities (GitHub, npm, LinkedIn, X, ChatGPT Business, official registries). Keep visible footer links limited to concise parent attribution rather than sideways links across unrelated consumer sites.

### 13.2 Primary Data Citation Hubs
- Publish auto-refreshed numeric benchmark pages with clean SSR HTML `<table>`s and a 40–60 word factual citation atom `<p>` directly beneath each `<h2>`.
- Always publish **median, p25–p75 interquartile range, sample size `n`, and UTC `updatedAt`**. Hide numeric aggregates whenever `n < 5` to prevent single-listing distortion.
- Emit `Dataset` JSON-LD with downloadable JSON/CSV `DataDownload` distributions.
- Keep benchmark pages (`/market/*`, `/price-trends/*`, `/market-rates/*`) intent-separated from transactional inventory filter pages.

### 13.3 Hysteresis-Gated Programmatic Pages
- Cap canonical indexable filter pages to **2–3 dimensions max** (e.g., `category × country`, `city × make`).
- Use two-threshold hysteresis (never a single oscillating threshold):
  - **Mint:** Add to sitemap (`index, follow`) only when live active inventory **`>= 5`**.
  - **Hold:** Keep already-indexed pages `index, follow` across **`1..4`** listings.
  - **Decay:** Flip to `noindex, follow` and remove from sitemap only after **`0` listings for 14–30 consecutive days**.

### 13.4 Closed / Sold 7-Day Grace Lifecycle
- **Days 0–7:** Keep URL at HTTP `200 OK` with explicit `Closed` / `Sold` status + **3 similar active items**. Remove active `JobPosting` schema on closed jobs; emit `Offer.availability = https://schema.org/SoldOut` on sold cars/properties. Push Signal `upsert` (`priority: 'high'`) so engines re-fetch and drop active rich results immediately.
- **After Day 7:** Return HTTP **`410 Gone`** (`X-Robots-Tag: noindex, nofollow`) and push Signal `action: 'delete'` (Signal's tombstone + retry queue handles lagging edge/ISR caches).

### 13.5 Signal Integration & Edge `Accept: text/markdown` Negotiation
- Always run framework cache revalidation (`revalidatePath` / purge) **before** calling Signal `POST /hook/:siteId/stream`.
- Restrict Google Indexing API fan-out strictly to `job_posting` / `broadcast_event` sites (200/day PT shared quota; never blogs/general listings).
- Ship bot telemetry non-blockingly in batches to `POST /hook/telemetry/bots` (`X-Webhook-Secret`), splitting `index_crawler` vs `live_citation_fetcher` and verifying IPs via official CIDR feeds or Cloudflare `verifiedBot`.
- Negotiate `Accept: text/markdown` **only** when `text/markdown` is explicitly requested with `q > 0` and strictly higher `q` than `text/html` (never on `*/*`). Always emit **`Vary: Accept`** on **both** HTML and Markdown responses to prevent CDN cache poisoning.
- Copy-ready templates live in `.ai/framework/aeo/templates/`.
