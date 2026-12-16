#!/bin/bash
# UserPromptSubmit hook: append the user's prompt verbatim, with a timestamp,
# to audit/YYYY-MM.log (one file per month; old files are kept), then commit
# only that file to git. Never blocks the prompt.
set -u

ROOT="${CLAUDE_PROJECT_DIR:-$(cd "$(dirname "$0")/../.." && pwd)}"
AUDIT_DIR="$ROOT/audit"
LOG="$AUDIT_DIR/$(date '+%Y-%m').log"
STAMP="$(date '+%Y-%m-%d %H:%M:%S %z')"

mkdir -p "$AUDIT_DIR" || { echo "audit: cannot create $AUDIT_DIR" >&2; exit 1; }

PROMPT="$(jq -r '.prompt // empty')" || { echo "audit: could not parse hook input" >&2; exit 1; }

# Only the user's own prompts: skip background-task notifications from the harness.
TRIMMED="${PROMPT#"${PROMPT%%[![:space:]]*}"}"
case "$TRIMMED" in '<task-notification>'*) exit 0 ;; esac

{
  printf '===== %s =====\n' "$STAMP"
  printf '%s\n\n' "$PROMPT"
} >> "$LOG" || { echo "audit: could not write $LOG" >&2; exit 1; }

cd "$ROOT" || exit 1
REL="audit/$(basename "$LOG")"
if ! { git add -- "$REL" && git commit -q -m "audit: log prompt $STAMP" -- "$REL"; } >/dev/null 2>&1; then
  echo "audit: prompt logged to $REL but git commit failed" >&2
  exit 1
fi
exit 0
