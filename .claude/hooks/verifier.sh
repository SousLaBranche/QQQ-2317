#!/bin/bash
# Stop hook: lint and typecheck before Claude hands work back. Exit 2 sends the errors to Claude.

# Already sent back once this turn: let Claude stop, so an unfixable error cannot loop.
grep -q '"stop_hook_active": *true' && exit 0

cd "$(dirname "$0")/../.." || exit 1
command -v bun >/dev/null || { echo "bun absent : vérifications non faites." >&2; exit 1; }
if [ ! -d node_modules ]; then
  bun install --frozen-lockfile >/dev/null 2>&1 || { echo "bun install a échoué : vérifications non faites." >&2; exit 1; }
fi

# `bun run typecheck` checks no web file (packages/web/tsconfig.json has "files": []), so target the app config,
# with the Node types and recent lib it lacks.
typecheck() {
  (cd packages/web && bunx tsc --noEmit -p tsconfig.app.json --types node,vite/client --lib es2023,dom,dom.iterable)
}
output=$( (bun run lint && typecheck) 2>&1) && exit 0
printf 'La vérification automatique a échoué. Corrige, ou explique le blocage à Aaron :\n%s\n' "$(tail -40 <<<"$output")" >&2
exit 2
