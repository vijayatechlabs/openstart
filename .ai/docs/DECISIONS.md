# Decisions

Append-only log of decisions with lasting consequences. Newest first. Do not
rewrite past entries — supersede them with a new dated entry.

## 2026-08-15 — Two-Lane Agent Runtime Stack Standard (CLI/Sandbox vs MCP/MRTR)
**Decision:** Adopt `.ai/framework/AGENT-RUNTIME-STACK.md` into the reusable framework standard. Enforce Lane A (CLI + skills + Docker sandbox for local coding agents; /clear and fresh sessions to protect prompt caching) and Lane B (stateless MCP 2026-07-28 spec with MRTR `input_required` approval gates for customer-facing write tools).
**Why:** Scalekit benchmarks showed 4–32× token inflation with fat MCP tools in coding harnesses; Anthropic guidance confirms prompt-cache degradation with dynamic tool definitions; exploit benchmarks require strict Docker isolation; customer-facing write actions require stateless elicitation/approval gates.
**Owner:** framework maintainers
**Supersedes:** none (formalizes agent runtime policy across OpenStart and child projects)

## 2026-07-23 — OpenStart sites + Glint blogs; shared AEO eligibility
**Decision:** OpenStart is the agent/standards framework for **websites, landing pages, and product apps**. Glint is the **blog/content runtime**. Both target SEO and AI citation **eligibility** (not guarantees). Shared twin-header and discovery standards stay aligned; implementation for blogs stays in Glint; sites use OpenStart examples. Content handoff keeps app and blog in sync. No Dualmark-as-default product path; stack-native twins + optional edge with human approval.
**Why:** Clear product split avoids dual runtimes while multi-repo brands get one eligibility bar and a sync path for product→post content.
**Owner:** framework maintainers
**Supersedes:** none (clarifies product pairing)

## 2026-07-23 — Preferred twin Content-Type text/markdown
**Decision:** Preferred twin `Content-Type` is `text/markdown; charset=utf-8` with the AEO header set (§8.4.3). `text/plain` is compatibility-only.
**Why:** Align with Glint; clearer AI/type signal; HTML alternate remains `type="text/markdown"`.
**Owner:** framework maintainers
**Supersedes:** earlier guidance that treated text/plain as a default experiment

## YYYY-MM-DD — <decision title>
**Decision:** <what was decided>
**Why:** <reasoning, constraints, alternatives rejected>
**Owner:** <who>
**Supersedes:** <prior decision, or "none">
