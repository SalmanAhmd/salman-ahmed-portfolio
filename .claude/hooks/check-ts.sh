#!/usr/bin/env bash
# PostToolUse(Write|Edit): typecheck the project and lint the edited file.
# Exit 2 feeds failures back to Claude; exit 0 otherwise.
f=$(jq -r '.tool_input.file_path // .tool_response.filePath // empty')
case "$f" in *.ts|*.tsx) ;; *) exit 0 ;; esac
cd "${CLAUDE_PROJECT_DIR:-$(dirname "$0")/../..}" || exit 0
tsc_out=$(./node_modules/.bin/tsc --noEmit 2>&1); tsc_rc=$?
lint_out=$(./node_modules/.bin/oxlint --quiet "$f" 2>&1); lint_rc=$?
if [ $tsc_rc -ne 0 ] || [ $lint_rc -ne 0 ]; then
  [ $tsc_rc -ne 0 ] && printf 'Typecheck failed:\n%s\n' "$tsc_out" >&2
  [ $lint_rc -ne 0 ] && printf 'oxlint errors in %s:\n%s\n' "$f" "$lint_out" >&2
  exit 2
fi
exit 0
