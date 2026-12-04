#!/usr/bin/env bash
# Shrink photos for Khooneye Ma: max 1400px wide, JPEG, aiming for ≤ ~400 KB.
# Usage: ./tools/resize.sh <input-folder> [output-folder=images]
# Works on macOS (uses built-in `sips`) or anywhere with ImageMagick (`magick`/`convert`).
set -euo pipefail
IN="${1:?Usage: ./tools/resize.sh <input-folder> [output-folder]}"
OUT="${2:-images}"
mkdir -p "$OUT"
shopt -s nullglob nocaseglob
for f in "$IN"/*.{jpg,jpeg,png,heic}; do
  name="$(basename "${f%.*}" | tr '[:upper:]' '[:lower:]').jpg"
  dest="$OUT/$name"
  for q in 78 70 62 55 48; do
    if command -v sips >/dev/null 2>&1; then
      sips -Z 1400 -s format jpeg -s formatOptions "$q" "$f" --out "$dest" >/dev/null
    elif command -v magick >/dev/null 2>&1; then
      magick "$f" -auto-orient -resize '1400x1400>' -strip -quality "$q" "$dest"
    elif command -v convert >/dev/null 2>&1; then
      convert "$f" -auto-orient -resize '1400x1400>' -strip -quality "$q" "$dest"
    else
      echo "Needs macOS (sips) or ImageMagick." >&2; exit 1
    fi
    size=$(wc -c < "$dest" | tr -d ' ')
    [ "$size" -le 409600 ] && break
  done
  printf '%-28s %4d KB\n' "$name" $(( $(wc -c < "$dest") / 1024 ))
done
