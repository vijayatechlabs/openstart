#!/usr/bin/env bash
#
# OpenStart framework installer / updater — the mechanical half of `/onboard`.
# Brings the reusable framework into THIS project (cwd), safely, on any project
# at any stage. It only edits the working tree; it never commits — review the
# git diff and commit yourself.
#
#   bash .ai/framework/sync.sh                                  # update an onboarded project
#   bash .ai/framework/sync.sh --dry-run                        # preview actions, write nothing
#   bash .ai/framework/sync.sh --extra-stubs=grok,cursor,copilot # also install optional agent stubs
#   bash .ai/framework/sync.sh --extra-stubs=all                # install all optional agent stubs
#   OPENSTART_EXTRA_STUBS=grok bash .ai/framework/sync.sh       # env alternative to --extra-stubs
#   FRAMEWORK_REF=v1.9.0 bash .ai/framework/sync.sh             # pin to a release
#
# Optional extra stubs (additive redirects to .ai/framework/AGENT-GUIDE.md):
#   grok     → GROK.md
#   cursor   → .cursor/rules/openstart.mdc  (Cursor/Composer already reads AGENTS.md)
#   copilot  → .github/copilot-instructions.md
#   all      → grok,cursor,copilot
#
# Brownfield bootstrap (project has no .ai/framework yet):
#   git clone --depth 1 https://github.com/vijayatechlabs/openstart.git /tmp/os
#   cd /path/to/your/project
#   bash /tmp/os/.ai/framework/sync.sh --dry-run   # then run without --dry-run
#
# WHY two file classes:
#   - Framework-owned (.ai/framework, .claude/commands|skills, agent stubs) are
#     the standard → overwritten/updated.
#   - Project-owned (.ai/docs/*, your code) → created only if missing, never
#     clobbered. A stub with real custom content is preserved, not replaced.
#
set -euo pipefail

REPO="${FRAMEWORK_REPO:-https://github.com/vijayatechlabs/openstart.git}"
REF="${FRAMEWORK_REF:-main}"
DRY=0
EXTRA_STUBS_RAW="${OPENSTART_EXTRA_STUBS:-}"
CLI_EXTRA_SET=0
STUB_MARKER=".ai/framework/AGENT-GUIDE.md"   # present in every OpenStart stub

say()  { printf '%s\n' "$*"; }
act()  { # act <TAG> <path> <reason>
  printf '  %-9s %-34s %s\n' "$1" "$2" "${3:-}"
}

append_extra_stubs() {
  local val="$1"
  if [ "$CLI_EXTRA_SET" -eq 0 ]; then
    EXTRA_STUBS_RAW="$val"
    CLI_EXTRA_SET=1
  else
    EXTRA_STUBS_RAW="${EXTRA_STUBS_RAW},${val}"
  fi
}

while [ $# -gt 0 ]; do
  case "$1" in
    --dry-run|--plan) DRY=1 ;;
    --extra-stubs=*)
      append_extra_stubs "${1#--extra-stubs=}"
      ;;
    --extra-stubs)
      shift
      if [ $# -eq 0 ]; then
        echo "Missing value for --extra-stubs (use: grok, cursor, copilot, or all)" >&2
        exit 2
      fi
      append_extra_stubs "$1"
      ;;
    -h|--help)
      awk '/^set -euo pipefail/{exit} /^#/{sub(/^# ?/,""); print}' "$0"
      exit 0
      ;;
    *)
      echo "Unknown option: $1 (use --dry-run or --extra-stubs=grok,cursor,copilot|all)" >&2
      exit 2
      ;;
  esac
  shift
done

# ---- Parse & validate optional extra stubs -----------------------------------
WANT_GROK=0
WANT_CURSOR=0
WANT_COPILOT=0

if [ -n "$EXTRA_STUBS_RAW" ]; then
  OLD_IFS="$IFS"
  IFS=','
  for raw_item in $EXTRA_STUBS_RAW; do
    item="$(printf '%s' "$raw_item" | tr '[:upper:]' '[:lower:]' | tr -d '[:space:]')"
    [ -z "$item" ] && continue
    case "$item" in
      grok)    WANT_GROK=1 ;;
      cursor)  WANT_CURSOR=1 ;;
      copilot) WANT_COPILOT=1 ;;
      all)     WANT_GROK=1; WANT_CURSOR=1; WANT_COPILOT=1 ;;
      *)
        IFS="$OLD_IFS"
        echo "Unknown extra stub: '$raw_item' (valid: grok, cursor, copilot, all)" >&2
        exit 2
        ;;
    esac
  done
  IFS="$OLD_IFS"
fi

# ---- Detect project state (informational; file rules are identical) ----------
if [ -d ".ai/framework" ]; then
  STATE="update"
elif [ -e package.json ] || [ -e pyproject.toml ] || [ -d src ] || \
     [ -n "$(ls -A 2>/dev/null | grep -vE '^(\.git|\.DS_Store)$' || true)" ]; then
  STATE="adopt (brownfield)"
else
  STATE="scaffold (greenfield)"
fi

# ---- Safety net: everything is recoverable only if it's in git ---------------
IN_GIT=0
if git rev-parse --git-dir >/dev/null 2>&1; then
  IN_GIT=1
  if [ -n "$(git status --porcelain 2>/dev/null || true)" ]; then
    say "⚠  Working tree is dirty. Recommended: commit/stash first so this run is"
    say "   easy to review and revert. Continuing (git is your undo)."
  fi
else
  say "⚠  Not a git repository — there is no safety net. Commit/back up before applying."
fi

warn_if_ignored() {
  local dest="$1"
  if [ "$IN_GIT" -eq 1 ] && git check-ignore -q "$dest" 2>/dev/null; then
    say "            note: $dest matches .gitignore — add an exception if you want it committed"
  fi
}

sync_stub() { # sync_stub <src> <dest> <create_reason> <required: 1|0>
  local src="$1" dest="$2" reason="$3" required="$4"
  local baseline=".ai/stub-versions/${dest##*/}.hash"
  [ -f "$src" ] || return 0
  if [ ! -e "$dest" ] && [ ! -L "$dest" ]; then
    [ "$required" = "1" ] || return 0
    act CREATE "$dest" "$reason"
  elif [ -f "$dest" ] && [ ! -L "$dest" ] && cmp -s "$src" "$dest"; then
    act SKIP "$dest" "matches the current template"
  elif [ -f "$dest" ] && [ ! -L "$dest" ] && [ -f "$baseline" ] &&
       [ "$(git hash-object --no-filters "$dest")" = "$(cat "$baseline")" ]; then
    act UPDATE "$dest" "matches the last installed template"
  else
    # A guide reference can also appear in custom instructions.
    if [ "$required" = "0" ] && ! grep -Fq "$STUB_MARKER" "$dest" 2>/dev/null; then
      return 0
    fi
    act CONFLICT "$dest" "custom or unverified content preserved"
    if [ "$DRY" -eq 0 ] && [ ! -e "$dest.openstart" ] && [ ! -L "$dest.openstart" ]; then
      cp "$src" "$dest.openstart"
    fi
    CONFLICTS=1
    return 0
  fi
  if [ "$DRY" -eq 0 ]; then
    mkdir -p "$(dirname "$dest")" "$(dirname "$baseline")"
    if ! cmp -s "$src" "$dest"; then
      cp "$src" "$dest"
    fi
    git hash-object --no-filters "$src" > "$baseline"
  fi
  warn_if_ignored "$dest"
}

# ---- Fetch the framework at REF into a temp dir ------------------------------
tmp="$(mktemp -d)"; trap 'rm -rf "$tmp"' EXIT
say "→ Fetching $REPO ($REF)…"
git clone --depth 1 --branch "$REF" "$REPO" "$tmp" >/dev/null 2>&1 \
  || { git clone --depth 1 "$REPO" "$tmp" >/dev/null 2>&1 && git -C "$tmp" checkout "$REF" >/dev/null 2>&1; } \
  || { say "✗ Could not fetch $REPO at $REF"; exit 1; }

old="$(cat .ai/framework/VERSION 2>/dev/null || echo none)"
new="$(cat "$tmp/.ai/framework/VERSION" 2>/dev/null || echo unknown)"

say ""
say "Mode: $STATE     Framework: $old → $new     $([ $DRY -eq 1 ] && echo '(DRY-RUN — no writes)')"
say ""

# ---- 1. Framework-owned: mirror (overwrite) ----------------------------------
say "Framework-owned (overwrite):"
act MIRROR ".ai/framework/" "exact mirror of the standard"
act UPDATE ".claude/commands/" "additive (keeps your own)"
act UPDATE ".claude/skills/" "additive (keeps your own)"
if [ $DRY -eq 1 ]; then
  rsync -a --delete -ni "$tmp/.ai/framework/" ".ai/framework/" 2>/dev/null | sed 's/^/      /' || true
else
  mkdir -p .ai/framework .claude/commands .claude/skills
  rsync -a --delete "$tmp/.ai/framework/" ".ai/framework/"
  rsync -a "$tmp/.claude/commands/" ".claude/commands/"
  rsync -a "$tmp/.claude/skills/"   ".claude/skills/"
fi

# ---- 2. Project-owned docs: fill-if-missing ----------------------------------
say ""
say "Project docs (.ai/docs/ — created only if missing):"
while IFS= read -r src; do
  rel="${src#"$tmp"/}"
  if [ "$rel" = ".ai/docs/FRAMEWORK-FEEDBACK.md" ] && [ -f ".ai/FEEDBACK_UPSTREAM_ONLY" ]; then
    act SKIP "$rel" "upstream-only marker — not seeded"
  elif [ -e "$rel" ]; then
    act SKIP "$rel" "exists — left as-is"
  else
    act CREATE "$rel" "template seeded"
    if [ $DRY -eq 0 ]; then mkdir -p "$(dirname "$rel")"; cp "$src" "$rel"; fi
  fi
done < <(find "$tmp/.ai/docs" -type f 2>/dev/null)

# ---- 3. Agent stubs: never clobber real custom content -----------------------
say ""
say "Agent stubs (root):"
for s in CLAUDE AGENTS GEMINI; do
  sync_stub "$tmp/$s.md" "$s.md" "redirect stub" 1
done

# ---- 3b. Optional extra stubs (opt-in, or auto-update if already installed) --
HAS_OPT_STUB=0
if [ "$WANT_GROK" -eq 1 ] || [ "$WANT_CURSOR" -eq 1 ] || [ "$WANT_COPILOT" -eq 1 ]; then
  HAS_OPT_STUB=1
else
  for existing in "GROK.md" ".cursor/rules/openstart.mdc" ".github/copilot-instructions.md"; do
    if [ -e "$existing" ] && grep -Fq "$STUB_MARKER" "$existing" 2>/dev/null; then
      HAS_OPT_STUB=1
      break
    fi
  done
fi

if [ "$HAS_OPT_STUB" -eq 1 ]; then
  say ""
  say "Optional agent stubs (additive):"
  sync_stub "$tmp/.ai/framework/templates/stubs/GROK.md" \
    "GROK.md" "optional Grok redirect stub" "$WANT_GROK"
  sync_stub "$tmp/.ai/framework/templates/stubs/openstart.mdc" \
    ".cursor/rules/openstart.mdc" "optional Cursor native rule" "$WANT_CURSOR"
  sync_stub "$tmp/.ai/framework/templates/stubs/copilot-instructions.md" \
    ".github/copilot-instructions.md" "optional GitHub Copilot stub" "$WANT_COPILOT"
fi

# ---- Summary -----------------------------------------------------------------
say ""
if [ $DRY -eq 1 ]; then
  say "Dry-run complete. Re-run without --dry-run to apply."
else
  say "✓ Applied. Framework $old → $new"
  say "  Untouched: .ai/docs/ existing files · .ai/examples/ · .claude/settings*.json · your code"
  say "  Tip: need optional stubs (Grok, native Cursor .mdc, Copilot)? Run with"
  say "       --extra-stubs=grok,cursor,copilot (or --extra-stubs=all)."
  say "  Tip: found a gap in the framework? Run /feedback (Claude Code) or"
  say "       bash .ai/framework/feedback.sh \"…\" to log it and get a ready-to-file issue."
  if [ "${CONFLICTS:-0}" = "1" ]; then
    say ""
    say "⚠  RECONCILE: a stub with custom content was kept. Its OpenStart version is"
    say "   available as *.openstart. Existing sidecars are preserved. Fold the custom instructions into"
    say "   .ai/docs/PROJECT-CONTEXT.md, then replace the stub. (/onboard does this.)"
  fi
  say ""
  say "  Next: review 'git diff', then commit."
fi
