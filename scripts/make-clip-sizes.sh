#!/bin/bash
# Makes the smaller copies the site serves alongside each full-size clip and poster:
#   public/video/strip/<name>.mp4    640px  homepage strip, project cards on phones
#   public/video/phone/<name>.mp4    960px  project hero on phones, half-width cards on mid-size screens
#   public/images/strip/<name>.webp  760px  homepage strip poster or still
#   public/images/photos/small/<name>.webp  800px  campaign photographs on phones and in narrow columns
# Existing copies are left alone, so run it after adding public/video/<name>.mp4 and its poster
# (public/images/thumbs/<name>.webp), or a new still in public/images/.
# Usage: ./scripts/make-clip-sizes.sh
# Requires: ffmpeg (with libx264 and libwebp)
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p public/video/strip public/video/phone public/images/strip

encode() { # source, width, crf, output
  ffmpeg -v error -y -i "$1" -an -vf "scale='min($2,iw)':-2:flags=lanczos" \
    -c:v libx264 -preset slow -crf "$3" -profile:v main -pix_fmt yuv420p -movflags +faststart "$4" </dev/null
  # A source that is already small can come out no lighter: serve the original bytes instead.
  if [ "$(stat -c%s "$4")" -ge "$(( $(stat -c%s "$1") * 9 / 10 ))" ]; then cp "$1" "$4"; fi
}

for clip in public/video/*.mp4; do
  name=$(basename "$clip")
  [ -f "public/video/strip/$name" ] || { encode "$clip" 640 27 "public/video/strip/$name"; echo "strip  $name"; }
  [ -f "public/video/phone/$name" ] || { encode "$clip" 960 26 "public/video/phone/$name"; echo "phone  $name"; }
done

for still in public/images/thumbs/*.webp public/images/*.webp; do
  name=$(basename "$still")
  case "$name" in portrait.webp) continue ;; esac
  out="public/images/strip/$name"
  [ -f "$out" ] && continue
  ffmpeg -v error -y -i "$still" -vf "scale='min(760,iw)':-2:flags=lanczos" -c:v libwebp -quality 80 "$out" </dev/null
  if [ "$(stat -c%s "$out")" -ge "$(stat -c%s "$still")" ]; then cp "$still" "$out"; fi
  echo "poster $name"
done

mkdir -p public/images/photos/small
for photo in public/images/photos/*.webp; do
  out="public/images/photos/small/$(basename "$photo")"
  [ -f "$out" ] && continue
  ffmpeg -v error -y -i "$photo" -vf "scale='min(800,iw)':-2:flags=lanczos" -c:v libwebp -quality 78 "$out" </dev/null
  echo "photo  $(basename "$photo")"
done
