/**
 * OpenStart AEO Template — Zero-dependency Signal Stream & Telemetry Helper.
 * Copy into `lib/signal-client.ts` (or adapt origin) for any Node/Next.js/Astro app.
 * Inert when SIGNAL_URL / SIGNAL_SITE_ID / SIGNAL_WEBHOOK_SECRET are unset.
 */

const BOT_UA_RE =
  /ChatGPT-User|Perplexity-User|Claude-User|OAI-SearchBot|PerplexityBot|Claude-SearchBot|Google-InspectionTool|Googlebot|Bingbot|msnbot|Applebot-Extended|Applebot|YandexBot|DuckDuckBot|GPTBot|ClaudeBot|anthropic-ai|Google-Extended|CCBot|Bytespider|meta-externalagent/i;

export function isTrackedBotUserAgent(ua: string | null | undefined): boolean {
  return Boolean(ua && BOT_UA_RE.test(ua));
}

export function parseAcceptPrefersMarkdown(accept: string | null | undefined): boolean {
  if (!accept || !accept.toLowerCase().includes("text/markdown")) return false;
  let mdQ = 0;
  let htmlQ = -1;
  for (const raw of accept.split(",")) {
    const parts = raw.trim().split(";").map((s) => s.trim());
    const type = parts[0]?.toLowerCase() ?? "";
    let q = 1;
    for (let i = 1; i < parts.length; i++) {
      const m = /^q=([0-9]*\.?[0-9]+)$/i.exec(parts[i]!);
      if (m) {
        const parsed = Number(m[1]);
        if (!Number.isNaN(parsed)) q = Math.min(Math.max(parsed, 0), 1);
      }
    }
    if (type === "text/markdown") mdQ = Math.max(mdQ, q);
    if (type === "text/html") htmlQ = Math.max(htmlQ, q);
  }
  if (mdQ <= 0) return false;
  return htmlQ < 0 ? true : mdQ > htmlQ;
}

export function extractClientIp(headers: Headers): string | undefined {
  const cfIp = headers.get("cf-connecting-ip")?.trim();
  if (cfIp) return cfIp;
  const fwd = headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  if (fwd) return fwd;
  const real = headers.get("x-real-ip")?.trim();
  return real || undefined;
}

export type BotTelemetryEvent = {
  host?: string;
  url: string;
  path?: string;
  userAgent: string;
  statusCode: number;
  clientIp?: string;
  cfVerifiedBot?: boolean;
  responseFormat: "html" | "markdown" | "xml" | "json" | "other";
  hitAt?: string;
};

const TELEMETRY_FLUSH_MS = 5_000;
const TELEMETRY_BATCH_SIZE = 50;
const TELEMETRY_MAX_BUFFER = 500;

let telemetryBuffer: BotTelemetryEvent[] = [];
let flushTimer: ReturnType<typeof setTimeout> | null = null;
let flushing = false;

export async function flushBotTelemetry(fetchFn: typeof fetch = fetch): Promise<number> {
  if (flushing || telemetryBuffer.length === 0) return 0;
  const signalUrl = process.env.SIGNAL_URL?.trim().replace(/\/+$/, "");
  const secret = process.env.SIGNAL_WEBHOOK_SECRET?.trim();
  if (!signalUrl || !secret) {
    telemetryBuffer = [];
    return 0;
  }

  flushing = true;
  const batch = telemetryBuffer.splice(0, TELEMETRY_BATCH_SIZE);
  try {
    const res = await fetchFn(`${signalUrl}/hook/telemetry/bots`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Webhook-Secret": secret },
      body: JSON.stringify({
        hits: batch.map((e) => {
          let host = e.host;
          if (!host) {
            try {
              host = new URL(e.url).hostname;
            } catch {
              host = "unknown";
            }
          }
          return {
            host,
            url: e.url,
            ...(e.path ? { path: e.path } : {}),
            userAgent: e.userAgent,
            statusCode: e.statusCode,
            ...(e.clientIp ? { clientIp: e.clientIp } : {}),
            ...(e.cfVerifiedBot !== undefined ? { cfVerifiedBot: e.cfVerifiedBot } : {}),
            responseFormat: e.responseFormat,
            hitAt: e.hitAt ?? new Date().toISOString(),
          };
        }),
      }),
      signal: AbortSignal.timeout(4_000),
    });
    await res.body?.cancel().catch(() => {});
    return batch.length;
  } catch {
    return 0;
  } finally {
    flushing = false;
    if (telemetryBuffer.length > 0 && !flushTimer) {
      scheduleTelemetryFlush();
    }
  }
}

function scheduleTelemetryFlush(): void {
  if (flushTimer) return;
  flushTimer = setTimeout(() => {
    flushTimer = null;
    void flushBotTelemetry();
  }, TELEMETRY_FLUSH_MS);
  if (typeof flushTimer === "object" && flushTimer && "unref" in flushTimer) {
    flushTimer.unref();
  }
}

/**
 * Queue a bot hit for non-blocking batched delivery to Signal (50 hits or 5s).
 * Safe to invoke on every public request — non-bot UAs return immediately.
 */
export function enqueueBotTelemetry(event: BotTelemetryEvent): boolean {
  if (!isTrackedBotUserAgent(event.userAgent)) return false;
  const signalUrl = process.env.SIGNAL_URL?.trim();
  const secret = process.env.SIGNAL_WEBHOOK_SECRET?.trim();
  if (!signalUrl || !secret) return false;

  if (telemetryBuffer.length >= TELEMETRY_MAX_BUFFER) {
    telemetryBuffer.shift();
  }
  telemetryBuffer.push({
    ...event,
    hitAt: event.hitAt ?? new Date().toISOString(),
  });

  if (telemetryBuffer.length >= TELEMETRY_BATCH_SIZE) {
    void flushBotTelemetry();
  } else {
    scheduleTelemetryFlush();
  }
  return true;
}

export async function pushSignalStream(opts: {
  siteOrigin: string;
  urls: string[];
  action?: "upsert" | "delete";
  priority?: "high" | "normal";
  verifyHttp?: boolean;
}): Promise<{ ok: boolean; skipped?: boolean; status?: number }> {
  const signalUrl = process.env.SIGNAL_URL?.trim().replace(/\/+$/, "");
  const siteId = process.env.SIGNAL_SITE_ID?.trim();
  const secret = process.env.SIGNAL_WEBHOOK_SECRET?.trim();
  if (!signalUrl || !siteId || !secret) return { ok: false, skipped: true };

  const origin = opts.siteOrigin.replace(/\/+$/, "");
  const urls = [
    ...new Set(
      opts.urls
        .map((u) => u.trim())
        .filter(Boolean)
        .map((u) => (u.startsWith("http") ? u : `${origin}${u.startsWith("/") ? u : `/${u}`}`)),
    ),
  ];
  if (urls.length === 0) return { ok: true, skipped: true };

  try {
    const res = await fetch(`${signalUrl}/hook/${encodeURIComponent(siteId)}/stream`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Webhook-Secret": secret },
      body: JSON.stringify({
        urls,
        action: opts.action ?? "upsert",
        ...(opts.priority ? { priority: opts.priority } : {}),
        ...(opts.verifyHttp !== undefined ? { verifyHttp: opts.verifyHttp } : {}),
      }),
      signal: AbortSignal.timeout(8_000),
    });
    await res.body?.cancel().catch(() => {});
    return { ok: res.ok, status: res.status };
  } catch {
    return { ok: false };
  }
}
