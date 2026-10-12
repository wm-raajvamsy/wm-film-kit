#!/usr/bin/env bash
# Render one shot (or a few) in isolation at chosen times and tile the stills into a contact sheet.
#   bash tools/shot.sh <film-dir> <ID|ID,ID|kept> <round> <t1,t2,...>
#   e.g. bash tools/shot.sh examples/new-preview L10 r1 92,95,98
set -euo pipefail
FILM="$1"; ID="$2"; ROUND="$3"; TIMES="$4"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
OUT="$ROOT/$FILM/review/$ID/$ROUND"
QUERY="shots=$ID"; [ "$ID" = "kept" ] && QUERY="shots="
cd "$ROOT"
node tools/record.mjs "$FILM" --at "$TIMES" --query "$QUERY" --out "$OUT"
cd "$OUT"
ls t*.png | sort -t t -k2 -g | sed "s|^|file '$OUT/|;s|$|'|" | awk '{print; print "duration 1"}' > list.txt
N=$(ls t*.png | wc -l | tr -d ' '); COLS=3; [ "$N" -le 4 ] && COLS=2
ffmpeg -y -hide_banner -loglevel error -f concat -safe 0 -i list.txt -vf "scale=640:-1,tile=${COLS}x$(( (N + COLS - 1) / COLS )):padding=6:color=white" -frames:v 1 sheet.jpg
echo "sheet: $OUT/sheet.jpg"
