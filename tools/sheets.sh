#!/usr/bin/env bash
# QA GATE step 2: stills every N seconds across the whole film, tiled 3x3 into numbered sheets.
#   bash tools/sheets.sh <film-dir> [every=3] [fmt=16x9]
set -euo pipefail
FILM="$1"; EVERY="${2:-3}"; FMT="${3:-16x9}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"; cd "$ROOT"
TOTAL=$(python3 -c "import json;print(json.load(open('$FILM/film.json'))['total'])")
TIMES=$(python3 -c "t=$TOTAL;e=$EVERY;print(','.join(str(round(x*e+e/2,2)) for x in range(int(t//e))))")
OUT="$FILM/review/sheets-$FMT"; rm -rf "$OUT"
node tools/record.mjs "$FILM" --fmt "$FMT" --at "$TIMES" --out "$OUT"
cd "$OUT"; ls t*.png | sort -t t -k2 -g > all.txt; split -l 9 all.txt grp_
for g in grp_*; do
  sed "s|^|file '$PWD/|;s|$|'|" "$g" | awk '{print; print "duration 1"}' > "$g.l"
  ffmpeg -y -hide_banner -loglevel error -f concat -safe 0 -i "$g.l" -vf "scale=960:-1,tile=3x3:padding=4:color=white" -frames:v 1 "sheet_${g#grp_}.jpg"
  echo "sheet_${g#grp_}.jpg: $(tr '\n' ' ' < "$g")"
done
rm -f grp_* all.txt
