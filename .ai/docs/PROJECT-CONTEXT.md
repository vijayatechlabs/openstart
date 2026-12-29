# Project Context

## Overview
**OpenStart** is VijayaTech’s agent-first project framework for **websites, landing pages, and product apps** (language- and stack-agnostic). It ships operating instructions, engineering standards, project doc templates, optional multi-agent stubs, an Agent Runtime Stack standard, and an **AEO/SEO standard** + copy-paste examples.

## Client / business context
Maintained by VijayaTech Labs for internal brands and external consumers. Pairs with **Glint** (blogs / long-form content) so product sites and content can share SEO/AI eligibility goals and stay in sync via content handoff.

## Current scope
- Reusable `.ai/framework/` standard (AGENT-GUIDE, AGENT-RUNTIME-STACK, ONBOARD, AEO, DOC-RULES, FEEDBACK, CONTENT-HANDOFF, `sync.sh`, optional stub templates, CI adapter contracts)
- Living docs under `.ai/docs/` for this meta-repo
- Stack examples (Next.js SEO/OG, robots, analytics, IndexNow, Next.js & Astro markdown twins, `verify-sitemaps.mjs` postbuild verifier)
- Claude Code skill + commands (`/onboard`, `/feedback`, `/content`, AEO skill)

## Not in scope
- Blog/content runtime (owned by **Glint**)
- Required CDN Workers for content negotiation (optional, human-gated per project)
- Guarantees of rankings or AI citations

## Key workflows
- Onboard/sync framework into consumer repos (`sync.sh`, optional `--extra-stubs`, `/onboard`)
- AEO audit/implement via skill + AEO-FRAMEWORK
- Content handoff from shipped features → blog brief (pairs with Glint blogs)
- Framework feedback upstream (`feedback.sh`, `/feedback`)

## Constraints
- Framework changes must remain stack-agnostic
- `VERSION` must match latest `CHANGELOG.md` tag (enforced by `.githooks/pre-push`)
- Never claim IndexNow/headers cause rankings or training ingestion

## Important notes
- Framework version: see [`.ai/framework/VERSION`](../framework/VERSION).
- AEO §8.2 covers separate verifier installation after sync and XML-only migration with `--skip-html`.
- Dual-changelog standing rule: product/framework changes go in `.ai/docs/CHANGELOG.md`; AEO/SEO standard changes go in `.ai/docs/AEO-CHANGES.md`
- Historical plans: `.ai/docs/plans/` (`indexnow.md`, `aeo-uplift.md`, `aeo-p0-visibility.md`)
