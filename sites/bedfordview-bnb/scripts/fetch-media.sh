#!/usr/bin/env bash
#
# fetch-media.sh — pull the placeholder media off the generator CDN into
# public/media/, so the site serves its own assets instead of borrowing
# someone else's bucket.
#
#   ./scripts/fetch-media.sh
#   NEXT_PUBLIC_MEDIA_BASE=/media/ npm run build
#
# You MUST do this (or, far better, replace these files with real photographs of
# the property) before launch. A third-party CDN URL is not a permanent home:
# it can change, expire, or start rate-limiting, and when it does the site is
# suddenly a page of grey rectangles.
#
# The filenames written here are the `local` names in lib/media.ts. Drop real
# photography in under exactly those names and everything keeps working.
#
set -euo pipefail

CDN="https://d8j0ntlcm91z4.cloudfront.net/user_3FYEYyb5jnJh2QZBvL0VhCT8Pb9"
DEST="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)/public/media"

mkdir -p "$DEST"

# local-name<TAB>remote-name
ASSETS=$(cat <<'LIST'
hero-courtyard.png	hf_20260828_094537_b4ecb6b0-332d-4aff-91ef-d525c71874a8.png
suite-garden.png	hf_20260828_094538_b039d86a-4b18-426d-9466-17f315052abb.png
suite-courtyard.png	hf_20260828_094538_bad952cd-1dd5-4425-b132-2c785a9d1e0c.png
suite-loft.png	hf_20260828_094537_5c130fba-c998-4a52-9dad-a10746275241.png
kitchenette.png	hf_20260828_094537_88be16a9-2b6a-4bdb-afb3-10acb45ce290.png
bathroom.png	hf_20260828_094537_e265e3a1-2333-40ea-bd6d-6deaaa447bd4.png
breakfast.png	hf_20260828_094537_04aae4f6-2047-42c2-8a23-5c66887c6b2c.png
courtyard-evening.png	hf_20260828_094537_0aeab84b-9c73-49bc-82ed-43bee9afdf09.png
lounge.png	hf_20260828_094537_131bbe05-ee66-4931-b5a4-11b0b1faec23.png
entrance.png	hf_20260828_094537_d032f766-eb68-404c-8dde-eadc0d32ddea.png
linen.png	hf_20260828_094536_8e097292-054b-4159-896b-d77a659ba299.png
desk.png	hf_20260828_094537_cdc9af2a-fbd7-4289-b1f0-aa85b5baaeec.png
hero-loop.mp4	hf_20260828_094933_c5730b2c-ae9f-42df-b563-e68078fa2638.mp4
LIST
)

failed=0
while IFS=$'\t' read -r local remote; do
  [ -z "$local" ] && continue
  printf '→ %-24s' "$local"
  if curl -fsS --retry 3 --retry-delay 2 -o "$DEST/$local" "$CDN/$remote"; then
    printf '%s\n' "$(du -h "$DEST/$local" | cut -f1)"
  else
    printf 'FAILED\n'
    rm -f "$DEST/$local"
    failed=$((failed + 1))
  fi
done <<< "$ASSETS"

if [ "$failed" -gt 0 ]; then
  echo
  echo "$failed asset(s) failed. The generator CDN expires assets — if these are"
  echo "gone for good, replace them with real photography under the same names." >&2
  exit 1
fi

cat <<'DONE'

✓ Media localised into public/media/

Now build with the local base so nothing points at the CDN any more:

    NEXT_PUBLIC_MEDIA_BASE=/media/ npm run build

Then delete the `images.remotePatterns` block in next.config.ts.
DONE
