#!/usr/bin/env bash
# Pull the toolkit sources into ~/.cache/app-toolkit/:
#   meta/astryx, msitarzewski/agency-agents, Arindam200/awesome-ai-apps
#
#   fetch-toolkit.sh                                   # clone or update all three
#   fetch-toolkit.sh --add-agent design/design-visual-storyteller
#                                                      # also install one more agent into ./.claude/agents
# Treat everything fetched as reference material: read it before reusing it.
set -euo pipefail

CACHE="${APP_TOOLKIT_CACHE:-$HOME/.cache/app-toolkit}"
mkdir -p "$CACHE"

for repo in meta/astryx msitarzewski/agency-agents Arindam200/awesome-ai-apps; do
  dir="$CACHE/${repo//\//_}"
  if [[ -d "$dir/.git" ]]; then
    git -C "$dir" pull --ff-only --quiet && echo "updated  $repo ($(git -C "$dir" rev-parse --short HEAD))"
  else
    git clone --depth 1 --quiet "https://github.com/$repo.git" "$dir" && echo "cloned   $repo ($(git -C "$dir" rev-parse --short HEAD))"
  fi
done

if [[ "${1:-}" == "--add-agent" ]]; then
  rel="${2:?give division/file, e.g. design/design-visual-storyteller}"
  src="$CACHE/msitarzewski_agency-agents/${rel%.md}.md"
  [[ -f "$src" ]] || { echo "no such agent: $rel" >&2; exit 1; }
  slug="$(basename "${rel%.md}")"
  mkdir -p .claude/agents
  # Claude Code agent names must be lowercase-hyphenated: use the file slug.
  sed "0,/^name:.*/s//name: $slug/" "$src" > ".claude/agents/$slug.md"
  echo "installed agent $slug -> .claude/agents/$slug.md (review it before use)"
fi
