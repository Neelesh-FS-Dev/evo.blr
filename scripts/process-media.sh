#!/usr/bin/env bash
# Generates web-optimised media from the original Instagram files at the repo root.
# Originals are never modified. Output goes to public/media (git-ignored).
# Requires: ffmpeg (with libx264 and libvpx-vp9) and cwebp.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
OUT="$ROOT/public/media"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

src() { printf '%s/evo.blr_%s' "$ROOT" "$1"; }

# Originals, referenced by their Instagram timestamp and suffix.
RAMEN=$(src "2026-11-26_18-37-06_4038933590187194007_74137884595_1.jpg")
CURRY=$(src "2026-11-15_18-23-04_4030953998811267890_74137884595_1.jpg")
PANI=$(src "2026-11-19_17-27-04_4033824916265279146_74137884595_1.jpg")
BROCCOLINI=$(src "2026-11-09_18-36-06_4026611899004741483_74137884595_1.jpg")
BISCOFF=$(src "2026-11-22_19-38-05_4036065182665332246_74137884595_1.jpg")
DATE_TABLE=$(src "2026-07-24_18-03-43_3948319610428030136_74137884595_2.jpg")
FAMILY_TABLE=$(src "2026-07-24_18-03-43_3948319614731370079_74137884595_3.jpg")
INTERIOR=$(src "2026-07-24_18-03-43_3948319622859970179_74137884595_1.jpg")
FRUIT=$(src "2026-07-24_18-03-43_3948319623019306970_74137884595_4.jpg")
DOME=$(src "2026-08-16_16-18-22_3964936555109558794_74137884595_3.jpg")
TWIRL=$(src "2026-11-04_18-20-02_4022954331682456318_74137884595_2.jpg")
NIGHT=$(src "2026-08-16_16-18-22_3964936545999569473_74137884595_1.jpg")
PLATING_VIDEO=$(src "2026-04-25_18-46-30_3883111262893225037_74137884595.mp4")
CHEESE_VIDEO=$(src "2026-08-11_18-15-07_3961371454537295339_74137884595_1.mp4")
FLAMMA=$(src "2026-04-18_17-28-25_3877998696747568818_74137884595.jpeg")

mkdir -p "$OUT/img" "$OUT/video" "$OUT/frames"

# still <original> <ffmpeg-crop-expression> <out-base> <width>...
still() {
  local in="$1" crop="$2" base="$3"; shift 3
  local png="$TMP/$base.png"
  ffmpeg -v error -y -i "$in" -vf "crop=$crop" -frames:v 1 "$png"
  for w in "$@"; do
    cwebp -quiet -q 80 -m 6 -resize "$w" 0 "$png" -o "$OUT/img/$base-$w.webp"
  done
}

# Hero and dish imagery. Crops remove the campaign headline sitting in the top of each Instagram graphic.
still "$RAMEN"       "iw:ih*0.68:0:ih*0.32"  dish-ramen      720 1080
still "$CURRY"       "iw:ih*0.72:0:ih*0.28"  dish-curry      720 1080
still "$PANI"        "iw:ih*0.70:0:ih*0.30"  dish-pani-puri  720 1080
still "$BROCCOLINI"  "iw:ih*0.78:0:ih*0.22"  dish-broccolini 720 1080
still "$BISCOFF"     "iw:ih*0.72:0:ih*0.28"  dish-biscoff    720 1080

# Hi-res stills (3277x4096): crop out the printed campaign headline at the bottom or top.
still "$DATE_TABLE"   "iw*0.92:ih*0.49:iw*0.04:ih*0.09" people-date    800 1600
still "$FAMILY_TABLE" "iw*0.92:ih*0.49:iw*0.04:ih*0.09" people-family  800 1600
still "$INTERIOR"     "iw:ih*0.74:0:0"           interior-table 800 1600
still "$FRUIT"        "iw*0.92:ih*0.49:iw*0.04:ih*0.09" fruit-mural    800 1600

# Pizza still: crop below the printed headline, keeping the slice pull and the board.
still "$FLAMMA"       "iw:ih*0.49:0:ih*0.51"     pizza-flamma   720 1080
still "$DOME"         "iw*0.58:ih*0.80:iw*0.42:ih*0.20" dessert-dome 720 1080
still "$TWIRL"        "iw:ih*0.78:0:ih*0.22"     food-twirl     720 1080
still "$NIGHT"        "iw:ih*0.70:0:ih*0.30"     people-night   720 1080

# Official logo lockup (wordmark, accent square and tagline) from EVO's own end card.
# The end card is a flat white field, so the luminance of each pixel becomes its alpha.
# Two variants: ivory for dark surfaces, original deep teal for light surfaces.
ffmpeg -v error -y -ss 24.5 -i "$PLATING_VIDEO" -frames:v 1 "$TMP/endcard.png"
ffmpeg -v error -y -i "$TMP/endcard.png" -vf "crop=440:330:140:470" -frames:v 1 "$TMP/logo-raw.png"
mkdir -p "$OUT/brand"
ffmpeg -v error -y -i "$TMP/logo-raw.png" -vf "format=rgba,geq=r='241':g='235':b='221':a='clip((255-(0.299*r(X,Y)+0.587*g(X,Y)+0.114*b(X,Y)))*1.45,0,255)'" -frames:v 1 "$OUT/brand/evo-logo-ivory.png"
ffmpeg -v error -y -i "$TMP/logo-raw.png" -vf "format=rgba,geq=r='r(X,Y)':g='g(X,Y)':b='b(X,Y)':a='clip((255-(0.299*r(X,Y)+0.587*g(X,Y)+0.114*b(X,Y)))*1.45,0,255)'" -frames:v 1 "$OUT/brand/evo-logo-teal.png"

# Open Graph image (1200x630): hero dish on midnight emerald with the official logo.
ffmpeg -v error -y -i "$TMP/dish-ramen.png" -i "$OUT/brand/evo-logo-ivory.png" -filter_complex \
  "[0:v]scale=-2:630,pad=1200:630:(ow-iw)/2:0:color=0x062D29[bg];[1:v]scale=260:-1[lg];[bg][lg]overlay=60:60" \
  -frames:v 1 "$TMP/og.png"
cwebp -quiet -q 82 "$TMP/og.png" -o "$OUT/img/og-evo-1200.webp"

# Culinary craft film: remove the top caption band, keep the cinematic lower 72 percent.
ffmpeg -v error -y -ss 0.5 -t 9.5 -i "$CHEESE_VIDEO" -an \
  -vf "crop=iw:ih*0.72:0:ih*0.28,scale=960:-2" \
  -c:v libx264 -preset slow -crf 27 -pix_fmt yuv420p -movflags +faststart "$OUT/video/craft.mp4"
ffmpeg -v error -y -ss 0.5 -t 9.5 -i "$CHEESE_VIDEO" -an \
  -vf "crop=iw:ih*0.72:0:ih*0.28,scale=960:-2" \
  -c:v libvpx-vp9 -b:v 0 -crf 36 -row-mt 1 "$OUT/video/craft.webm"
ffmpeg -v error -y -ss 0 -i "$CHEESE_VIDEO" -frames:v 1 -vf "crop=iw:ih*0.72:0:ih*0.28,scale=960:-2" "$TMP/craft-poster.png"
cwebp -quiet -q 78 "$TMP/craft-poster.png" -o "$OUT/video/craft-poster.webp"

# Signature scroll sequence: 60 frames from the first 20 seconds of the noodle-preparation clip.
# The clip ends on a logo card at about 22.8 s, so the window stops before it.
mkdir -p "$TMP/seq"
rm -f "$OUT"/frames/*.webp
ffmpeg -v error -y -t 20 -i "$PLATING_VIDEO" -an -vf "fps=3,scale=540:960:force_original_aspect_ratio=increase,crop=540:960" -frames:v 60 "$TMP/seq/f%03d.png"
for f in "$TMP/seq"/f*.png; do
  b="$(basename "$f" .png)"
  cwebp -quiet -q 70 -m 6 "$f" -o "$OUT/frames/$b.webp"
done

echo "media written to $OUT"
find "$OUT" -type f | sort | xargs ls -la | awk '{print $5, $9}' | sed "s#$ROOT/##"
