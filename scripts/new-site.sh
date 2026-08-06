#!/usr/bin/env bash
#
# new-site.sh — stamp out a new site project from templates/next-starter
#
#   ./scripts/new-site.sh <site-name> [parent-dir]
#
# Creates <parent-dir>/<site-name>, installs dependencies, and makes the first
# commit. Sites built from this repo live in their OWN repos — this script does
# not add anything back into website-blueprint.
#
set -euo pipefail

BLUEPRINT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
TEMPLATE="$BLUEPRINT_ROOT/templates/next-starter"

NAME="${1:-}"
PARENT="${2:-$(dirname "$BLUEPRINT_ROOT")}"

if [[ -z "$NAME" ]]; then
  echo "usage: $(basename "$0") <site-name> [parent-dir]" >&2
  echo "example: $(basename "$0") acme-landing ~/Developer" >&2
  exit 1
fi

if [[ ! "$NAME" =~ ^[a-z0-9][a-z0-9-]*$ ]]; then
  echo "error: site name must be kebab-case (lowercase, digits, hyphens): '$NAME'" >&2
  exit 1
fi

PARENT="${PARENT/#\~/$HOME}"
DEST="$PARENT/$NAME"

if [[ -e "$DEST" ]]; then
  echo "error: $DEST already exists — refusing to overwrite" >&2
  exit 1
fi

echo "→ creating $DEST"
mkdir -p "$DEST"

# Copy the template, excluding build artefacts and any local install.
( cd "$TEMPLATE" && tar --exclude='./node_modules' --exclude='./.next' \
    --exclude='./.vercel' --exclude='*.tsbuildinfo' -cf - . ) | ( cd "$DEST" && tar -xf - )

# Name the project after the site.
if command -v python3 >/dev/null 2>&1; then
  python3 - "$DEST/package.json" "$NAME" <<'PY'
import json, sys
path, name = sys.argv[1], sys.argv[2]
with open(path) as f:
    pkg = json.load(f)
pkg["name"] = name
with open(path, "w") as f:
    json.dump(pkg, f, indent=2)
    f.write("\n")
PY
fi

echo "→ installing dependencies"
( cd "$DEST" && npm install --no-audit --no-fund --silent )

echo "→ initialising git"
(
  cd "$DEST"
  git init --quiet
  git add -A
  git commit --quiet -m "Scaffold $NAME from website-blueprint

Token-first Next.js starter. Lock app/tokens.css before building sections."
)

cat <<EOF

✓ $NAME created at $DEST

Next:
  cd $DEST
  npm run dev

Then hand it to an agent:
  "Using /figma-website-design-blueprint, build the hero from <figma-link>"

Read TOKENS.md first. Lock tokens before writing a single component.
EOF
