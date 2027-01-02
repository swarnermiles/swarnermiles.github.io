# Architecture and design

Jekyll renders _projects/*.md through _layouts/project.html and default.html. The gallery at projects/index.html sorts by published_at newest first, then gallery_order for ties. Preserve case in permalinks. See CONTRIBUTING.md for media conventions. No site JavaScript is required.

The dark palette lives in assets/site.css. The shell is 72rem wide, with system fonts, #141619 background and #c8e69b accent. Keep the focus treatment, reduced-motion behavior and gallery order intact.

## Checks and recovery

Use Node 24 with npm ci --ignore-scripts. Run npm test and npm run format:check. Review reports/inventory.json for SHA-256 matches and possible orphan files. Reference detection is heuristic. Check dynamic, Markdown and external uses manually before considering removal.

With Pillow and ffprobe installed, run python scripts/review-media.py after npm test for dimensions, video codecs, tag names and perceptual candidates. A 64-bit difference hash within four bits suggests visual similarity only. Files over 1 MiB are review candidates. Do not auto-delete or replace them.

Install browsers with npx playwright install. Build the current Jekyll tree and an isolated main checkout with bundle exec jekyll build. Point REFERENCE at the baseline _site directory. Run npm run browser. Without REFERENCE this is a smoke run only. Set ENGINE to firefox or webkit for another engine and SMOKE to 1 for two sizes. DEBUG_VIEWS=1 saves local viewport captures. External embeds are blocked. Review axe findings, Lighthouse reports and intentional differences manually. The live workflow checks HTTP availability only.

For recovery record the starting SHA and create a separate topic branch. Revert the relevant commit with git revert, rerun checks and review the diff. Never force push main. Back up original media separately before replacement. Git cannot recover ignored originals. Check live routes after an approved release.


## Review-only exports

Run python scripts/preview-images.py followed by published photo paths. Pillow generates smaller WebP and, when supported, AVIF samples under ignored reports/previews. These lossy trials are for review only. Preserve the originals. Check fine details and color before proposing any change to delivery.

Lighthouse measures the local homepage in the runner. Compare network bytes and scores over multiple runs. Chrome screenshots cover the first viewport, with lazy images forced to load for repeatability. Firefox and WebKit run two-width interaction smoke checks. An accessibility report is not a manual accessibility review.
