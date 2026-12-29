# Comparison Page Blueprint (`{Product A} vs {Product B}`)

> Reusable OpenStart commercial page scaffold aligned with `.ai/framework/aeo/AEO-FRAMEWORK.md` §2.4.
> Copy into your site repo and replace every `{placeholder}` with verified, dated facts.
> **Hard rule:** Never fabricate competitor pricing, features, benchmarks, or customer claims. If a competitor detail cannot be verified from primary documentation or direct testing, state `Unverified` or omit the row.

---

## Metadata & Eligibility Contract

- **Canonical URL:** `https://{domain}/compare/{product-a}-vs-{product-b}` (or `/vs/{competitor}`)
- **HTML `<title>`:** `{Product A} vs {Product B} ({Year}): {Key Decision Angle} | {Brand}` (unique across the site)
- **Meta description:** 120–155 characters summarizing who should choose each option.
- **Robots:** `index, follow` (never block Googlebot/Bingbot; no `NOARCHIVE`/`NOCACHE`/`NOSNIPPET`).
- **Open Graph:** absolute `og:image` / `twitter:image` (1200×630), `og:url` = canonical (§8.6).
- **Structured data:** `WebPage` + `BreadcrumbList` (+ `FAQPage` **only** for Q&A visibly rendered below; + `Person` when practitioner author is shown).
- **Internal links:** Linked from navigation, product hub, or `/compare` index so the page is reachable in static/live crawls.
- **Last verified:** `{YYYY-MM-DD}` (update whenever pricing or capabilities change; match sitemap `<lastmod>`).

---

## Page Structure

### 1. H1 & Answer-First Verdict (~80–120 words)
- **One clear `<h1>`:** `{Product A} vs {Product B}: Which fits {target workflow}?`
- **Direct opening summary** (visible text, not hidden in tabs or hero graphics):
  - State the core architectural or workflow difference in 1–2 sentences.
  - Give a plain-language verdict: choose **{Product A}** when `{concrete condition A}`; choose **{Product B}** when `{concrete condition B}`.
  - Include the verification date (`Verified {YYYY-MM-DD}`).

### 2. Side-by-Side Comparison Table (SSR HTML `<table>`)
Keep criteria concrete, verifiable, and relevant to the buyer's decision:

| Criterion | {Product A} | {Product B} | Source / Notes |
|---|---|---|---|
| Primary use case | `{fact}` | `{fact}` | `{link or direct test}` |
| Deployment / hosting | `{fact}` | `{fact}` | `{link or direct test}` |
| Pricing model | `{exact tier + date}` | `{exact tier + date}` | `{pricing page URL}` |
| Setup time / prerequisites | `{measured value}` | `{measured value}` | `{test notes}` |
| Key limit or trade-off | `{honest trade-off}` | `{honest trade-off}` | `{link or direct test}` |

### 3. First-Hand Proof & Operational Evidence (Required)
Include at least **one** verifiable first-hand proof block — never generic marketing copy:
- Real product screenshot(s) showing the exact workflow compared above (with descriptive `alt` text and caption explaining what is shown).
- Or a reproducible test/benchmark (command, dataset, hardware/region, date, and observed result).
- Or a concrete customer/operator migration note with verifiable outcomes.

### 4. Where {Product A} Wins vs Where {Product B} Wins
- **Choose {Product A} if:** 3–4 concrete buyer scenarios where your product genuinely fits better.
- **Choose {Product B} if:** 2–3 honest scenarios where the competitor is the stronger choice (builds buyer trust and avoids biased-copy signals).

### 5. Migration or Getting Started Path
- Concrete steps (3–5 numbered items) to evaluate or switch from `{Product B}` to `{Product A}`, linking to docs, pricing, or live demo.

### 6. Visible FAQ (Optional — 2–4 Real Buyer Questions)
- Answer specific switching, pricing, data-portability, or integration questions directly in 2–4 sentences each.
- Emit `FAQPage` JSON-LD **only** for questions rendered visibly on this page.

### 7. Author / Practitioner Attribution (Required)
- Name the real practitioner who tested or maintains this comparison (`Reviewed by {Full Name}, {Role}`), linking to a real profile/about page and matching `Person` JSON-LD where applicable.
- Show `Last verified: {YYYY-MM-DD}`.

### 8. Primary CTA
- One clear, truthful next step (demo, docs, self-host guide, or contact) without deceptive dark patterns.

---

## Pre-Publish Checklist

- [ ] Answer-first verdict is visible in HTML within the first ~100 words.
- [ ] Every competitor claim is cited or directly tested and carries a `YYYY-MM-DD` verification date.
- [ ] At least one real screenshot, reproducible benchmark, or operational artifact is included.
- [ ] Honest "when to choose {Product B}" section is present.
- [ ] Real practitioner/author attribution is visible.
- [ ] Verify the unique document title and incoming links with `verify-sitemaps.mjs` (§8.2). For SSR, check the rendered page in preview or production.
- [ ] Page is linked from a hub or navigation (not an orphan).
