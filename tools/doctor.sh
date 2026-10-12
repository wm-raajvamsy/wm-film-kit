#!/usr/bin/env bash
# Check the toolchain before starting a film.   bash tools/doctor.sh
ok=1
chk() { if eval "$2" >/dev/null 2>&1; then echo "  ok   $1"; else echo "  MISSING  $1  -> $3"; ok=0; fi; }
echo "wm-film-kit doctor"
chk "node >= 18"            "node -e 'process.exit(parseInt(process.versions.node) < 18 ? 1 : 0)'" "install Node 18+"
chk "playwright (npm i)"    "test -d node_modules/playwright"                                   "npm install"
chk "Google Chrome"         "test -d '/Applications/Google Chrome.app' || command -v google-chrome" "install Chrome (record.mjs uses channel:'chrome')"
chk "ffmpeg"                "command -v ffmpeg"                                                  "brew install ffmpeg"
chk "rubberband"            "command -v rubberband"                                              "brew install rubberband (voice pace evening)"
chk "python3"               "command -v python3"                                                 "install Python 3.11+"
chk "python packages"       "python3 -c 'import google.genai, numpy, scipy, soundfile'"          "pip install -r requirements.txt (inside .venv)"
chk "GEMINI_API_KEY"        "test -n \"\$GEMINI_API_KEY\" || grep -q '^GEMINI_API_KEY=.' .env"   "cp .env.example .env and add a key"
[ $ok = 1 ] && echo "all good" || { echo "fix the MISSING items above"; exit 1; }
