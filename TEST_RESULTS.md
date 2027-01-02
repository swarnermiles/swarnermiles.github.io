# Maintenance verification

On Windows, npm test inspected 15 routes and 108 media files. Four repeated hashes and ten unresolved references merit manual review. Pillow found 24 similar pairs including exact duplicates and 15 files above 1 MiB. No media was removed. Local WebP and AVIF previews were decoded after generation.

GitHub Pages built the baseline and candidate. Run 53249695316 identified a gallery change that landed independently in main. Integrated 89a28db and added a byte comparison of both generated directories on the maintenance branch. Use the latest GitHub Actions reports for the matching revision. Screenshots cover viewports, not physical hardware or third-party content.
