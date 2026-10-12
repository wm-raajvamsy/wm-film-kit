"""Cut a one-take narration into lines and even out its pace (a long take speeds up towards the end).

    python tools/pace.py <film-dir> <take.wav> [--target 2.6] [--max 1.12] [--prefix h]

Needs <film-dir>/lines.json (one string per line) and the split from align.py
(python tools/align.py <film-dir> --src <take-name>  ->  <film-dir>/segs-<take-name>.json).
For each line: words/s including pauses; lines faster than the target are slowed with rubberband
(-F --fine --formant, at most --max) and every line is RMS-normalised. Writes <film-dir>/audio/vo-<prefix>NN.wav
and <film-dir>/vo-<prefix>.json [{i, dur, k}] for retime.py, then prints the pace table (the QA GATE voice check).
"""
import json, subprocess, sys, wave
from pathlib import Path
import numpy as np


def rd(p):
    w = wave.open(str(p)); return np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768, w.getframerate()


def wr(p, x, r):
    w = wave.open(str(p), "wb"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(r)
    w.writeframes((np.clip(x, -1, 1) * 32767).astype(np.int16).tobytes()); w.close()


def main():
    film, take = Path(sys.argv[1]), Path(sys.argv[2])
    opt = lambda k, d: type(d)(sys.argv[sys.argv.index(k) + 1]) if k in sys.argv else d
    target, kmax, pre = opt("--target", 2.6), opt("--max", 1.12), opt("--prefix", "h")
    lines = json.loads((film / "lines.json").read_text())
    segs = json.loads((film / f"segs-{take.stem.replace('vo-', '')}.json").read_text())
    (film / "audio").mkdir(exist_ok=True); out = []
    print(f"{'line':>4} {'words/s':>8} {'stretch':>8} {'dur':>6}")
    for i, (l, s) in enumerate(zip(lines, segs)):
        src = film / "audio" / f"_cut{i:02d}.wav"; dst = film / "audio" / f"vo-{pre}{i:02d}.wav"
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(take), "-ss", str(s["from"]), "-to", str(s["to"]), str(src)], check=True)
        rate = len(l.split()) / (s["to"] - s["from"])
        k = min(kmax, rate / target) if rate > target * 1.03 else 1.0
        if k > 1.0:
            subprocess.run(["rubberband", "-q", "-t", f"{k:.4f}", "-F", "--fine", "--formant", str(src), str(dst)], check=True, capture_output=True)
        else:
            dst.write_bytes(src.read_bytes())
        z, sr = rd(dst); m = np.abs(z) > 0.01; z = z * (0.11 / np.sqrt(np.mean(z[m] ** 2))); wr(dst, z, sr); src.unlink()
        out.append({"i": i, "dur": round(len(z) / sr, 2), "k": round(k, 3)})
        print(f"{i:>4} {rate:>8.2f} {k:>8.3f} {len(z) / sr:>6.2f}")
    (film / f"vo-{pre}.json").write_text(json.dumps(out, indent=1))
    print("Transcribe every line and check the LAST word is complete before moving on.")


if __name__ == "__main__":
    main()
