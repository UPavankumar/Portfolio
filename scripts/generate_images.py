"""
Generate the portfolio's artwork with Pollinations (free, no API key).

Run from the repo root:
    python scripts/generate_images.py            # generate any image that is missing
    python scripts/generate_images.py --force    # regenerate everything
    python scripts/generate_images.py hero work  # regenerate only these

Images are saved to public/images/<name>.jpg and the site picks them up
automatically. Anything missing falls back to a CSS gradient.
"""
import sys
import time
import urllib.parse
import urllib.request
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "public" / "images"

STYLE = (
    "abstract 3D render, vibrant saturated colours, glossy liquid glass and silk ribbons, "
    "dark deep navy background, cinematic lighting, soft depth of field, no text, no letters, no logo"
)

IMAGES = {
    # page headers (wide)
    "hero": ("flowing iridescent ribbons of electric blue, violet, hot pink and amber light", 1920, 1080),
    "about": ("calm emerald green and ocean blue liquid glass waves with warm amber glow", 1920, 1080),
    "work": ("bold orange, magenta and violet glass shapes in motion, energetic", 1920, 1080),
    "contact": ("soft violet and pink glowing glass orbs connected by light threads", 1920, 1080),
    "lost": ("a small glowing compass floating in colourful nebula of amber, pink and teal", 1920, 1080),
    # project covers
    "aria": ("glowing sound waves and a luminous blue voice orb, audio waveform made of light", 1280, 720),
    "sales-agent": ("floating glass envelopes and violet light trails, an intelligent inbox", 1280, 720),
    "einvoice": ("stacks of translucent glass documents turning into glowing green data streams", 1280, 720),
    "content": ("rising orange light bars like a growth chart made of glass, upward momentum", 1280, 720),
}


def generate(name: str, subject: str, width: int, height: int) -> bool:
    prompt = f"{subject}, {STYLE}"
    url = (
        "https://image.pollinations.ai/prompt/"
        + urllib.parse.quote(prompt)
        + f"?width={width}&height={height}&nologo=true&model=flux&seed={int(time.time())}"
    )
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    target = OUT / f"{name}.jpg"
    print(f"  {name:12s} generating...", end="", flush=True)
    try:
        with urllib.request.urlopen(req, timeout=120) as res:
            data = res.read()
        if len(data) < 10_000:
            raise ValueError(f"response too small ({len(data)} bytes)")
        target.write_bytes(data)
        print(f" saved ({len(data) // 1024} KB)")
        return True
    except Exception as e:  # network errors, timeouts, rate limits
        print(f" failed: {e}")
        return False


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    force = "--force" in sys.argv
    names = args or list(IMAGES)
    failed = []
    for name in names:
        if name not in IMAGES:
            print(f"  unknown image '{name}', choose from: {', '.join(IMAGES)}")
            continue
        if (OUT / f"{name}.jpg").exists() and not force and not args:
            print(f"  {name:12s} exists, skipping (use --force to redo)")
            continue
        if not generate(name, *IMAGES[name]):
            failed.append(name)
        time.sleep(2)  # be polite to the free endpoint
    if failed:
        print(f"\nSome images failed: {' '.join(failed)}. Run again with: python scripts/generate_images.py {' '.join(failed)}")
    else:
        print("\nDone. Refresh the site to see them.")


if __name__ == "__main__":
    main()
