"""犯人はだぁれ? 用の BGM / SE を ElevenLabs で生成

桜井イズム:
- アタック鋭く残響短く（即応性）
- デフォルメOK、リアルより手応え
- 各SEにキャラクター（差別化）
- シンプルな1ボイス、音が濁らない
"""
import os
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor, as_completed
from dotenv import load_dotenv
from elevenlabs.client import ElevenLabs

load_dotenv()
client = ElevenLabs(api_key=os.getenv("ELEVENLABS_API_KEY"))
OUT = Path(__file__).parent / "audio"
OUT.mkdir(exist_ok=True)

# (filename, prompt, duration, loop, prompt_influence)
JOBS = [
    # ── BGM（ループ・既存維持、ここでは再生成しない）────
    # BGM は skip する（既に存在）

    # ── SE：ぷに可愛い・シンプル・アタック鋭い ───────
    ("se_click.mp3",
     "Single cute puni pop, soft round bubble bloop, sharp instant attack then silence, clean simple sine-like tone, very short cartoon UI button tap at the very start, 100ms sound followed by silence, no reverb, no echo, one shot",
     0.5, False, 0.75),

    ("se_page.mp3",
     "Short cute swoosh with tiny high bell ting at end, soft quick whoosh at the very start, simple and clean cartoon page transition, 300ms sound followed by silence, no reverb",
     0.5, False, 0.75),

    ("se_card.mp3",
     "Soft squishy puni pop with gentle upward pitch bend at the very start, cute bubble select bloop, simple clean round tone, 200ms sound then silence, one shot, no reverb",
     0.5, False, 0.75),

    ("se_testimony.mp3",
     "Cute speech bubble pop, round puni boop with tiny squeak at the very start, short cartoon voice bubble appear, simple and clean, 250ms sound then silence, no reverb",
     0.5, False, 0.75),

    ("se_accuse.mp3",
     "Short cute suspense sting, soft timpani buildup under cartoon heartbeat, ends with a clean dramatic pop, mystery reveal tension, clear and punchy, 2 seconds",
     2.0, False, 0.65),

    ("se_correct.mp3",
     "Cute bright ascending glockenspiel arpeggio, three clean bell notes in major chord, happy simple success jingle, short cheerful ding ding ding, 1.5 seconds, clean no reverb",
     1.5, False, 0.7),

    ("se_wrong.mp3",
     "Cute soft descending puni boop, two note gentle minor fall, short cartoon aww failure sound, simple and round, 900 milliseconds, no reverb",
     1.0, False, 0.75),
]


def generate(job, force=False):
    name, text, dur, loop, pi = job
    path = OUT / name
    if not force and path.exists() and path.stat().st_size > 1000:
        return f"SKIP {name} (exists)"
    try:
        kwargs = dict(text=text, duration_seconds=dur, prompt_influence=pi)
        if loop:
            kwargs["loop"] = True
        stream = client.text_to_sound_effects.convert(**kwargs)
        data = b"".join(stream)
        path.write_bytes(data)
        return f"OK   {name} ({len(data)//1024}KB, {dur}s)"
    except Exception as e:
        return f"FAIL {name}: {e}"


def main():
    # SE のみ強制再生成
    with ThreadPoolExecutor(max_workers=4) as ex:
        futures = {ex.submit(generate, j, True): j[0] for j in JOBS}
        for f in as_completed(futures):
            print(f.result(), flush=True)


if __name__ == "__main__":
    main()
