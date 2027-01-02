# Portfolio agent guide

Read STATUS.md and PROJECT.md before edits. See [maintenance](docs/maintenance.md) for the code map, tests and recovery and [contributing](CONTRIBUTING.md) for content rules.

Jekyll renders _projects/*.md through _layouts/project.html and default.html. The gallery at projects/index.html sorts by published_at newest first, then gallery_order for ties. Preserve case in permalinks. See CONTRIBUTING.md for media conventions. No site JavaScript is required.

The dark palette lives in assets/site.css. The shell is 72rem wide, with system fonts, #141619 background and #c8e69b accent. Keep the focus treatment, reduced-motion behavior and gallery order intact.

Keep changes scoped to a topic branch. Preserve originals, private recordings, credentials and unpublished feedback outside Git. Preserve dates, technical evidence and individual versus team credit. Do not publish without authorization. Run git diff --check, npm test and relevant browser comparisons. Record exact scope, failed checks and remaining uncertainties. Replace stale status and document consequential decisions.
