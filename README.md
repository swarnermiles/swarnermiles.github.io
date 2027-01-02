# Miles Swarner’s portfolio

This static Jekyll site uses the GitHub Pages gem. Install Ruby 3.3 and Bundler. On Windows, use RubyInstaller with Devkit.

```sh
bundle install
bundle exec jekyll serve
```

Open `http://localhost:4000/`. Run `bundle exec jekyll build` to generate `_site/`.

## Add a project

For a complete walkthrough, follow [CONTRIBUTING.md](CONTRIBUTING.md) to turn a description, photos, video or CAD into a portfolio entry.

1. Put the photos in `photos/projects/<slug>/`.
2. Create `_projects/<slug>.md` with the front matter below, then write the description in Markdown.
3. Set `published_at` to the project's first portfolio publication time as a quoted UTC timestamp. The gallery shows the newest entries first. Use `gallery_order` to order entries with the same timestamp, with lower numbers first. Keep the permalink stable after publishing, including its letter case.

```yaml
---
title: "Project title"
slug: "my-project"
permalink: /projects/my-project/
published_at: "2027-01-02T04:13:57Z"
gallery_order: 1
summary: "One-sentence description."
thumbnail: "/photos/projects/my-project/thumbnail.webp"
image: "/photos/projects/my-project/hero.webp"
images:
  - "/photos/projects/my-project/hero.webp"
  - "/photos/projects/my-project/detail.webp"
tags:
  - CAD
hours: 10
---
```

The gallery uses `thumbnail`. The detail page uses `image` for the lead photo and shows `images` in order. Add `slides` or `sketchfab` for a presentation or model embed.

## Link a CAD release

Publish the CAD files as assets on a GitHub Release in their project repository. Add `release_url` to the project’s front matter using the tagged release page URL, for example `https://github.com/OWNER/REPO/releases/tag/v1.0.0`. The project page displays a **CAD release** link when this field is set.


See [maintenance checks and recovery](docs/maintenance.md).
