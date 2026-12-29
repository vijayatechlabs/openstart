# Checklist

OpenStart = websites / landing pages / product apps.  
Glint = blogs / long-form content. Both aim for SEO + AI citation **eligibility**.
Paired repos: implement site AEO here; blog AEO via Glint; keep content handoff in sync.

## Paired brand (§2.3)
- [ ] Site AEO (this project) complete for priority marketing URLs
- [ ] Glint blog uses Glint doctor / UPGRADE (if blog exists) — no twin reimplementation here
- [ ] GSC + Bing Webmaster verified (or intentionally deferred)
- [ ] Content handoff configured when product + blog are split

## SEO / Google & Bing eligibility
- [ ] Priority pages return 200 and are indexable.
- [ ] Googlebot and Bingbot are not accidentally blocked (§8.1).
- [ ] Public pages have no accidental `NOARCHIVE`, `NOCACHE`, or blanket `NOSNIPPET` directives (blocks/degrades Copilot grounding; prefer `data-snippet` when controlling excerpts — §8.1).
- [ ] sitemap.xml exists, is strictly 1 index level deep (zero nested `<sitemapindex>`), lists canonical HTML URLs only (zero `.md` twins, pagination, thin `/tag/*`, or drafts), omits deleted/redirected URLs, and emits truthful `<lastmod>` + preserves `ETag`/`Last-Modified` headers (§8.2).
- [ ] Install or update `verify-sitemaps.mjs` separately from `sync.sh` (§8.2). Run XML checks after the build.
- [ ] Check static titles, indexability and priority links. Use `--check-reachability` for full static coverage. Verify SSR routes in preview or production (§8.2).
- [ ] canonical logic is correct; permanent moves use `301` (`302` only < 2 days), and permanent deletions return true `404`/`410` (§8.7).
- [ ] visible main content is accessible as text.
- [ ] Money pages: answer-first intro (~100 words) — §2.4
- [ ] Priority commercial and technical pages include real screenshots, reproducible benchmarks, original data, or verifiable operational evidence (§2.4).
- [ ] Priority commercial, technical, editorial, comparison, and alternative pages name a real author or practitioner. Match any visible bio and `Person` markup (§2.4).
- [ ] on filtered listing pages (query-param or path-segment), the visible H1 and answer-first intro match the per-filter metadata (not a generic title).
- [ ] page experience issues on key pages were reviewed.
- [ ] structured data matches visible content; Organization sameAs when real
- [ ] Open Graph & Twitter Card: `og:image` and `twitter:image` are absolute URLs (`https://...`), 1200×630 share card asset exists, `twitter:card` is `summary_large_image`, `og:url` is absolute canonical (§8.6).
- [ ] article-like pages: article meta / Article JSON-LD only when truthful (§8.4.6).
- [ ] preview-control policy was reviewed intentionally.
- [ ] Search Console setup was checked or requested.
- [ ] Bing Webmaster checked or intentionally skipped (§3.2 / §9.4).
- [ ] Google Indexing API **not** recommended for BlogPosting/general URLs (§8.4.7).
- [ ] Flat hub-and-spoke Entity Graph `@id`s standardized (legal parent `https://viswavardhan.in/#organization` vs studio `https://vijayatechlabs.com/#organization` vs ring-fenced brands) with no cross-vertical footer link wheels (§13.1).
- [ ] Primary data citation pages use median + p25–p75 + `n >= 5` floor + 40–60 word citation atoms + `Dataset` JSON/CSV `DataDownload` (§13.2).
- [ ] Programmatic filter pages capped at 2–3 dimensions with hysteresis (`mint >= 5`, hold `1..4`, `0` for `14–30d` → `noindex, follow`) (§13.3).
- [ ] Closed/sold listings hold 7-day grace state (`200 OK` + 3 similar active items) before `410 Gone` + Signal `delete` (§13.4).
- [ ] `Accept: text/markdown` negotiation parses `q`-values strictly (ignores `*/*`) and emits `Vary: Accept` on both HTML and Markdown (§13.5).

## Broader AEO
- [ ] llms.txt created or intentionally skipped.
- [ ] llms-full.txt considered (optional size-guarded full feed) or skipped (§8.4.5).
- [ ] robots.txt AI crawler policy reviewed with owner.
- [ ] markdown twins created or intentionally skipped.
- [ ] HTML `<link rel="alternate" type="text/markdown">` / `alternates.types` present on every page with a twin (matching actual twin route shape — §8.4.1 / §8.4.2).
- [ ] `llms.txt` (and optional `/sitemap.md`) cross-reference twin URLs; SEO XML sitemaps exclude `.md` twins (§8.2 / §8.4.1).
- [ ] twin routes serve `Content-Type: text/markdown; charset=utf-8`, `Content-Disposition: inline`, `Cache-Control`, `Link: <html-canonical>; rel="canonical"`, and intentional `X-Robots-Tag` (no accidental HTML middleware leakage) — §8.4.3.
- [ ] static-host `_headers` or edge proxy rules enforce twin canonical `Link` + MIME when prerender drops `Response` headers (§8.4.3).
- [ ] edge content negotiation human-approved **or** intentionally skipped — §8.4.4.
- [ ] If this is a **Glint blog**: use Glint `docs/AEO.md` / `docs/UPGRADE.md` (do not re-build blog engine; keep `vijayatechlabs/glint#25` aligned with OpenStart v1.8.0+ canonical-only XML sitemaps).
- [ ] If **app + Glint blog**: site via OpenStart; blog via Glint; content handoff for product→post sync.
- [ ] IndexNow integration (or documented as intentionally skipped if unused) — §8.5:
  - [ ] Valid key + hosted key file; `keyLocation` matches URL prefixes submitted.
  - [ ] Mounted sites: root key on parent domain or scoped key under mount.
  - [ ] Submit runs only after deploy completion signal for this revision.
  - [ ] Delta uses durable cursor or streaming webhook (adds + updates + deletes); no auto full historic on first enable (§8.5.4).
  - [ ] 200/202 as receipt; 429 backoff; prefer streaming over periodic batches (batches ≤ 10,000); host-matched canonical HTML URLs only by default.
- [ ] answer-first improvements proposed.
- [ ] FAQ/comparison/alternative structure proposed where helpful (lean blueprints in `.ai/framework/templates/pages/`).

## Measurement
- [ ] GA4 presence checked.
- [ ] AI referral measurement checked or intentionally skipped (`nextjs-analytics.ts` pattern).
- [ ] conversion-quality metrics identified.
- [ ] .ai/docs/AEO-CHANGES.md added or updated.
