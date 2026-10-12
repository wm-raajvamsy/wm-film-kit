"""Generate the WHOLE narration as ONE Gemini TTS take (never per-line: separate calls change the tone).

    python tools/tts_take.py <film-dir> <out.wav> [--model gemini-3.1-flash-tts-preview]

Reads <film-dir>/film.json: voice {name, profile, direction, context} and vo[0].text (the full script with
[PAUSE=1.2s] between sentences). Adds a fixed pace direction. Make 2 takes, compare them (Gemini as a VO
director or by ear) and keep the steadier one. Key: GEMINI_API_KEY (env or .env). Free tier: 10 TTS calls/day.
"""
import json, os, re, struct, sys
from pathlib import Path

PACE = ("One continuous narration. Keep the SAME warm, steady, gently upbeat tone and EXACTLY the same unhurried "
        "pace from the first sentence to the last, about 140 words per minute. Never speed up as the script goes on; "
        "the final third must be as slow, clear and warm as the opening. Pause naturally at commas and take a full "
        "breath at every [PAUSE].")


def load_env():
    env = Path(__file__).resolve().parent.parent / ".env"
    if env.exists():
        for line in env.read_text().splitlines():
            if "=" in line and not line.startswith("#"):
                k, v = line.split("=", 1)
                os.environ.setdefault(k.strip(), v.strip().strip("'\""))


def main():
    film, out = Path(sys.argv[1]), Path(sys.argv[2])
    model = sys.argv[sys.argv.index("--model") + 1] if "--model" in sys.argv else "gemini-3.1-flash-tts-preview"
    load_env()
    from google import genai
    from google.genai import types
    spec = json.loads((film / "film.json").read_text())
    v, text = spec["voice"], spec["vo"][0]["text"]
    prompt = (f"Read the following transcript based on the audio profile and director's note.\n\n# Audio Profile\n{v['profile']}"
              f"\n\n# Director's note\n{v['direction']}\n\n## Sample Context:\n{v['context']}\n\n## Direction for this line:\n{PACE}"
              f"\n\n## Transcript:\n{text}")
    client = genai.Client(api_key=os.environ["GEMINI_API_KEY"])
    cfg = types.GenerateContentConfig(response_modalities=["audio"], speech_config=types.SpeechConfig(
        voice_config=types.VoiceConfig(prebuilt_voice_config=types.PrebuiltVoiceConfig(voice_name=v["name"]))))
    part = client.models.generate_content(model=model, contents=prompt, config=cfg).candidates[0].content.parts[0]
    pcm, rate = part.inline_data.data, int(re.search(r"rate=(\d+)", part.inline_data.mime_type).group(1))
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_bytes(struct.pack("<4sI4s4sIHHIIHH4sI", b"RIFF", 36 + len(pcm), b"WAVE", b"fmt ", 16, 1, 1, rate, rate * 2, 2, 16,
                                b"data", len(pcm)) + pcm)
    print(f"{out}: {len(pcm) / 2 / rate:.1f} s ({model}, voice {v['name']})")


if __name__ == "__main__":
    main()
