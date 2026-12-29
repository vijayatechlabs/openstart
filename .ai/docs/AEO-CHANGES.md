# AEO Changes

Log of AEO / SEO work performed on this project, per
`framework/aeo/AEO-FRAMEWORK.md`. Newest first.

## 2026-12-29 — Static verifier review fixes (v1.11.1)

- Updated AEO §2.4, §8.2, §12, the checklist and both commercial page templates. Priority commercial pages require a visible author or practitioner.
- Added installation and update steps for projects that use `sync.sh`. The project owns its verifier copy.
- Added strict file coverage, inferred origin validation when `--origin` is omitted, XML entity decoding in `<loc>`, excluded-page errors, document title checks with named/numeric HTML character reference normalization, `<base href>`-aware fragment link resolution, and `<iframe>` fallback exclusion. Default checks report missing HTML. Use `--skip-html` for XML only.
- Added 29 permanent XML, static, mixed and SSR regression cases. See [the updated plan](plans/aeo-hygiene-and-page-blueprints.md) for verification and limitations.

## 2026-12-29 — First-hand proof gate, comparison/alternative page blueprints & static HTML verifier checks (v1.11.0)
**What changed:**
- Added `.ai/framework/templates/pages/comparison.TEMPLATE.md` and `.ai/framework/templates/pages/alternative.TEMPLATE.md`.
- Updated `.ai/framework/aeo/AEO-CHECKLIST.md` and `.ai/framework/aeo/AEO-FRAMEWORK.md` (§2.4, §8.2, §12) with first-hand proof and real practitioner/author attribution items, blueprint pointers, and postbuild static-only HTML check scope.
- Extended `.ai/examples/verify-sitemaps.mjs` with duplicate/empty `<title>` detection (ignoring `noindex`/meta-refresh pages) and opt-in `--check-reachability`, `--entry`, and `--priority-path` static crawl checks, plus `--check-html` / `--skip-html` controls.
- Updated `.ai/examples/README.md`, `.ai/framework/DOC-RULES.md`, and `.ai/docs/plans/aeo-hygiene-and-page-blueprints.md`; bumped `VERSION` to `1.11.0`.
**Why:** Standardize proof-backed commercial pages and catch duplicate titles or unreachable priority pages before deploy on static builds without adding dependencies or misstating SSR coverage.
**Verification:** `bash -n` on shell scripts, `node --check` and synthetic static/SSR fixture tests on `verify-sitemaps.mjs`, `sync.sh --dry-run` temp smoke test, and `.githooks/pre-push` version verification.

## 2026-12-21 — Concrete twin/sitemap examples, serving headers, Astro & verifier references (v1.9.0)
**What changed:**
- `AEO-FRAMEWORK.md`: added concrete valid 1-level `<sitemapindex>` + leaf `<urlset>` XML example and `verify-sitemaps.mjs` reference (§8.2); added Astro `<link rel="alternate">` + `/sitemap.md` examples and v1.8.0 supersession note for `openstart#12` / `glint#25` (§8.4.1–§8.4.2); added `Cache-Control` default and robots-middleware isolation rules (§8.4.3); split twin discovery/serving items in §12.
- `AEO-CHECKLIST.md`: expanded twin discovery & serving into four independently checkable items with Glint cross-reference.
- `.ai/framework/templates/github/indexnow.ADAPTER.md` & `.ai/examples/nextjs-indexnow.ts`: aligned step 4 / example comment to canonical HTML URLs by default (§8.5.4).
- `.ai/examples/nextjs-markdown-twin.ts`: added `DEFAULT_TWIN_CACHE_CONTROL` + configurable `robotsTag`.
- Added `.ai/examples/astro-markdown-twin.ts` and `.ai/examples/verify-sitemaps.mjs`; updated `.ai/examples/README.md`.
**Why:** Resolve GitHub issues `#12` and `#14` cleanly with stack-agnostic (Next.js + Astro) copyable examples, zero contradictory XML-sitemap rules, and an automated `postbuild` verification gate.
**Verification:** Grep audit confirmed zero conflicting XML-sitemap twin references; `verify-sitemaps.mjs` tested against valid and invalid synthetic XML fixtures; `VERSION` (`1.9.0`) matches `CHANGELOG.md`.

## 2026-12-21 — Flat 1-level canonical XML sitemaps & twin discovery cleanup (v1.8.0)
**What changed:** Hardened `AEO-FRAMEWORK.md` (§8.2, §8.4.1, §8.4.3, §8.5.4, §11, §12), `AEO-CHECKLIST.md`, `AEO-PROMPTS.md`, `AEO-AGENTS.md`, `AGENT-GUIDE.md`, and `.claude/skills/aeo-framework/SKILL.md` to forbid nested `<sitemapindex>`, remove `.md` twins from SEO XML sitemaps and default IndexNow deltas, require truthful shallow-clone-safe `<lastmod>`, exclude pagination/tag/draft bloat, and document static-host / mounted-blog canonical `Link` header injection.
**Why:** Address GSC nested `<sitemapindex>` rejections and canonical-Link XML sitemap conflicts reported from `vijayatech-marketing` + `vijayatech-blog` (`#14`).
**Verification:** Committed in `09a284d`; `VERSION` `1.8.0` matched `CHANGELOG.md`.

## 2026-08-25 — Open Graph & social link preview standard (v1.7.0)
**What changed:** Added `AEO-FRAMEWORK.md` §8.6 (absolute `og:image`/`twitter:image` mandate, 1200×630 share card, full OG/Twitter meta tag suite, crawler cache-busting), updated `AEO-CHECKLIST.md` and `AGENT-GUIDE.md` (§3.2, §6, §10), and added `openGraphMetadata` to `.ai/examples/nextjs-seo.ts`.
**Why:** Prevent broken relative-URL thumbnails on X/Twitter, LinkedIn, Slack, and AI scrapers.
**Verification:** Committed in `09a284d`; `CHANGELOG.md` updated.

## 2026-07-23 — P0 visibility plan executed (v1.5.0)
**What changed:** Implemented `aeo-p0-visibility.md`: §2.3 paired checklist, §2.4 money page, §8.1.1 retrieval-first robots, Bing/IndexNow discovery, CF Markdown for Agents in §8.4.4, entity sameAs §8.3, `llms-txt.TEMPLATE.md`, pre-draft research prompt, `nextjs-robots.ts` split, checklist/skill updates.
**Why:** Ship 2026 eligibility improvements for sites in sync with Glint blog work.
**Verification:** VERSION 1.5.0 matches CHANGELOG; dual plan status implemented.

## 2026-07-23 — P0 visibility plan filed
**What changed:** Added `.ai/docs/plans/aeo-p0-visibility.md`. Mirror plan in Glint.
**Why:** Capture follow-ons after v1.4.0.
**Verification:** Plan cross-links joint matrix with Glint.

## 2026-07-23 — AEO uplift v1.4.0 (sites + Glint alignment)
**What changed:**
- `AEO-FRAMEWORK.md` §8.2 lastmod; §8.4 stack-native twins + preferred headers + static-host note + llms-full + article meta + edge human-gate + Google Indexing non-use for BlogPosting
- OpenStart = websites/landings; Glint = blogs; shared SEO/AI eligibility; content handoff for sync (README, AGENT-GUIDE, skill, checklist)
- Removed Dualmark-as-default language across AEO-CHECKLIST, AEO-AGENTS, AEO-PROMPTS, skill, framework body
- `.ai/examples/nextjs-markdown-twin.ts`; `nextjs-seo.ts` person/blogPosting/articleOpenGraph
- Plan `.ai/docs/plans/aeo-uplift.md`; framework VERSION **1.4.0**
**Why:** Align site/landing AEO bar with Glint content runtime; better SEO + AI citation eligibility without third-party product push.
**Verification:** Dualmark string grep clean; VERSION matches CHANGELOG 1.4.0; manual review of §8.4 vs Glint `docs/AEO.md` header set.

## 2026-07-17 — IndexNow Framework Standard
**What changed:**
- `AEO-FRAMEWORK.md` §8.4.3 twin policy + §8.5 IndexNow + §12 checklist items
- `AGENT-GUIDE.md`, `AEO-CHECKLIST.md`, `AEO-AGENTS.md`, `AEO-PROMPTS.md`
- `.ai/examples/nextjs-indexnow.ts` (host filter, chunking, 200/202/429)
- `.ai/framework/templates/github/` adapter + Glint/Next examples (`glint indexnow` post-deploy)
- `.ai/docs/plans/indexnow.md`
**Why:** Post-deploy freshness notify with durable deltas; no overclaims; stack-appropriate CI.
**Verification:** Manual review against revised plan blockers B1–B6; example endpoint/key rules vs indexnow.org docs.

## YYYY-MM-DD — <change title>
**What changed:** <files / settings touched>
**Why:** <SEO / Google AI / broader AEO goal>
**Verification:** <how it was checked>
