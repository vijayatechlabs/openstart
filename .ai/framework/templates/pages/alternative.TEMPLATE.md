# Alternative Page Blueprint (`{Product} — an Alternative to {Incumbent}`)

> Reusable OpenStart commercial page scaffold aligned with `.ai/framework/aeo/AEO-FRAMEWORK.md` §2.4.
> Copy into your site repo and replace every `{placeholder}` with verified, dated facts.
> **Hard rule:** Never fabricate incumbent limitations, prices, or user reviews. Ground every difference in verifiable documentation or direct hands-on testing.

---

## Metadata & Eligibility Contract

- **Canonical URL:** `https://{domain}/alternatives/{incumbent}` (or `/{incumbent}-alternative`)
- **HTML `<title>`:** `{Incumbent} Alternative for {Specific Audience/Need} | {Brand}` (unique across the site)
- **Meta description:** 120–155 characters explaining why teams look for an alternative and what `{Product}` changes.
- **Robots:** `index, follow` (no accidental `NOARCHIVE`/`NOCACHE`/`NOSNIPPET`).
- **Open Graph:** absolute `og:image` / `twitter:image` (1200×630), `og:url` = canonical (§8.6).
- **Structured data:** `WebPage` + `BreadcrumbList` (+ `FAQPage` **only** for visible Q&A; + `Person` when practitioner author is shown).
- **Internal links:** Linked from navigation, footer/hub, or `/alternatives` index so the page is reachable in static/live crawls.
- **Last verified:** `{YYYY-MM-DD}` (match sitemap `<lastmod>`).

---

## Page Structure

### 1. H1 & Answer-First Positioning (~80–120 words)
- **One clear `<h1>`:** `Looking for a {Incumbent} alternative for {specific constraint}?`
- **Direct opening answer** (visible SSR text):
  - Name the exact pain point teams hit with `{Incumbent}` (e.g., pricing model, lock-in, hosting constraint, workflow complexity).
  - Explain in plain language how `{Product}` solves that constraint differently.
  - State clearly who `{Product}` is built for — and who should stay on `{Incumbent}`.

### 2. Key Differences at a Glance (SSR HTML `<table>`)

| Area | {Incumbent} | {Product} | Why it matters |
|---|---|---|---|
| Core trade-off 1 (e.g., pricing / lock-in) | `{verified fact}` | `{verified fact}` | `{concrete impact}` |
| Core trade-off 2 (e.g., hosting / control) | `{verified fact}` | `{verified fact}` | `{concrete impact}` |
| Core trade-off 3 (e.g., workflow / speed) | `{verified fact}` | `{verified fact}` | `{concrete impact}` |
| Missing feature / honest caveat | `{where incumbent leads}` | `{current limit}` | `{transparent note}` |

### 3. First-Hand Proof & Real Product Evidence (Required)
Replace generic claims with verifiable evidence:
- Real screenshot(s) or short annotated walkthrough of `{Product}` handling the exact job a switcher needs (descriptive `alt` text + caption).
- Reproducible setup, export/import, or performance data with date and environment details.
- Real migration proof (time to migrate, data preserved, caveats).

### 4. Switching Checklist (How to Move From {Incumbent})
1. **Export / audit:** What data or config to export from `{Incumbent}`.
2. **Import / setup:** Exact command, importer, or onboarding path in `{Product}`.
3. **Verify:** How to validate parity (URLs, redirects, billing, permissions) before cutover.
4. **Rollback / safety:** How to test safely without breaking production.

### 5. When to Stay on {Incumbent}
- 2–3 concrete scenarios where `{Incumbent}` remains the better fit (e.g., an enterprise compliance module or ecosystem integration `{Product}` intentionally excludes).

### 6. Visible FAQ (Optional — 2–4 Switching Questions)
- Focus on real migration friction (imports, pricing differences, downtime, contract/self-hosting).
- Emit `FAQPage` JSON-LD **only** for Q&A rendered visibly on the page.

### 7. Author / Practitioner Attribution (Required)
- Real author or engineering lead attribution (`Written & verified by {Full Name}, {Role}`) with link to profile/about page and `Last verified: {YYYY-MM-DD}`.

### 8. Primary CTA
- One clear, low-friction next step (migration guide, sandbox/demo, or talk to the builder).

---

## Pre-Publish Checklist

- [ ] Opening ~100 words directly state the switching reason and who `{Product}` fits.
- [ ] All `{Incumbent}` claims are factual, neutral, and dated (`YYYY-MM-DD`).
- [ ] First-hand product screenshots, migration steps, or reproducible benchmarks are included.
- [ ] Honest "When to stay on {Incumbent}" section is present.
- [ ] Real practitioner/author attribution is visible.
- [ ] Verify the unique document title and incoming links with `verify-sitemaps.mjs` (§8.2). For SSR, check the rendered page in preview or production.
- [ ] Page is linked from a hub or navigation (not an orphan).
