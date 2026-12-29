# AEO proof, commercial page templates and postbuild verification

**Status** — Implemented locally in v1.11.0. Review fixes in v1.11.1.

**Date** — 2026-12-29

**Owner** — OpenStart framework maintainers

## 1. Scope and deliverables

Help buyers verify commercial claims. Detect missing pages, misleading sitemap entries, duplicate titles and broken internal navigation before deployment.
Keep the verifier standalone. Use Node.js 20 or later without additional packages.
Glint handles the blog runtime. Signal handles live monitoring.

| ID | Deliverable | Acceptance criteria |
|---|---|---|
| O1 | [Comparison template](../../framework/templates/pages/comparison.TEMPLATE.md) | Give the answer first. Date the comparison, cite sources and explain when each product fits. |
| O2 | [Alternative template](../../framework/templates/pages/alternative.TEMPLATE.md) | Show first-hand evidence, switching steps, limitations and reasons to stay. Both templates require visible attribution and prohibit invented claims. |
| O3 | [AEO checklist](../../framework/aeo/AEO-CHECKLIST.md) | Require first-hand evidence on priority commercial and technical pages. Name a real author or practitioner on priority commercial, technical, editorial, comparison and alternative pages. |
| O4 | [AEO standard](../../framework/aeo/AEO-FRAMEWORK.md) | Keep §2.4 and §12 consistent with the checklist. Explain static coverage, installation and upgrades in §8.2. |
| O5 | [Verifier](../../examples/verify-sitemaps.mjs) | Retain XML checks and implement the HTML requirements below. |
| O6 | [Examples](../../examples/README.md) and [documentation rules](../../framework/DOC-RULES.md) | Document migration and separate verifier updates. Keep page templates under `.ai/framework/templates/pages/`. |
| O7 | [Changelog](../CHANGELOG.md) and [version](../../framework/VERSION) | Record v1.11.1. Preserve the v1.11.0 and v1.10.1 entries and existing sync behavior. |
| O8 | [Permanent CLI tests](../../../test/verify-sitemaps.test.mjs) | Run temporary fixtures with the built-in Node.js test runner. Check exit codes and error messages. |

## 2. Review corrections

- **Origin validation.** Infer the expected origin from the first valid sitemap `<loc>` when `--origin` is omitted, and reject foreign child sitemaps or foreign page URLs even when their paths match local files.
- **XML entities.** Decode XML character references (`&amp;`, `&lt;`, `&gt;`, `&quot;`, `&apos;`, and numeric references) in sitemap `<loc>` values before URL parsing and local file resolution.
- **File coverage.** Match each URL in local sitemaps to a built file. Full checks fail on any missing file or an empty set of canonical URLs.
- **Indexability.** Reject listed `noindex` and meta refresh pages. Exclude these pages from title comparisons. Reject them as explicit priority targets.
- **Document titles.** Reject missing, empty and duplicate titles. Report both URLs for duplicates. Normalize named and numeric HTML character references (such as `&mdash;`/`—`, `&ndash;`/`–`, `&rsquo;`/`’`, and accented entities) and NFC form. Ignore SVG titles, comments, scripts, `<iframe>` fallback content and inert markup.
- **Links.** Follow real same-origin `<a href>` links. Resolve them against the original page URL or the first `<base href>` before excluding same-page fragments. Preserve file extensions and trailing slashes. Ignore `data-href` and `<iframe>` fallback content.
- **Migration.** The default command can fail on existing HTML defects. Use `--skip-html` to retain XML-only behavior. Do not combine it with HTML or crawl options.
- **Consumer upgrades.** Sync copies the templates. Install or update `scripts/verify-sitemaps.mjs` separately from the same OpenStart revision. Review local changes before merging.
- **Attribution.** Apply the author requirement to commercial pages, including pricing, product and service pages. Keep any visible bio and `Person` markup consistent.

### Build modes and SSR limits

| Options | Required coverage |
|---|---|
| Default | Validate XML and matching HTML. Report how many URLs lack files. |
| `--check-html` | Require a static file for every URL in local sitemaps. |
| `--check-reachability` | Include strict HTML checks. Require a path to each listed page from `/` or the configured entry pages. |
| `--priority-path=/pricing/,/compare/` | Require reachable target files and entry files. Use this mode for selected static pages on mixed sites. |
| `--entry=/,/hub/` | Set the starting paths for either crawl mode. |
| `--skip-html` | Run only XML checks. |

Explicit checks fail when required files are absent, including on SSR builds.
Use a preview or live crawl for server-rendered routes, response headers, HTTP redirects and JavaScript navigation.
Use `--allow-missing-prefix` only for absent child sitemaps under external mounts.

## 3. Verification

- [x] Run `node --check .ai/examples/verify-sitemaps.mjs` and `node --test` from the OpenStart root (29 regression tests passing).
- [x] Cover XML invariants, inferred origin checks, XML entity decoding, static and mixed builds, SSR, priority paths, URL aliases, cycles, title entity normalization, `<base href>` fragment resolution, `<iframe>` fallback exclusion, excluded pages and flag conflicts.
- [x] Check all shell scripts separately. Run `bash .githooks/pre-push` and `git diff --check`.
- [x] Test a clean consumer sync from a local snapshot. Compare both templates and check separate verifier installation and upgrades.
