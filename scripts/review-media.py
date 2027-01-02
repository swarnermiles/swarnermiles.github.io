"""Report likely near duplicates and oversized files. Never modify the inventory."""
import json
import subprocess
from pathlib import Path
from PIL import Image, ImageOps

reports = Path("reports")
items = json.loads((reports / "inventory.json").read_text(encoding="utf8"))
fingerprints = {}
pairs = []
for item in items:
    path = Path(item["path"])
    item["over1MiB"] = item["bytes"] > 1024**2
    if path.suffix.lower() in {".mp4", ".mov"}:
        output = subprocess.check_output([
            "ffprobe", "-v", "error", "-show_streams", "-show_format", "-of", "json", str(path)
        ])
        data = json.loads(output)
        item["codecs"] = [s["codec_name"] for s in data["streams"]]
        item["tagNames"] = sorted(set(data["format"].get("tags", {})).union(
            *(s.get("tags", {}) for s in data["streams"])
        ))
    elif path.suffix.lower() in {".webp", ".jpg", ".jpeg", ".png"}:
        with Image.open(path) as raw:
            image = ImageOps.exif_transpose(raw)
            item["size"] = image.size
            sample = image.convert("L").resize((9, 8), Image.Resampling.LANCZOS)
            fingerprint = sum(
                int(sample.getpixel((x, y)) > sample.getpixel((x+1, y))) << (8*y+x)
                for y in range(8) for x in range(8)
            )
            for name, value in fingerprints.items():
                distance = (fingerprint ^ value).bit_count()
                if distance <= 4:
                    pairs.append([name, str(path), distance])
            fingerprints[str(path)] = fingerprint

(reports / "media.json").write_text(json.dumps(dict(items=items, candidates=pairs), indent=2))
print(len(pairs), "similar pairs for human review,", sum(i["over1MiB"] for i in items), "over 1 MiB")

