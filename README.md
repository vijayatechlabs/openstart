# OpenStart

**OpenStart is an agent-first project framework** for **websites, landing pages,
and product apps** that **requires exact human approval before a write** — a
reusable, **language- and framework-agnostic** starting point for mixed
human + AI teams (Claude Code, Google AntiGravity / Gemini, Codex, Cursor, …).

**Pair with [Glint](https://github.com/vijayatechlabs/glint) for blogs and long-form
content.** OpenStart owns site/app operating standards and AEO for marketing
surfaces; Glint owns the content runtime. Together they keep website, app, and
content aligned (including content handoff) and target better **SEO** and **AI
citation eligibility** — not ranking guarantees.

Use it as a GitHub template or run one command in an existing repo, and you get,
from minute one:

- a **single set of operating instructions** every AI agent reads,
- baked-in **engineering standards** (security, mobile-first, modern web,
  commenting, lean code, architecture),
- portable **guardrails** + a **Definition of Done** every change follows,
- a **standard set of project docs** (context, goals, status, tasks, changelog,
  decisions, risks, stakeholders, data log),
- a built-in **AEO / SEO standard** (shared eligibility bar with Glint blogs),
- an **Agent Runtime standard** (Two Lanes: CLI/sandbox for internal coding vs stateless MCP/MRTR for customer tools),
- one **onboarding flow** that discovers a project, plans, and (on your approval)
  wires everything in, and
- **exact approval before writes** — sandbox + browser step-up; an MCP agent
  identity is not an approval.

Works for Next.js, Astro, plain static sites, Python services — anything — on
Vercel, Netlify, Cloudflare, or a self-hosted VPS.

Built and maintained by [VijayaTech Labs](https://vijayatechlabs.com). MIT licensed.

## Quick start

**New project** — click **Use this template** on GitHub, or:
```
gh repo create my-app --template vijayatechlabs/openstart
```

**Existing project** — bootstrap, then onboard:
```
git clone --depth 1 https://github.com/vijayatechlabs/openstart.git /tmp/openstart
cd /path/to/your/project
bash /tmp/openstart/.ai/framework/sync.sh --dry-run   # preview, writes nothing
bash /tmp/openstart/.ai/framework/sync.sh             # apply
```

Then run **`/onboard`** (Claude Code; `/init-project` is an alias) or follow
`.ai/framework/ONBOARD.md` (any other agent).

## How onboarding works — one flow for new *and* existing projects

A single state-aware pipeline that **detects** whether the project is brand-new,
an existing codebase, or already on the framework, and adapts:

```
Discover → Plan → ⟨you approve once⟩ → Apply → Verify
```

The agent makes every mechanical decision; you approve **one** plan (file actions
+ the 2–3 real choices). Writes are scoped to `.ai/` + the agent stubs, on a
branch, **never touching your application code**. From then on, every agent
session reads `.ai/docs/` for context and updates it as work happens.

## How "one file for all agents" works

Each agent auto-loads a different filename. Here they're all **thin stubs that
redirect to one canonical file**, so you maintain a single source of truth:

```
CLAUDE.md   ─┐
AGENTS.md   ─┼──►  .ai/framework/AGENT-GUIDE.md   (edit this one)
GEMINI.md   ─┘
```

### Which tool auto-loads which file

| Stub file | Installed by `sync.sh` | Tools that auto-load it |
|---|---|---|
| `CLAUDE.md` | Default | Claude Code |
| `AGENTS.md` | Default | **Cursor & Composer**, OpenAI Codex, OpenCode, Windsurf, GitHub Copilot coding agent, and any `AGENTS.md`-compatible tool |
| `GEMINI.md` | Default | Gemini CLI, Google AntiGravity |
| `GROK.md` | Optional (`--extra-stubs=grok`) | Grok / tools looking for `GROK.md` |
| `.cursor/rules/openstart.mdc` | Optional (`--extra-stubs=cursor`) | Cursor native rules (`alwaysApply: true`; optional — Cursor already reads `AGENTS.md`) |
| `.github/copilot-instructions.md` | Optional (`--extra-stubs=copilot`) | GitHub Copilot IDE / PR review |

**Stubs are additive — adding any new agent takes one ~6-line redirect file**
pointing to `.ai/framework/AGENT-GUIDE.md`, with zero instruction duplication.
Once you opt into an optional stub via `--extra-stubs` (or `OPENSTART_EXTRA_STUBS`),
future `sync.sh` runs keep it up to date automatically.

## Why `.ai/` and not the repo root

All framework/meta is consolidated under one **`.ai/`** umbrella so it never
tangles with real application code. The only meta files at the repo root are the
three agent stubs and this README — everything those tools *require* to be at root.
Your `src/`, `apps/`, `packages/`, etc. live at the root alongside them.

## Layout

```
.
├── README.md / LICENSE
├── CLAUDE.md / AGENTS.md / GEMINI.md   ← thin stubs → .ai/framework/AGENT-GUIDE.md
├── .claude/
│   ├── commands/                       ← /onboard (+ /init-project alias)
│   └── skills/aeo-framework/SKILL.md   ← invokable AEO skill (Claude Code)
├── .ai/                      ← all framework + project meta (kept out of code)
│   ├── framework/              ← the reusable standard (edit-once source of truth)
│   │   ├── AGENT-GUIDE.md        ← canonical instructions for ALL agents
│   │   ├── AGENT-RUNTIME-STACK.md← two-lane agent runtime standard (CLI/sandbox vs MCP/MRTR)
│   │   ├── ONBOARD.md            ← the adopt/scaffold/update flow (all agents)
│   │   ├── sync.sh               ← installer/updater (mechanical half of /onboard)
│   │   ├── DOC-RULES.md          ← which doc to write where
│   │   ├── templates/            ← agent stubs, CI adapters and commercial page templates
│   │   └── aeo/                  ← AEO/SEO framework, prompts, checklist
│   ├── docs/                   ← per-project living docs (filled during onboarding)
│   │   ├── PROJECT-CONTEXT · STACK · GOALS · CURRENT-STATUS · TASKS · NEXT-ACTIONS
│   │   ├── CHANGELOG · DECISIONS · RISKS · STAKEHOLDERS · AEO-CHANGES · DATA-LOG
│   │   └── data/                ← datasets / exports / research dumps
│   └── examples/               ← a worked sample (delete in your own project)
├── test/                     ← OpenStart regression tests
└── (your code: src/ | apps/ | packages/ | …)
```

## Keeping projects up to date

The framework is versioned (`.ai/framework/VERSION`, git tags). To pull the latest
standard into a project that already uses it:
```
bash .ai/framework/sync.sh --dry-run                            # preview
bash .ai/framework/sync.sh                                      # latest
bash .ai/framework/sync.sh --extra-stubs=grok,cursor,copilot    # opt-in extra stubs (or =all)
FRAMEWORK_REF=v1.9.0 bash .ai/framework/sync.sh                 # pin to a release
```
Sync updates the reusable standard and creates missing project documents.
It preserves existing project documents, `.ai/examples/`, local Claude settings and your code.
Review `git diff` before you commit.

**Sitemap verification.** Install or update the [standalone verifier](.ai/framework/aeo/AEO-FRAMEWORK.md#install-or-update-the-postbuild-verifier)
separately. It uses Node.js 20 or later without additional packages.
The default command checks available static HTML. Use `--skip-html` to retain XML-only checks during migration.

## Contributing

Run `node --test` from the OpenStart root to check the standalone sitemap verifier.
When using the GitHub template, remove the example test or update its script path before deleting `.ai/examples/`.

OpenStart is intentionally opinionated and lean. Issues and PRs are welcome —
please keep changes framework-agnostic and favor folding into existing files over
adding new ones. See `.ai/framework/AGENT-GUIDE.md` for the conventions the
framework holds itself to.

## License

[MIT](./LICENSE) © VijayaTech Labs.
