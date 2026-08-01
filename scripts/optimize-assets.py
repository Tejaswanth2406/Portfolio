from __future__ import annotations

from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
ASSET_DIR = ROOT / "assets"
THRESHOLD_BYTES = 300 * 1024


def optimize_image(path: Path) -> int:
    original_size = path.stat().st_size
    if original_size < THRESHOLD_BYTES:
        return 0

    img = Image.open(path)
    img.load()

    target = path
    if path.suffix.lower() in {".jpg", ".jpeg"}:
        rgb = img.convert("RGB")
        rgb.save(target, format="JPEG", quality=72, optimize=True, progressive=True)
    elif path.suffix.lower() == ".png":
        if img.mode in {"RGBA", "LA", "P", "RGBa", "La"}:
            rgba = img.convert("RGBA")
            rgba.save(target, format="PNG", optimize=True, compress_level=9)
        else:
            rgb = img.convert("RGB")
            rgb.save(target, format="PNG", optimize=True, compress_level=9)
    else:
        return 0

    new_size = path.stat().st_size
    return original_size - new_size


if __name__ == "__main__":
    total_saved = 0
    optimized_files = []

    for path in sorted(ASSET_DIR.iterdir()):
        if not path.is_file():
            continue
        if path.suffix.lower() not in {".png", ".jpg", ".jpeg"}:
            continue

        saved = optimize_image(path)
        if saved > 0:
            optimized_files.append((path.name, saved))
            total_saved += saved

    print(f"Optimized {len(optimized_files)} images")
    print(f"Saved {total_saved / 1024:.1f} KB")
    for name, saved in optimized_files[:20]:
        print(f"- {name}: {saved / 1024:.1f} KB saved")
