# Current Status

## Current phase

Framework release **v1.9.0** — Multi-agent optional stubs (`#11`) + complete AEO Markdown twin & 1-level canonical XML sitemap standard (`#12`, `#14`).

## What is done
- v1.4.0 twin-header / Dualmark-free standard + OpenStart ↔ Glint pairing
- v1.5.0 P0/P1 visibility (`aeo-p0-visibility.md`: paired checklist, money-page pattern, retrieval-first robots, Bing WT, CF Markdown for Agents)
- v1.6.0 Agent Runtime Stack standard (`AGENT-RUNTIME-STACK.md`, `AGENT-GUIDE.md` §3.6, `DOC-RULES.md`) + write-approval guardrails
- v1.7.0 Open Graph & social link preview standard (`AEO-FRAMEWORK.md` §8.6, `openGraphMetadata` in `nextjs-seo.ts`)
- v1.8.0 Flat 1-level canonical XML sitemap invariant & removal of `.md` twins from SEO XML sitemaps (`#14`)
- v1.9.0 Optional agent stubs (`sync.sh --extra-stubs=grok,cursor,copilot|all`) + `AGENTS.md` tool-coverage docs (`#11`); concrete XML/sitemap.md examples, `Cache-Control` + middleware isolation, Astro twin reference (`astro-markdown-twin.ts`), `postbuild` sitemap verifier (`verify-sitemaps.mjs`), split twin checklist items, and IndexNow adapter alignment (`#12`, `#14`)

## What is in progress
- None (all open issues `#11`, `#12`, `#14` resolved and ready for `main`)

## What is blocked
- None

## Latest update
- Date: 2026-12-21
- Note: Shipped v1.9.0 resolving GitHub issues #11, #12, and #14; refreshed living docs and populated `STACK.md`.
