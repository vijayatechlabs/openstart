/**
 * OpenStart AEO Template — Cloudflare Pages Edge Bot Telemetry (`functions/_middleware.js`).
 * Uses `context.waitUntil(...)` so telemetry shipping adds zero latency to user or bot responses.
 * Requires env bindings: SIGNAL_URL, SIGNAL_WEBHOOK_SECRET (optional; inert when unset).
 */

const BOT_UA_RE =
  /ChatGPT-User|Perplexity-User|Claude-User|OAI-SearchBot|PerplexityBot|Claude-SearchBot|Google-InspectionTool|Googlebot|Bingbot|msnbot|Applebot-Extended|Applebot|YandexBot|DuckDuckBot|GPTBot|ClaudeBot|anthropic-ai|Google-Extended|CCBot|Bytespider|meta-externalagent/i;

export function shipCloudflareBotTelemetry(context, response) {
  const env = context.env || {};
  const signalUrl = (env.SIGNAL_URL || "").trim().replace(/\/+$/, "");
  const secret = (env.SIGNAL_WEBHOOK_SECRET || "").trim();
  const ua = context.request.headers.get("user-agent") || "";
  if (!signalUrl || !secret || !BOT_UA_RE.test(ua)) return;

  const contentType = response.headers.get("content-type") || "";
  const responseFormat = contentType.includes("text/markdown")
    ? "markdown"
    : contentType.includes("xml")
      ? "xml"
      : contentType.includes("json")
        ? "json"
        : "html";

  const clientIp = context.request.headers.get("cf-connecting-ip") || undefined;
  const cfVerifiedBot = Boolean(context.request.cf && context.request.cf.botManagement?.verifiedBot);
  const url = context.request.url;
  const host = new URL(url).hostname;

  const task = fetch(`${signalUrl}/hook/telemetry/bots`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Webhook-Secret": secret },
    body: JSON.stringify({
      hits: [
        {
          host,
          url,
          userAgent: ua,
          statusCode: response.status,
          ...(clientIp ? { clientIp } : {}),
          cfVerifiedBot,
          responseFormat,
          hitAt: new Date().toISOString(),
        },
      ],
    }),
  })
    .then((r) => r.body?.cancel().catch(() => {}))
    .catch(() => {});

  if (typeof context.waitUntil === "function") {
    context.waitUntil(task);
  }
}
