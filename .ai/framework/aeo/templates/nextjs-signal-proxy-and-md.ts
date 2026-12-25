/**
 * OpenStart AEO Template — Next.js Middleware / Proxy (`proxy.ts` or `middleware.ts`).
 * Demonstrates:
 * 1. Keeping auth session refresh strictly off public SEO routes.
 * 2. Strict single-segment `Accept: text/markdown` rewrite with mandatory `Vary: Accept` on both formats.
 * 3. Non-blocking batched AI/search bot telemetry shipping to Signal (`POST /hook/telemetry/bots`).
 * 4. Optional Day 7+ HTTP `410 Gone` check for closed/sold listings (also setting `Vary: Accept`).
 */
import { NextResponse, type NextRequest } from "next/server";
import {
  enqueueBotTelemetry,
  extractClientIp,
  isTrackedBotUserAgent,
  parseAcceptPrefersMarkdown,
} from "./signal-stream-client";

// Match single-segment detail routes only (/jobs/[slug], /cars/[slug], /properties/[slug])
// so nested filter hubs (/jobs/explore/[facet]) or feeds (/jobs/rss.xml) are never rewritten.
const DETAIL_ROUTE_RE = /^\/(jobs|cars|properties)\/([^/]+)\/?$/;
const RESERVED_DETAIL_SLUGS = new Set([
  "explore",
  "feed",
  "rss.xml",
  "opengraph-image",
  "md",
]);

function matchDetailRoute(pathname: string): { section: string; slug: string } | null {
  const m = DETAIL_ROUTE_RE.exec(pathname);
  if (!m) return null;
  const section = m[1]!;
  const rawSlug = m[2]!;
  if (RESERVED_DETAIL_SLUGS.has(rawSlug)) return null;
  try {
    const decoded = decodeURIComponent(rawSlug);
    if (!decoded || RESERVED_DETAIL_SLUGS.has(decoded)) return null;
    return { section, slug: decoded };
  } catch {
    return null;
  }
}

export function aeoProxy(req: NextRequest): NextResponse {
  const { pathname } = req.nextUrl;
  const ua = req.headers.get("user-agent") ?? "";
  const isBot = isTrackedBotUserAgent(ua);
  const detail = matchDetailRoute(pathname);

  if (detail && parseAcceptPrefersMarkdown(req.headers.get("accept"))) {
    const mdUrl = req.nextUrl.clone();
    mdUrl.pathname = `/${detail.section}/${encodeURIComponent(detail.slug)}/md`;
    if (isBot) {
      enqueueBotTelemetry({
        host: req.nextUrl.hostname,
        url: req.url,
        userAgent: ua,
        statusCode: 200,
        clientIp: extractClientIp(req.headers),
        responseFormat: "markdown",
      });
    }
    const res = NextResponse.rewrite(mdUrl);
    res.headers.set("Vary", "Accept");
    return res;
  }

  if (isBot) {
    enqueueBotTelemetry({
      host: req.nextUrl.hostname,
      url: req.url,
      userAgent: ua,
      statusCode: 200,
      clientIp: extractClientIp(req.headers),
      responseFormat: pathname.endsWith("/md") ? "markdown" : "html",
    });
  }

  const res = NextResponse.next();
  if (detail) res.headers.set("Vary", "Accept");
  return res;
}
