# Add a project to Miles Swarner’s portfolio

Give the agent a short description and whatever photos, videos or CAD you have. A request can be as simple as this.

> Follow CONTRIBUTING.md and add this project to my portfolio. I designed and printed a fixture to hold tubing while drilling. The first version slipped, so I added a second clamp. The video shows the revised fixture in use. Publish the page and send me the link.

The agent handles the title, writing, media selection, file names, gallery placement and checks. Ask only about gaps that affect accuracy or permission to publish. Omit optional details such as hours when unknown.

## Write in Miles’s voice

Read [TTT6](_projects/ttt6.md) for a prototype in progress and [ARCH Club](_projects/arch-club.md) for a team build. Match the closest project in length and detail.

- Give the card a short, specific title. Use one sentence for the summary. Start the body with what I made, why it was needed and what I personally did. Credit collaborators for their work.
- Describe a concrete design choice, the constraint behind it and what happened during fabrication or testing. Use plain first-person language. A small project may need only a paragraph. For longer ones, use descriptive headings such as `## Clamp redesign`.
- Keep measurements and units tied to evidence. Distinguish CAD, simulation, prototypes and physical tests. Say what remains unfinished. Leave out unsupported performance claims and internal notes about missing files.

## Choose the media

Keep originals untouched. Save only public, web-ready copies in `photos/projects/<slug>/`. Check for sensitive details and remove location metadata. Keep private drawings, raw footage and source assemblies out of this public repo.

- **Photos** — Pick a thumbnail that reads clearly at card size and a lead image that explains the build. They can be the same. Use descriptive filenames, WebP for photos and PNG for fine linework. Order additional views to show the process and details.
- **Video** — Select a sharp frame that shows the mechanism in action. If an approved public clip exists, link it in the relevant paragraph with text such as “Watch the clamp test”. The layout has no video field. Get permission before uploading footage elsewhere.
- **CAD** — Export a clear isometric view and any useful detail views from the supplied model. Identify renders as such. If the file cannot be opened, use available photos and report the limitation. For downloadable CAD, follow the [release instructions](README.md#link-a-cad-release) only when distribution is authorized.

## Add the page

1. Check `_projects/` for an existing entry. Preserve its URL and publication timestamp when updating. For a new entry, use a short lowercase hyphenated slug and set `published_at` to its first portfolio publication time as a quoted UTC timestamp. Set `gallery_order` to 1 unless multiple entries share the timestamp and need a specific order.
2. Copy the [README front matter](README.md#add-a-project) into `_projects/<slug>.md`. Replace all sample values. Match the slug, permalink and case-sensitive media paths. Use a few relevant tags from similar projects. Remove unused fields.
3. Put the card image in `thumbnail`, the lead in `image` and additional photos in `images`. Use `cam_images` only for Fusion CAM views. Existing public embeds use `sketchfab` or `slides`. Check [the layout](_layouts/project.html) for supported fields.
4. Write Markdown below the closing `---`. The layout supplies the title and summary. [The gallery](projects/index.html) picks up the page automatically. Keep the existing layout and CSS.

## Check and deliver

Run `bundle exec jekyll build` and preview with `bundle exec jekyll serve` using the [README setup](README.md). Check the card crop, order, project link, photos, embeds and back link on narrow and wide screens. Verify file paths against Git with exact case.

Review the diff and include only intended files. If asked to publish, push to the site’s default branch, check the Pages deployment and open both the live gallery and project URL. Otherwise return the draft for review. Report what changed, link the result and identify any checks that could not run.
