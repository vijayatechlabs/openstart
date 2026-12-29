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

## `verify-sitemaps.mjs` (postbuild verifier)

Use Node.js 20 or later. The verifier and its tests use only built-in Node.js modules.

### Install and update

`sync.sh` leaves `.ai/examples/` and `scripts/` unchanged. Set `OPENSTART` to the
absolute path of the OpenStart checkout you used for sync. Use the same revision.
Run these commands in the consumer project for a new installation.

```sh
mkdir -p scripts
if [ -e scripts/verify-sitemaps.mjs ] || [ -L scripts/verify-sitemaps.mjs ]; then
  echo "Existing verifier. Review the upgrade diff."
else
  cp "$OPENSTART/.ai/examples/verify-sitemaps.mjs" scripts/verify-sitemaps.mjs
fi
node scripts/verify-sitemaps.mjs --help
```

For upgrades, compare the two scripts. Review the differences and merge the changes
into your project copy. Preserve local customizations.

```sh
diff -u scripts/verify-sitemaps.mjs "$OPENSTART/.ai/examples/verify-sitemaps.mjs"
```

Add the command to your existing postbuild step. Substitute your output directory for `dist`.
For a fully static site, merge this example into `package.json`.

```json
{
  "scripts": {
    "postbuild": "node scripts/verify-sitemaps.mjs dist --check-reachability"
  }
}
```

### Select the checks

All modes check XML for nested indexes, Markdown twins, duplicate URLs, missing or malformed
`<lastmod>` values, pagination and tag archives. See [AEO §8.2](../framework/aeo/AEO-FRAMEWORK.md#82-sitemap-standard).

| Option | Behavior |
|---|---|
| Default | Check matching static files. Report the number of URLs without HTML. |
| `--check-html` | Require at least one canonical URL and a static file for every URL in local sitemaps. |
| `--check-reachability` | Apply `--check-html` and require all listed pages to be reachable from the entry pages. |
| `--priority-path=/pricing/,/compare/` | Crawl only to verify the named targets unless you also request full coverage. Require entry files and reachable, indexable target files. |
| `--entry=/,/hub/` | Set one or more starting paths for a crawl. The default is `/`. |
| `--skip-html` | Use the original XML-only behavior. Do not combine with HTML or crawl options. |
| `--origin=https://example.com` | Check the origin of sitemap and page URLs. Without this option the crawler uses the first page origin. |
| `--allow-missing-prefix=/blog/` | Permit an absent child sitemap under an external mount. This option does not exempt pages in local sitemaps. |

**Migration.** The default command can now fail on existing static builds.
It rejects missing, empty or duplicate document titles. It also rejects listed
`noindex` and meta refresh pages and excludes them from title comparisons.
Use `--skip-html` for XML-only checks during migration.

**Static coverage.** The crawler follows same-origin `<a href>` links from the
actual page URL or the first `<base href>`. It reads generated HTML and ignores
script content, templates, SVG titles and `data-href`. It does not run JavaScript
or fetch HTTP headers. Use a preview or live crawl for SSR routes, HTTP redirects
and mixed-build URLs without files. Explicit checks fail if required HTML is absent.

### Run the permanent tests

From the OpenStart root, run `node --test` or `node --test test/verify-sitemaps.test.mjs`.
The suite creates temporary static and SSR fixtures, runs the CLI and checks the
exit status and diagnostics. The consumer needs only the verifier file.

## `nextjs-seo.ts` extras

Also includes `person`, `blogPosting`, `articleOpenGraph` for long-form
marketing pages (not a substitute for a Glint blog collection), and
`openGraphMetadata` for absolute-URL 1200×630 Open Graph / Twitter cards (§8.6).

---

After copying the examples you need, you can remove this folder from your project.
If you used the GitHub template, also remove the example test or point it at your installed script.
