/**
 * astro-markdown-twin.ts — Astro & framework-agnostic Markdown twin helpers.
 *
 * Illustration only (per `.ai/examples/README.md`). Copy into an Astro site or
 * marketing/landing project (e.g. `src/lib/aeo-twin.ts`). Implements
 * AEO-FRAMEWORK §8.4.1–§8.4.3.
 *
 * OpenStart vs Glint:
 *   - Use this pattern on Astro websites, landing pages, and docs owned by OpenStart.
 *   - For Glint blogs (`vijayatechlabs/glint`), use Glint's built-in twin engine
 *     instead of re-implementing twin routes in your app repo (see Glint `docs/AEO.md`;
 *     align `vijayatechlabs/glint#25` with OpenStart v1.8.0+ canonical-only XML sitemaps).
 *
 * IMPORTANT:
 *   - Keep `.md` twins OUT of SEO XML sitemaps (§8.2). Discover twins via HTML
 *     `<link rel="alternate" type="text/markdown">`, `/llms.txt`, and `/sitemap.md`.
 *   - Prerendered static Astro `.md` files drop runtime `Response` headers — also
 *     configure `_headers` or edge middleware below on static hosts (§8.4.3).
 */

/** Default public Cache-Control for markdown twins (tune to update cadence). */
export const DEFAULT_TWIN_CACHE_CONTROL =
  'public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400';

export interface MarkdownTwinOptions {
  /** Absolute canonical HTML URL, e.g. https://example.com/provider/acme */
  htmlCanonicalUrl: string;
  /** Override public Cache-Control if this page updates more or less often. */
  cacheControl?: string;
  /** Intentional robots policy; defaults to 'noindex, follow' for AI-only twins. */
  robotsTag?: string;
}

/**
 * Preferred AEO twin headers (OpenStart standard §8.4.3).
 * Explicit Content-Type, Cache-Control, canonical Link, and X-Robots-Tag prevent
 * twin endpoints from inheriting HTML middleware headers.
 */
export function markdownTwinHeaders(
  body: string,
  opts: MarkdownTwinOptions,
): Record<string, string> {
  const bytes = new TextEncoder().encode(body).length;
  const raw = Math.ceil(bytes / 4);
  const tokens = body.length === 0 ? 0 : Math.max(1, raw);

  return {
    'Content-Type': 'text/markdown; charset=utf-8',
    'Content-Disposition': 'inline',
    'Cache-Control': opts.cacheControl ?? DEFAULT_TWIN_CACHE_CONTROL,
    Link: `<${opts.htmlCanonicalUrl}>; rel="canonical"`,
    'X-Robots-Tag': opts.robotsTag ?? 'noindex, follow',
    'X-Markdown-Tokens': String(tokens),
    Vary: 'Accept, User-Agent',
    'X-AEO-Version': '1.0',
    'X-Content-Type-Options': 'nosniff',
  };
}

/** Build a 200 Web-standard Response for Astro endpoints or any WinterCG runtime. */
export function markdownTwinResponse(
  body: string,
  opts: MarkdownTwinOptions,
): Response {
  return new Response(body, {
    status: 200,
    headers: markdownTwinHeaders(body, opts),
  });
}

/*
 * ---------------------------------------------------------------------------
 * 1. Example Astro endpoint — `src/pages/provider/[slug].md.ts`
 *    Serves `/provider/acme.md` (SSR or prerendered SSG).
 * ---------------------------------------------------------------------------
 *
 * import type { APIRoute } from 'astro';
 * import { markdownTwinResponse } from '../../lib/aeo-twin';
 * import { getAllProviders, getProviderMarkdown } from '../../lib/content';
 *
 * export async function getStaticPaths() {
 *   const providers = await getAllProviders();
 *   return providers.map((p) => ({ params: { slug: p.slug } }));
 * }
 *
 * export const GET: APIRoute = async ({ params, site }) => {
 *   const slug = params.slug ?? '';
 *   const body = await getProviderMarkdown(slug);
 *   if (!body) return new Response('Not found', { status: 404 });
 *
 *   const origin = site?.toString() ?? 'https://example.com';
 *   const htmlCanonicalUrl = new URL(`/provider/${slug}/`, origin).href;
 *   return markdownTwinResponse(body, { htmlCanonicalUrl });
 * };
 *
 * ---------------------------------------------------------------------------
 * 2. HTML alternate discovery — inside your Astro `<head>` layout
 * ---------------------------------------------------------------------------
 *
 * ---
 * const canonicalUrl = new URL(Astro.url.pathname, Astro.site).href;
 * const twinUrl = `${canonicalUrl.replace(/\/$/, '')}.md`;
 * ---
 * <link rel="canonical" href={canonicalUrl} />
 * <link rel="alternate" type="text/markdown" href={twinUrl} />
 *
 * ---------------------------------------------------------------------------
 * 3. Static hosts — enforcing headers when SSG prerendering drops Response headers
 * ---------------------------------------------------------------------------
 *
 * Small sites (<100 rules on Cloudflare Pages): `public/_headers`
 *
 *   /*.md
 *     Content-Type: text/markdown; charset=utf-8
 *     Content-Disposition: inline
 *     Cache-Control: public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400
 *     X-Robots-Tag: noindex, follow
 *     X-Content-Type-Options: nosniff
 *
 * Larger sites or mounted blogs (scales past Cloudflare Pages' 100-rule cap):
 * inject the per-URL canonical `Link` header in `functions/_middleware.ts`:
 *
 *   export const onRequest: PagesFunction = async (context) => {
 *     const res = await context.next();
 *     const url = new URL(context.request.url);
 *     if (!url.pathname.endsWith('.md') || !res.ok) return res;
 *
 *     const htmlCanonical = `${url.origin}${url.pathname.replace(/\.md$/, '/')}`;
 *     const headers = new Headers(res.headers);
 *     headers.set('Content-Type', 'text/markdown; charset=utf-8');
 *     headers.set('Content-Disposition', 'inline');
 *     headers.set('Link', `<${htmlCanonical}>; rel="canonical"`);
 *     headers.set('X-Robots-Tag', 'noindex, follow');
 *     headers.set('X-Content-Type-Options', 'nosniff');
 *     return new Response(res.body, { status: res.status, headers });
 *   };
 */
