"""Generate review-only responsive sizes in ignored reports. Requires Pillow."""
from argparse import ArgumentParser
from pathlib import Path
from PIL import Image, ImageOps, features

parser = ArgumentParser(description=__doc__)
parser.add_argument("files", type=Path, nargs="+")
args = parser.parse_args()
for filename in args.files:
    path = filename.resolve().relative_to(Path.cwd())
    if path.parts[0] not in {"assets", "photos"}:
        parser.error("Only published assets and photos are accepted")
    with Image.open(filename) as source:
        if source.info.get("icc_profile") or getattr(source, "is_animated", False):
            print("Review color or animation before conversion:", filename)
            continue
        image = ImageOps.exif_transpose(source)
        image.info.clear()
        for width in (480, 960, 1440):
            if width >= image.width:
                continue
            resized = image.resize((width, round(image.height * width / image.width)), Image.Resampling.LANCZOS)
            for codec, quality in [("webp", 86), ("avif", 75)]:
                if codec == "avif" and not features.check("avif"):
                    continue
                target = Path("reports/previews") / path.parent / f"{path.name}-{width}.{codec}"
                target.parent.mkdir(parents=True, exist_ok=True)
                resized.save(target, quality=quality)
                with Image.open(target) as check:
                    check.load()
                    assert check.size == resized.size and not check.getexif()
                print(target, target.stat().st_size)
