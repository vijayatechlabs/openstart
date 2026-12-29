# Stack & Commands

The tech stack and the exact commands that implement the **Definition of Done**
ritual (see `.ai/framework/AGENT-GUIDE.md` §10) for the OpenStart framework
repository itself.

## Stack
- **Language(s):** Markdown (standards & living docs), Bash (POSIX/macOS Bash 3.2+ scripts), TypeScript & Node ESM (copy-paste reference examples in `.ai/examples/`)
- **Framework(s):** None (framework-agnostic meta-repository)
- **Package manager:** None (zero runtime dependencies)
- **Runtime / version:** Bash 3.2+ / Node.js 20+ (for `.ai/examples/verify-sitemaps.mjs`)
- **Database / services:** None (GitHub repo + GitHub Issues for feedback queue)
- **Hosting / deploy target:** GitHub (`vijayatechlabs/openstart`, consumed via `sync.sh` or GitHub template)

## Commands
| Purpose | Command |
|---|---|
| Install deps | N/A (zero dependencies) |
| Dev server | N/A |
| Build | N/A |
| Test (shell syntax) | `bash -n .ai/framework/sync.sh && bash -n .ai/framework/feedback.sh && bash -n .ai/framework/content.sh && bash -n .githooks/pre-push` |
| Test (Node ESM example) | `node --check .ai/examples/verify-sitemaps.mjs` |
| Test (sitemap regression suite) | `node --test` or `node --test test/verify-sitemaps.test.mjs` |
| Version check (pre-push) | `bash .githooks/pre-push` |
| Sync dry-run smoke test | From a temporary project, run `FRAMEWORK_REPO="file://$OPENSTART" bash "$OPENSTART/.ai/framework/sync.sh" --dry-run`. Set `OPENSTART` to the source checkout. Sync reads committed files. |
| Security scan | `git diff main...HEAD` review for secrets, injection, unsafe shell quoting |

## Notes
- Enable repo git hooks locally with `git config core.hooksPath .githooks` (already configured in this clone).
- `.githooks/pre-push` blocks pushes whenever `.ai/framework/VERSION` does not match the latest `## [X.Y.Z]` heading in `.ai/docs/CHANGELOG.md`.
- Keep all `.ai/framework/*.sh` scripts compatible with macOS default `/bin/bash` (3.2) as well as Linux Bash 5+.
