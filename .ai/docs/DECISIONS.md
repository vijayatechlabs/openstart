# Decisions

Append-only log of decisions with lasting consequences. Newest first. Do not
rewrite past entries — supersede them with a new dated entry.

## 2026-12-29 — Select static HTML coverage explicitly (v1.11.1)

**Decision**

Check matching static files by default and report missing coverage. Require every local sitemap URL for `--check-html` and `--check-reachability`.
Allow mixed sites to require selected targets with `--priority-path`. Reserve `--skip-html` for XML-only checks.
Keep the standalone verifier under consumer control. Document installation and upgrades in the synced AEO standard.

**Reason**

Automatic checks cannot distinguish an SSR route from a missing static file. Explicit checks must fail when their required files are absent.
Separate upgrades preserve custom scripts. The default command can fail on existing HTML defects.

**Owner** — framework maintainers

**Supersedes** — the automatic skip policy for explicit checks in the commercial page blueprint decision below.

## 2026-12-29 — Place commercial page blueprints under `.ai/framework/templates/pages/` and keep postbuild HTML checks static-only
**Decision:** Put reusable commercial page blueprints (`comparison.TEMPLATE.md`, `alternative.TEMPLATE.md`) under `.ai/framework/templates/pages/` instead of `.ai/framework/aeo/templates/`, starting with the two highest-ROI formats. Extend `.ai/examples/verify-sitemaps.mjs` with duplicate `<title>` detection and opt-in `--check-reachability` / `--priority-path` checks scoped explicitly to static HTML output (auto-skipping gracefully when a dist dir has no static HTML, as in SSR-only apps).
**Why:** `.ai/framework/aeo/templates/` already holds Signal runtime/edge integration code; keeping page copy blueprints separate prevents folder drift and ensures `sync.sh` mirrors them cleanly. Starting with two blueprints limits maintenance overhead. Scoping HTML title and reachability checks to static output keeps the verifier zero-dependency and honest about SSR limits.
**Owner:** framework maintainers
**Supersedes:** none

## 2026-12-21 — Opt-in extra agent stubs via `sync.sh` (`AGENTS.md` as shared convention)
**Decision:** Keep the default root stub set lean at three files (`CLAUDE.md`, `AGENTS.md`, `GEMINI.md`), document explicitly that Cursor and Composer auto-load `AGENTS.md`, and ship optional extra stubs (`GROK.md`, `.cursor/rules/openstart.mdc`, `.github/copilot-instructions.md`) under `.ai/framework/templates/stubs/` installed via `sync.sh --extra-stubs=grok,cursor,copilot|all` (or `OPENSTART_EXTRA_STUBS`). Once installed, future `sync.sh` runs auto-update opted-in OpenStart stubs without requiring the flag again.
**Why:** Avoids cluttering every consumer repo root with tool-specific files while removing ambiguity for teams using Cursor/Composer, Grok, or Copilot and preserving "one brain, many additive ~6-line stubs" (`#11`).
**Owner:** framework maintainers
**Supersedes:** none (extends root stub convention)

## 2026-12-21 — Strictly 1-level canonical HTML XML sitemaps; retire `.md` twins from XML sitemaps
**Decision:** Enforce strictly 1 index level for SEO XML sitemaps (`sitemap.xml` `<sitemapindex>` → leaf `<urlset>` → canonical HTML URL; zero nested `<sitemapindex>`), remove `.md` twins from XML sitemaps and default IndexNow deltas, and standardize twin discovery on HTML `<link rel="alternate" type="text/markdown">`, `/llms.txt`, and optional `/sitemap.md` with explicit serving headers (`Content-Type: text/markdown; charset=utf-8`, `Content-Disposition: inline`, `Cache-Control`, `Link: <html-canonical>; rel="canonical"`, intentional `X-Robots-Tag`) enforced on static/mounted hosts via `_headers` or edge middleware. Ship `verify-sitemaps.mjs` and `astro-markdown-twin.ts` as concrete references.
**Why:** Google Search Console rejects nested `<sitemapindex>` files, ignores `<priority>`, and treats `Link: rel="canonical"` URLs inside XML `<urlset>` files as canonical conflicts while doubling sitemap size and polluting IndexNow queues (`#14`). This fulfills the serving-header, Astro-example, and split-checklist items of `#12` while superseding `#12`'s (and `vijayatechlabs/glint#25`'s) earlier request to include `.md` twins inside XML sitemaps.
**Owner:** framework maintainers
**Supersedes:** v1.2.1 / v1.3.0 guidance listing `.md` twins in `sitemap.xml` at lower priority (and the XML-sitemap inclusion item in `#12`)

## 2026-08-15 — Two-Lane Agent Runtime Stack Standard (CLI/Sandbox vs MCP/MRTR)
**Decision:** Adopt `.ai/framework/AGENT-RUNTIME-STACK.md` into the reusable framework standard. Enforce Lane A (CLI + skills + Docker sandbox for local coding agents; /clear and fresh sessions to protect prompt caching) and Lane B (stateless MCP 2026-07-28 spec with MRTR `input_required` approval gates for customer-facing write tools).
**Why:** Scalekit benchmarks showed 4–32× token inflation with fat MCP tools in coding harnesses; Anthropic guidance confirms prompt-cache degradation with dynamic tool definitions; exploit benchmarks require strict Docker isolation; customer-facing write actions require stateless elicitation/approval gates.
**Owner:** framework maintainers
**Supersedes:** none (formalizes agent runtime policy across OpenStart and child projects)

## 2026-07-23 — OpenStart sites + Glint blogs; shared AEO eligibility
**Decision:** OpenStart is the agent/standards framework for **websites, landing pages, and product apps**. Glint is the **blog/content runtime**. Both target SEO and AI citation **eligibility** (not guarantees). Shared twin-header and discovery standards stay aligned; implementation for blogs stays in Glint; sites use OpenStart examples. Content handoff keeps app and blog in sync. No Dualmark-as-default product path; stack-native twins + optional edge with human approval.
**Why:** Clear product split avoids dual runtimes while multi-repo brands get one eligibility bar and a sync path for product→post content.
**Owner:** framework maintainers
**Supersedes:** none (clarifies product pairing)

## 2026-07-23 — Preferred twin Content-Type text/markdown
**Decision:** Preferred twin `Content-Type` is `text/markdown; charset=utf-8` with the AEO header set (§8.4.3). `text/plain` is compatibility-only.
**Why:** Align with Glint; clearer AI/type signal; HTML alternate remains `type="text/markdown"`.
**Owner:** framework maintainers
**Supersedes:** earlier guidance that treated text/plain as a default experiment

## YYYY-MM-DD — <decision title>
**Decision:** <what was decided>
**Why:** <reasoning, constraints, alternatives rejected>
**Owner:** <who>
**Supersedes:** <prior decision, or "none">
