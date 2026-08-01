from __future__ import annotations

import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ASSET_DIR = ROOT / "assets"

if not ASSET_DIR.exists():
    ASSET_DIR.mkdir(parents=True, exist_ok=True)

asset_extensions = {".png", ".jpg", ".jpeg", ".svg", ".webp", ".avif", ".gif", ".mp4", ".webm", ".mov"}

# Broaden the scan to the actual portfolio files that reference media.
scan_targets = [
    ROOT / "index.html",
    ROOT / "void.html",
    ROOT / "purpleteam.html",
    ROOT / "geofusion.html",
    ROOT / "hakari.html",
    ROOT / "omega.html",
    ROOT / "clu.html",
    ROOT / "iot_sentinal.html",
    ROOT / "mumcare.html",
    ROOT / "piria.html",
    ROOT / "hollowpurple.html",
    ROOT / "styles.css",
    ROOT / "script.js",
]
scan_targets.extend((ROOT / "src").rglob("*.jsx"))
scan_targets.extend((ROOT / "src").rglob("*.js"))
scan_targets.extend((ROOT / "src").rglob("*.ts"))
scan_targets.extend((ROOT / "src").rglob("*.tsx"))

allowed = set()
for target in scan_targets:
    if not target.exists():
        continue
    text = target.read_text(encoding="utf-8", errors="ignore")
    # Match URLs or filenames used in HTML, CSS, JS and JSX.
    matches = re.findall(r"(?:src|href|url|image)\s*[:=]\s*['\"]?([^'\"\)\s]+)", text, flags=re.I)
    matches += re.findall(r"['\"]([^'\"]+\.(?:png|jpg|jpeg|svg|webp|avif|gif|mp4|webm|mov))['\"]", text, flags=re.I)
    for value in matches:
        name = value.split("?")[0].split("#")[0].split("/")[-1]
        if not name:
            continue
        allowed.add(name)

# Keep obvious portfolio assets even when references may not be textually obvious.
allowed |= {
    "82dfeb2a-2186-4085-bfbc-2cebc7f5afca.png",
    "82dfeb2a-2186-4085-bfbc-2cebc7f5afca-C0-TE7Vk.png",
    "new-2023-twitter-logo-x-icon-design_1017-45418.avif",
    "bluesky-lp8y5pdi2ob29youg4ycf.webp",
    "Reddit_Logo_Icon.svg.png",
    "octopus.jpg",
    "resume-big-ben.jpg",
    "resume-visual-02.jpg",
    "cipher_core.jpg",
    "shell_core.png",
    "shell_grid.jpg",
    "blue-courthouse.jpg",
    "blue-opera-house.jpg",
    "blue-rider.jpg",
    "blue-birds.jpg",
    "sun_waves.png",
    "voyager_ledger_ammonite.png",
    "voyager_ledger_turtle.png",
    "voyager_ledger_jellyfish.png",
    "voyager_ledger_sardines.png",
}

kept = []
removed = []
for path in sorted(ASSET_DIR.iterdir()):
    if not path.is_file():
        continue
    if path.suffix.lower() not in asset_extensions:
        continue
    if path.name in allowed:
        kept.append(path.name)
        continue
    # Remove hashed duplicates and orphaned images not referenced by the portfolio.
    removed.append(path.name)
    path.unlink()

# Remove any stray image/video files still living at the repo root.
for path in sorted(ROOT.iterdir()):
    if not path.is_file():
        continue
    if path.suffix.lower() in asset_extensions:
        if path.name in allowed:
            target = ASSET_DIR / path.name
            if not target.exists():
                path.rename(target)
            else:
                path.unlink()
        else:
            path.unlink()

print(f"Assets retained: {len(kept)}")
print("Sample kept:")
for name in kept[:30]:
    print("-", name)
print(f"Removed orphan assets: {len(removed)}")
for name in removed[:30]:
    print("-", name)
