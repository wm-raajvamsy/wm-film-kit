"""Audio is authoritative: re-time the whole film to new voice-line durations without touching shot code.

    python tools/retime.py <film-dir> snapshot                  # once, on the timing the shots were authored for
    python tools/retime.py <film-dir> apply <vo-X.json> <prefix> # after pace.py; always maps from the snapshot

Convention (see examples/new-preview):
  film/data.js   window.PH = [{at, len, end, beats, text}]  narration slots (beats are seconds relative to `at`)
                 window.CH = [{at, n, title, dur}]          chapter cards
                 window.TL = { duration: ..., ... }
  film.json      total, mix.vo (rewritten to audio/vo-<prefix>NN.wav), mix.sfx[].at
  timeline.json  music sections/accents in BEATS (music.py), duration
A piecewise-linear warp maps every old time to the new one: inside a line it stretches with the line,
between lines it shifts by the accumulated difference. Shots read PH/CH, so they follow automatically.
"""
import json, re, shutil, sys
from pathlib import Path


def main():
    film, cmd = Path(sys.argv[1]), sys.argv[2]
    base = film / ".base"
    if cmd == "snapshot":
        base.mkdir(exist_ok=True)
        for f in ("film/data.js", "film.json", "timeline.json"):
            shutil.copy(film / f, base / Path(f).name)
        print(f"snapshot -> {base}"); return
    durs = json.loads((film / sys.argv[3]).read_text()); pre = sys.argv[4]
    dj0 = (base / "data.js").read_text(); F = json.loads((base / "film.json").read_text()); TL = json.loads((base / "timeline.json").read_text())
    PH = json.loads(re.search(r"window\.PH = (\[.*?\]);", dj0, re.S).group(1))
    CH = json.loads(re.search(r"window\.CH = (\[.*?\]);", dj0, re.S).group(1))
    assert len(PH) == len(durs), f"{len(PH)} narration slots but {len(durs)} voice lines"
    knots, cum = [(0.0, 0.0)], 0.0
    for p, d in zip(PH, durs):
        knots.append((p["at"], p["at"] + cum)); cum += d["dur"] - p["len"]; knots.append((p["at"] + p["len"], p["at"] + p["len"] + cum))

    def W(t):
        for (x0, y0), (x1, y1) in zip(knots, knots[1:]):
            if t <= x1: return y0 + (t - x0) * ((y1 - y0) / (x1 - x0) if x1 > x0 else 1)
        return t + cum
    newPH = [{"at": round(W(p["at"]), 2), "len": d["dur"], "end": round(W(p["end"]), 2),
              "beats": [round(b * d["dur"] / p["len"], 2) for b in p["beats"]], "text": p["text"]} for p, d in zip(PH, durs)]
    for c in CH: c["at"] = round(W(c["at"]), 2)
    total = round(W(F["total"]), 2)
    dj = re.sub(r"window\.PH = \[.*?\];", lambda m: "window.PH = " + json.dumps(newPH) + ";", dj0, flags=re.S)
    dj = re.sub(r"window\.CH = \[.*?\];", lambda m: "window.CH = " + json.dumps(CH) + ";", dj, flags=re.S)
    dj = re.sub(r"duration: [\d.]+", f"duration: {total}", dj, count=1)
    (film / "film/data.js").write_text(dj)
    F["total"] = total
    F["mix"]["vo"] = [{"src": f"{pre}{i:02d}", "from": 0.0, "to": d["dur"], "at": newPH[i]["at"]} for i, d in enumerate(durs)]
    for s in F["mix"].get("sfx", []): s["at"] = round(W(s["at"]), 2)
    (film / "film.json").write_text(json.dumps(F, indent=1))
    spb = 60 / TL["bpm"]; TL["duration"] = total
    for s in TL.get("music", {}).get("sections", []): s["at"] = round(W(s["at"] * spb) / spb, 2)
    if "accents" in TL.get("music", {}): TL["music"]["accents"] = [round(W(a * spb) / spb, 2) for a in TL["music"]["accents"]]
    (film / "timeline.json").write_text(json.dumps(TL, indent=1))
    print(f"retimed {len(PH)} lines, {len(CH)} chapter cards; total {F.get('total')} s. Re-run music.py, sound.py, mix_speech.py.")


if __name__ == "__main__":
    main()
