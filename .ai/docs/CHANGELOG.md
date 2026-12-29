# Changelog

Dated record of features, changes, and fixes. Newest first.

## [1.11.1] — 2026-12-29

### Fixed
- The static verifier reports missing files for every local sitemap URL in strict mode. Full reachability checks include strict mode.
- The verifier rejects listed `noindex` and meta refresh pages. It excludes them from title comparisons.
- The verifier infers the expected origin from the first valid sitemap `<loc>` when `--origin` is omitted, rejecting foreign child sitemaps and foreign page URLs even when their paths match local files.
- The XML parser decodes XML character references (such as `&amp;`) in `<loc>` before URL parsing and local file resolution.
- Title comparison normalizes equivalent named and numeric HTML character references (such as `&mdash;` and `—`) and NFC form.
- The crawler resolves relative and fragment links against each URL or its first `<base href>` before excluding same-page fragments. It ignores SVG titles, `<iframe>` fallback content, inert markup and `data-href`.
- The AEO standard and checklists require real attribution on priority commercial pages, including comparison and alternative pages.

### Added
- Dependency-free regression tests (29 cases) in `test/verify-sitemaps.test.mjs`, covering XML invariants, inferred origins, XML/HTML character references, `<base href>` fragment links, `<iframe>` fallback exclusion, static/mixed/SSR modes, and flag conflicts. Run `node --test`.
- Installation and upgrade instructions in AEO §8.2. Sync leaves the verifier under project control.

### Changed
- Automatic checks report missing static coverage. Use `--skip-html` for XML-only migration. Explicit checks fail if required HTML is missing, including on SSR builds.
- Updated the AEO plan and `.ai/framework/VERSION` to `1.11.1`.

### Review
- Reviewed the combined local changes against the AEO plan. Resolved all five follow-up verifier findings (mixed origins, XML escapes, named title entities, `<base href>` fragment links, and `<iframe>` fallback content) with permanent regression tests. — 2026-12-29

## [1.11.0] — 2026-12-29

### Added
- **Commercial page blueprints (`.ai/framework/templates/pages/`):** Added lean, answer-first templates for `comparison.TEMPLATE.md` (`X vs Y`) and `alternative.TEMPLATE.md` (`Alternative to X`), separated from `.ai/framework/aeo/templates/` (which holds Signal integration code). — 2026-12-29
- **First-hand proof & practitioner attribution gate (`AEO-CHECKLIST.md`, `AEO-FRAMEWORK.md` §2.4 & §12):** Added explicit checklist requirements for real product screenshots/benchmarks/operational evidence and real author/practitioner attribution on priority commercial and technical pages. — 2026-12-29
- **Postbuild static HTML title & reachability checks (`.ai/examples/verify-sitemaps.mjs`):** Added duplicate/empty `<title>` detection (runs automatically when matching static HTML exists in `dist`, or enforce/skip via `--check-html` / `--skip-html`) and opt-in static reachability/orphan checks (`--check-reachability`, `--entry=...`, `--priority-path=...`), with explicit static-only SSR limitation documentation. — 2026-12-29
- **Implementation plan:** Added `.ai/docs/plans/aeo-hygiene-and-page-blueprints.md`. — 2026-12-29

### Changed
- Updated `.ai/framework/DOC-RULES.md` and `.ai/examples/README.md` to register `.ai/framework/templates/pages/` and document the expanded `verify-sitemaps.mjs` flags and static-only scope. — 2026-12-29
- `.ai/framework/VERSION`: bumped to `1.11.0`. — 2026-12-29

### Review
- Reviewed the AEO plan against six smoke tests and 11 XML regression cases. Additional tests exposed gaps in static HTML verification. — 2026-12-29

## [1.10.1] — 2026-12-26

### Fixed
- Sync checks the last installed template before replacing agent instructions. It preserves custom files, symlinks and existing conflict copies.

## [1.10.0] — 2026-12-25

### Added
- **Ecosystem Execution Standards (AEO §13):**
  - Codified flat hub-and-spoke Entity Graph (`https://viswavardhan.in/#organization` legal parent vs `https://vijayatechlabs.com/#organization` studio vs ring-fenced brands) with anti-link-wheel footer rule (§13.1). — 2026-12-25
  - Added primary data citation hub standard (median, p25–p75, `n >= 5`, 40–60 word citation atoms, `Dataset` JSON/CSV `DataDownload`) (§13.2). — 2026-12-25
  - Added 2–3 dimension hysteresis-gated programmatic page standard (`mint >= 5`, hold `1..4`, `0` for `14–30d` → `noindex, follow`) (§13.3). — 2026-12-25
  - Added 7-day closed/sold grace lifecycle (`200 OK` + 3 similar active items before `410 Gone` + Signal `delete`) (§13.4). — 2026-12-25
  - Added Signal integration & strict `Accept: text/markdown` negotiation rules with mandatory `Vary: Accept` (§13.5). — 2026-12-25
  - Added copy-ready templates under `.ai/framework/aeo/templates/`: `signal-stream-client.ts` (batched bot telemetry + stream helper), `nextjs-signal-proxy-and-md.ts` (single-segment detail rewrite), and `cloudflare-pages-signal-telemetry.js`. — 2026-12-25

### Changed
- Synced the five §13 v1.10.0 items into `AEO-FRAMEWORK.md` §12 and `AEO-CHECKLIST.md`. — 2026-12-25
- Fixed `vijaytech.in` typo to `vijayatechlabs.com` in `README.md`. — 2026-12-25
- `.ai/framework/VERSION`: bumped to `1.10.0` — 2026-12-25

## [1.9.0] — 2026-12-21

### Added
- **Multi-agent stub coverage & opt-in extra stubs (`#11`):**
  - Added optional redirect stub templates under `.ai/framework/templates/stubs/` (`GROK.md`, `openstart.mdc` → `.cursor/rules/openstart.mdc`, `copilot-instructions.md` → `.github/copilot-instructions.md`). — 2026-12-21
  - Extended `.ai/framework/sync.sh` with `--extra-stubs=grok,cursor,copilot|all` and `OPENSTART_EXTRA_STUBS`, preserving custom content as `*.openstart`, warning if an optional stub is gitignored, and auto-updating previously opted-in OpenStart stubs on future runs. — 2026-12-21
  - Documented the tool-to-stub coverage matrix (explicitly noting Cursor & Composer read `AGENTS.md`) and the additive one-file redirect convention in `README.md`, `AGENT-GUIDE.md` §7, `ONBOARD.md`, `AGENTS.md`, and `DOC-RULES.md`; updated `.gitignore` to allow `.cursor/rules/`. — 2026-12-21
- **Concrete AEO twin & sitemap references (`#12`, `#14`):**
  - Added `.ai/examples/astro-markdown-twin.ts` (Astro & framework-agnostic twin helper, HTML alternate snippet, and static-host `_headers` / Cloudflare Pages middleware canonical `Link` pattern) and `.ai/examples/verify-sitemaps.mjs` (zero-dependency `postbuild` XML sitemap invariant verifier). — 2026-12-21
  - Added concrete 1-level `<sitemapindex>` + leaf `<urlset>` XML example (§8.2), `/sitemap.md` example + Astro `<link rel="alternate">` example (§8.4.1–§8.4.2), and `Cache-Control` default + robots-middleware isolation rules (§8.4.3) in `AEO-FRAMEWORK.md`. — 2026-12-21

### Changed
- Split Markdown twin discovery & serving verification into four independently checkable items in `AEO-CHECKLIST.md` and `AEO-FRAMEWORK.md` §12, cross-referencing `vijayatechlabs/glint` (`docs/AEO.md` / `glint#25` alignment with v1.8.0 canonical-only XML sitemaps) (`#12`). — 2026-12-21
- Updated `.ai/examples/nextjs-markdown-twin.ts` with `DEFAULT_TWIN_CACHE_CONTROL` (`Cache-Control` header) and configurable `robotsTag` (`#12`). — 2026-12-21
- Aligned `.ai/framework/templates/github/indexnow.ADAPTER.md` and `.ai/examples/nextjs-indexnow.ts` with v1.8.0 §8.5.4 (canonical HTML URLs only by default; twin pairing opt-in) (`#14`). — 2026-12-21
- Updated `.ai/examples/README.md` and refreshed living docs (`CURRENT-STATUS.md`, `DECISIONS.md`, `PROJECT-CONTEXT.md`, `TASKS.md`, `NEXT-ACTIONS.md`, `AEO-CHANGES.md`, `STACK.md`). — 2026-12-21
- `.ai/framework/VERSION`: bumped to `1.9.0` — 2026-12-21

## [1.8.0] — 2026-12-21

### Changed
- **Sitemap & Markdown Twin Standard Hardening (AEO §8.2, §8.4.1, §8.4.3, §8.5.4):**
  - Enforced the **strictly 1-level sitemap index invariant** (`sitemap.xml` `<sitemapindex>` → leaf `<urlset>` → canonical HTML URL; zero nested `<sitemapindex>` at Level 2+). — 2026-12-21
  - Removed `.md` twins from SEO XML sitemaps (Google ignores `<priority>` and flags canonical-Link sitemap URLs as conflicts) and defaulted IndexNow to canonical HTML URLs; standardized twin discovery on HTML `<link rel="alternate" type="text/markdown">`, `/llms.txt`, and optional `/sitemap.md`, with canonical `Link` + `Content-Disposition: inline` enforced on static/mounted hosts via `_headers` or edge proxy. — 2026-12-21
  - Codified truthful shallow-clone-safe `<lastmod>`, pagination/tag/draft exclusion (`noindex, follow` preserving analytics on non-draft visits), path-scoped multi-silo sitemaps, and `postbuild` sitemap invariant verification across `AEO-FRAMEWORK.md`, `AEO-CHECKLIST.md`, `AEO-PROMPTS.md`, `AEO-AGENTS.md`, `AGENT-GUIDE.md`, and `.claude/skills/aeo-framework/SKILL.md`. — 2026-12-21
- `.ai/framework/VERSION`: bumped to `1.8.0` — 2026-12-21

## [1.7.0] — 2026-08-25

### Added
- Open Graph & Social Link Preview Standard (AEO §8.6): absolute URL mandate for `og:image`/`twitter:image`, 1200×630 default share card standard, complete meta tag suite, and bot crawler caching/cache-busting guidance — 2026-08-25
- `AEO-CHECKLIST.md`: Open Graph & Twitter Card validation items — 2026-08-25
- `AGENT-GUIDE.md`: §3.2, §6, and §10 Definition of Done updated with social link preview verification — 2026-08-25
- `nextjs-seo.ts`: `openGraphMetadata` helper for Next.js App Router — 2026-08-25
- `.ai/framework/VERSION`: bumped to 1.7.0 — 2026-08-25

## [1.6.0] — 2026-08-15

### Added
- Agent Runtime Stack standard (`.ai/framework/AGENT-RUNTIME-STACK.md`): defines Two Lanes
  (Lane A: CLI + short skills + Docker sandboxing for coding harnesses; Lane B: stateless
  MCP 2026-07-28 + MRTR approval gates for customer-facing write tools) — 2026-08-15
- `AGENT-GUIDE.md` §3.6: agent runtime, prompt-cache preservation, and sandbox rules — 2026-08-15
- `DOC-RULES.md` & `README.md`: layout, doc rules, and feature list updated with the runtime standard — 2026-08-15
- `.ai/framework/VERSION`: bumped to 1.6.0 — 2026-08-15

## [1.5.0] — 2026-07-23

### Added
- AEO P0/P1 visibility: paired OpenStart+Glint checklist §2.3; money-page pattern §2.4;
  retrieval-first robots posture §8.1.1; Bing WT + IndexNow in discovery; platform-native
  markdown (CF Markdown for Agents) §8.4.4; entity sameAs note §8.3 — 2026-07-23
- `framework/aeo/llms-txt.TEMPLATE.md` short tour-guide template — 2026-07-23
- Pre-draft question/gap map prompt in `AEO-PROMPTS.md` — 2026-07-23
- Plan `.ai/docs/plans/aeo-p0-visibility.md` executed — 2026-07-23

### Changed
- `nextjs-robots.ts`: retrieval vs training bot split + posture switch — 2026-07-23
- Checklist / skill: paired brand, money pages, Bing, AI referral skip option — 2026-07-23

## [1.4.0] — 2026-07-23

### Added
- AEO §8.4 uplift: preferred markdown twin headers (`text/markdown` + AEO set),
  static-host header note, optional `llms-full.txt`, article metadata, edge
  negotiation human-gate, Google Indexing API non-use for BlogPosting — 2026-07-23
- OpenStart ↔ Glint pairing in README, AGENT-GUIDE, skill, checklist: sites vs
  blogs, shared SEO/AI eligibility goal, content handoff stays the sync path — 2026-07-23
- `.ai/examples/nextjs-markdown-twin.ts`: twin headers + Response + metadata helper — 2026-07-23
- `nextjs-seo.ts`: `person`, `blogPosting`, `articleOpenGraph` helpers — 2026-07-23
- `.ai/docs/plans/aeo-uplift.md`: plan for this release — 2026-07-23

### Changed
- Retire Dualmark-as-default language; stack-native twins + optional edge only — 2026-07-23
- `AEO-CHECKLIST`, `AEO-AGENTS`, `AEO-PROMPTS`, `aeo-framework` skill aligned with §8.4 — 2026-07-23

## [1.3.0] — 2026-07-17
### Added
- AEO §8.5: IndexNow standard (deploy gate, keyLocation root/scoped, git/content delta primary, batch ≤10k, 200/202/429, non-claims) — 2026-07-17
- AEO §8.4.3: twin duplicate policy (canonical Link to HTML / optional noindex) + evidence-labelled twin header guidance — 2026-07-17
- `AGENT-GUIDE.md` §6, `AEO-CHECKLIST.md`, `AEO-AGENTS.md`, `AEO-PROMPTS.md`, §12 checklist: IndexNow agent rules — 2026-07-17
- `.ai/examples/nextjs-indexnow.ts`: validateKey, keyLocation, host filter, chunking, submit (200/202/429) — 2026-07-17
- `.ai/framework/templates/github/`: IndexNow adapter contract + Glint/Next example workflows (not universal runnable) — 2026-07-17
- `.ai/docs/plans/indexnow.md`: design plan (revised after review) — 2026-07-17
- `.ai/framework/VERSION`: bump version to `1.3.0` based on recent IndexNow standard changes — 2026-07-17
- `.githooks/pre-push`: add pre-push validation script to enforce version match between VERSION and CHANGELOG.md — 2026-07-17
- `AGENT-GUIDE.md` §10: update Definition of Done to include framework version bump check — 2026-07-17

## [1.2.1] — 2026-06-19
### Added
- AEO §8.4: markdown twin discovery (HTML `alternates.types` link + sitemap.xml at
  lower priority + llms.txt) and Next.js App Router routing constraints (catch-all
  cannot be suffixed with `/md`; use `/md/directory/[[...segments]]`) — `#1`, `#5`
- `.ai/examples/nextjs-seo.ts`: reference `serializeJsonLd` + Organization / WebSite /
  BreadcrumbList / LocalBusiness JSON-LD builders, cross-linked from §8.3 — `#4`
- AEO §7.1 + checklists: H1/answer-first-intro must match per-query-param metadata on
  filtered listing pages — `#2`
- ONBOARD: brownfield `.project/` → `.ai/docs/` migration-map appendix and the
  dual-changelog standing rule (CHANGELOG vs AEO-CHANGES) — `#3`
- AEO §9.3.1 + `.ai/examples/nextjs-analytics.ts`: GA4 `ai_referral_landing`
  pattern (AI-source regex, `trackAiReferral`, admin + DebugView checklist) — `#6`
- AEO §8.1.1 + `.ai/examples/nextjs-robots.ts`: opt-in AI crawler allow-list
  (`robots.ts` allow-public/deny-private + Google-Extended decision guide) — `#7`
- AEO §7.5: standalone trust/about/faq page pattern + route→schema table, with
  `faqPage`/`aboutPage`/`webPage` builders added to `nextjs-seo.ts` — `#8`
### Changed
- Feedback pipeline: local `FRAMEWORK-FEEDBACK.md` log is now optional; added a
  `.ai/FEEDBACK_UPSTREAM_ONLY` marker that makes `feedback.sh` skip the local
  append and `sync.sh` skip seeding the log (FEEDBACK.md, AGENT-GUIDE §8,
  DOC-RULES.md) — `#9`
### Changed (polish)
- §7.1 / checklists / prompts: path-segment filter alignment; §8.4.1 prefix-twin
  `generateMetadata` example + sitemap priority hint; §8.4.2 required catch-all note;
  Prompt D synced with implementation rules; `nextjs-seo.ts` `getSiteUrl`, page-scoped
  `localBusiness` `@id`, `website` publisher link; ONBOARD optional community changelog.
### Notes
- All nine items reported via `/feedback` from the vishwakarm consumer project.

## [Unreleased]
### Added
- Project scaffolded from the VijayaTech Project Framework template.
- Feedback loop ported from Glint: `feedback.sh`, `/feedback` command, `FEEDBACK.md`,
  `FRAMEWORK-FEEDBACK.md` log template, GitHub issue form, and AGENT-GUIDE §8 — 2026-06-09
- Content handoff (ship → blog brief): `content.sh`, `/content` command,
  `CONTENT-HANDOFF.md`, `CONTENT-PIPELINE.md` log template, `templates/content-brief.yml`
  issue form, and AGENT-GUIDE §10 step 5 — 2026-06-10
- Content handoff supports two delivery modes — Local (`CONTENT_DIR` → writes the
  blog's `CONTENT-INBOX.md`) and GitHub (`CONTENT_REPO` → `gh` issue) — to pair an
  OpenStart app with its blog (e.g. a Glint blog: naam → naam-blog) — 2026-06-10

<!-- After /onboard, add an entry like:
### Added
- Project initialized: context, goals, tasks, stakeholders captured — YYYY-MM-DD
-->
