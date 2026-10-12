"""Speech-first mix: multiband sidechain on music+SFX while the voice speaks, voice presence lift, -14 LUFS.

    python tools/mix_speech.py <film-dir> [--late-from 115] [--late-gain 0.55] [--early-gain 0.8] [--tail 16]

Inputs (written by tools/sound.py): <film-dir>/audio/{vo,music,sfx}.wav. Output: audio/mix.wav.
While the voice speaks the bed is cut by band: 250 Hz-5 kHz -18 dB, >5 kHz -10 dB, <250 Hz -4 dB.
The bed is lowered after --late-from seconds (brighter music sections) and x0.6 under the last --tail seconds.
Prints the 1-4 kHz voice-to-bed ratio per 15 s window. QA GATE: every window >= 25 dB.
Broadband ratios lie: +12 dB broadband still buried the voice after 2:00 on the New Preview film.
"""
import json, subprocess, sys
from pathlib import Path
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfiltfilt


def main():
    film = Path(sys.argv[1]); a = film / "audio"
    opt = lambda k, d: float(sys.argv[sys.argv.index(k) + 1]) if k in sys.argv else d
    late_from, late_gain, early_gain, tail = opt("--late-from", 115), opt("--late-gain", 0.55), opt("--early-gain", 0.8), opt("--tail", 16)

    def ld(p):
        r, x = wavfile.read(p); x = x.astype(float) / 32768
        return r, (x if x.ndim > 1 else np.column_stack([x, x]))
    r, v = ld(a / "vo.wav"); _, m = ld(a / "music.wav"); _, s = ld(a / "sfx.wav")
    n = min(len(v), len(m), len(s)); v, bed = v[:n], m[:n] + s[:n]

    def band(x, lo=None, hi=None):
        if lo and hi: sos = butter(4, [lo, hi], "bandpass", fs=r, output="sos")
        elif lo: sos = butter(4, lo, "highpass", fs=r, output="sos")
        else: sos = butter(4, hi, "lowpass", fs=r, output="sos")
        return sosfiltfilt(sos, x, axis=0)
    low, mid, high = band(bed, hi=250), band(bed, 250, 5000), band(bed, lo=5000)
    e = np.abs(v.mean(1)); w = int(r * .02); env = np.convolve(e, np.ones(w) / w, "same")
    on = (env > 0.004).astype(float); on = np.maximum(on, np.roll(on, -int(r * .08)))   # 80 ms look-ahead
    k = np.exp(-1 / (r * .35)); g = np.zeros_like(on); acc = 0.0
    for i in range(len(on)):                                                           # 350 ms release
        acc = on[i] if on[i] > acc else acc * k; g[i] = acc
    bed2 = low * (10 ** (-4 * g / 20))[:, None] + mid * (10 ** (-18 * g / 20))[:, None] + high * (10 ** (-10 * g / 20))[:, None]
    tt = np.arange(n) / r
    bg = np.where(tt < late_from, early_gain, late_gain) * np.where(tt > n / r - tail, 0.6, 1.0)
    bg = np.convolve(bg, np.ones(int(r * 1.5)) / int(r * 1.5), "same"); bed2 = bed2 * bg[:, None]
    v2 = v + band(v, 2000, 5000) * 0.41                                                 # +3 dB presence
    mix = v2 + bed2; f = int(.25 * r); mix[-f:] *= np.linspace(1, 0, f)[:, None]
    wavfile.write(a / "premix.wav", r, (np.clip(mix * .7, -1, 1) * 32767).astype(np.int16))
    o = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(a / "premix.wav"), "-af", "loudnorm=I=-14:TP=-1.5:LRA=9:print_format=json",
                        "-f", "null", "-"], capture_output=True, text=True).stderr
    j = json.loads(o[o.rindex("{"): o.rindex("}") + 1])
    subprocess.run(["ffmpeg", "-y", "-hide_banner", "-loglevel", "error", "-i", str(a / "premix.wav"), "-af",
                    f"loudnorm=I=-14:TP=-1.5:LRA=9:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:"
                    f"measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true", "-ar", str(r), str(a / "mix.wav")], check=True)
    vb, bb, vv, w = band(v2, 1000, 4000).mean(1), band(bed2, 1000, 4000).mean(1), v.mean(1), int(r * .05)
    print("1-4 kHz voice-to-bed ratio per 15 s (gate >= 25 dB):")
    for t0 in range(0, int(n / r), 15):
        lo, hi = int(t0 * r), int((t0 + 15) * r)
        fr = [(np.sqrt((vv[i:i + w] ** 2).mean()), np.sqrt((vb[i:i + w] ** 2).mean()), np.sqrt((bb[i:i + w] ** 2).mean()))
              for i in range(lo, min(hi, n) - w, w)]
        act = [x for x in fr if x[0] > 0.01]
        if act:
            db = 20 * np.log10(np.mean([x[1] for x in act]) / np.mean([x[2] for x in act]))
            print(f"  {t0:>4}s  {db:5.1f} dB  {'ok' if db >= 25 else 'FAIL'}")
    print(f"wrote {a / 'mix.wav'}")


if __name__ == "__main__":
    main()
