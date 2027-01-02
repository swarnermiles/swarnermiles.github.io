"""Batch-convert local JPEG originals to lossless WebP without overwriting files."""
from argparse import ArgumentParser
from io import BytesIO
from pathlib import Path

from PIL import Image, ImageCms, ImageOps


def convert(source, target):
    with Image.open(source, formats=["JPEG"]) as image:
        pixels = ImageOps.exif_transpose(image)
        profile = pixels.info.get("icc_profile")
        if profile:
            pixels = ImageCms.profileToProfile(
                pixels, ImageCms.ImageCmsProfile(BytesIO(profile)),
                ImageCms.createProfile("sRGB"), outputMode="RGB"
            )
        else:
            pixels = pixels.convert("RGB")
        pixels.info.clear()
        output = BytesIO()
        pixels.save(output, "WEBP", lossless=True, method=4)
        with Image.open(output) as check:
            if check.size != pixels.size or check.tobytes() != pixels.tobytes():
                raise ValueError(f"Pixel verification failed for {source}")
            if {"icc_profile", "exif", "xmp"}.intersection(check.info):
                raise ValueError(f"Unexpected metadata in {target}")
        target.parent.mkdir(parents=True, exist_ok=True)
        with target.open("xb") as file:
            file.write(output.getbuffer())
        print(f"Verified {target} ({pixels.width} x {pixels.height})")


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path, help="Directory containing JPEGs")
    parser.add_argument("destination", type=Path, help="Output directory")
    args = parser.parse_args()
    jobs = {}
    for path in sorted(args.source.rglob("*")):
        if path.suffix.lower() not in {".jpg", ".jpeg", ".jfif", ".jpe"} or not path.is_file():
            continue
        target = args.destination / path.relative_to(args.source).with_suffix(".webp")
        if target.exists() or target in jobs:
            parser.error(f"Output conflict at {target}. Choose a fresh directory.")
        jobs[target] = path
    if not jobs:
        parser.error("No JPEG files found.")
    for target, source in jobs.items():
        convert(source, target)


if __name__ == "__main__":
    main()
