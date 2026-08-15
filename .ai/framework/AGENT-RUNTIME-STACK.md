# Agent Runtime Stack — Two Lanes

> Living standard. Source: VijayaTech Agent Architecture. Applies to OpenStart,
> Hermes Ops, and any customer-facing tools. Update when the MCP spec or CLI
> benchmarks evolve.

## The rule in one line

**CLI + short skills for our own coding harness; MCP 2026-07-28 + MRTR for
customer-facing write tools. Never attach a fat MCP server "just in case."**

## Lane A — local coding (Hermes/OpenStart harness)

The interface for our own coding agents (Claude Code, AntiGravity, Codex, OpenCode
lanes under the Hermes `implementer` profile):

- **Docker sandbox** for any shell/filesystem work — never run unattended coding
  agents directly on the host (Dharma/Bheema or any VPS).
- **CLI + a short skill** per task, not a 40-tool MCP schema. Benchmark evidence
  (Scalekit 75-run GitHub benchmark, 11 Mar 2026): MCP used **4–32× the tokens**
  of CLI on identical tasks; CLI 25/25 vs MCP 18/25.
- **Fresh sessions between tasks**: Anthropic's own guidance (14 Aug 2026) — run
  `/context` in a fresh session because MCP tool definitions sit in the prefix
  and bust the prompt cache when they change; `/clear` between tasks; don't
  switch `/model` or `/effort` mid-session.
- **Why GLM-5.3 matters here**: open-weights coding jump (Terminal Bench 3.0
  4.6 → 28.3) plus an emergent cyber finding (ExploitBench 24.4 → 54.4; 2,436
  findings across 269 projects). Cheap strong models + easy exploit code = one
  more reason unattended agents stay inside the Docker sandbox, not on hosts.

## Lane B — customer-facing tools (Zira as the buyer's AR clerk)

The interface when an agent acts across customer/third-party services (NetSuite,
email, portals) with per-user OAuth and tenant isolation:

- **MCP spec 2026-07-28 (GA)** — stateless request/response, no `initialize`
  handshake, no `Mcp-Session-Id`. Each call is self-describing;
  `Mcp-Method` / `Mcp-Name` headers let a gateway route without parsing JSON.
- **MRTR (multi round-trip requests)** for every write path: a tool returns
  `resultType: "input_required"`, the client retries with `inputResponses` —
  elicitation without a held-open stream. This is the approval gate: send
  reminder, post invoice, change credit hold → always an elicitation first.
- **Tasks** move into the `io.modelcontextprotocol/tasks` extension.
- **DCR is deprecated** → Client ID Metadata Documents (CIMD). Roots / Sampling /
  Logging / HTTP+SSE have a 12-month deprecation floor; don't build new work on
  them.

## What NOT to do

- No fat GitHub/Jira MCP server on the agent gateway "just in case" — it's
  first-party-documented prompt-cache waste (see Lane A).
- No write tool without MRTR-style human elicitation.
- No unattended coding agent on a host (Docker sandbox only).

## Audit checklist (run when touching the stack)

- [ ] Coding lanes: Docker sandbox + CLI/skills; `/clear` between tasks; fresh
      session per task.
- [ ] Customer tools: MCP 2026-07-28 request/response; every write goes through
      `input_required` / `inputResponses`.
- [ ] No dormant MCP servers connected to the gateway.
- [ ] No agent has host shell access outside the sandbox.
