# Sunflower Theme

![Screenshot of the home page](https://raw.githubusercontent.com/Ruberhauptmann/sunflower/main/images/screenshot.png)

**Sunflower** is a clean and vibrant Hugo theme built with **TailwindCSS**. It is optimized for showcasing CVs and projects, with a full-screen landing page, shared project cards, SEO metadata, accessible navigation, and print-friendly CV styles.

## Key Features

- **CV page**: Render structured YAML data with language fallback and normalized external URLs.
- **Project pages**: Reusable cards with optional images, summaries, references, live demos, and source-code links.
- **Notes**: A dated notes index, detail pages, optional PDF downloads, and a recent-notes homepage section.
- **Full-screen hero**: Customizable content and social links.
- **SEO and accessibility**: Description fallbacks, canonical URLs, Open Graph/Twitter cards, JSON-LD, a skip link, active navigation states, and reduced-motion support.
- **Print styles**: A dedicated stylesheet for clean CV and page printing.

## Requirements

- Hugo Extended **0.120.0 or newer**. The CV data loader supports both the older `Site.Data` API and the newer `hugo.Data` API.
- Node.js and npm for TailwindCSS and PostCSS.

## Getting Started

Clone the repository into your site's themes directory:

```bash
git clone https://github.com/Ruberhauptmann/sunflower themes/sunflower
```

Set the theme in `config.toml`:

```toml
theme = "sunflower"
```

### Node.js and TailwindCSS

Install the theme's dependencies from the theme directory:

```bash
cd themes/sunflower
npm install
```

Hugo Pipes processes `assets/css/styles.css` during `hugo server` and `hugo build`. Make sure the local PostCSS binary is available on `PATH`, for example:

```bash
export PATH="$PWD/node_modules/.bin:$PATH"
```

The package also provides optional standalone CSS scripts:

```bash
# Watch and compile to assets/css/styles.compiled.css
npm run dev

# Compile the production stylesheet
npm run build
```

When `assets/css/styles.compiled.css` exists, Hugo uses it instead of running PostCSS on the source file. The generated file is ignored by git; delete it to return to the Hugo Pipes pipeline.

## Configuration Overview

### Basic Configuration

```toml
theme = "sunflower"
languageCode = "en-us"
baseURL = "https://example.com"
title = "Sunflower Example Site"

[params]
favicon = "sunflower.png"
hero = "hero.jpg"
profile = "profile.png"
mainSections = ["projects", "blog"]
homepageSections = ["posts", "notes"]
posts_title = "Recent projects"
notes_title = "Recent notes"
notes_link_title = "View all notes"
abstract = "A site demonstrating the Sunflower theme's capabilities."
impressum = "impressum"

[menu]
[[menu.main]]
name = "CV"
url = "/cv"
weight = -120
[[menu.main]]
name = "Projects"
url = "/projects"
weight = -110
[[menu.main]]
name = "Notes"
url = "/notes"
weight = -100
[[menu.main]]
name = "About"
url = "/about"
weight = 0
```

`posts_title` controls the homepage project heading and defaults to `Recent posts` when omitted. `notes_title` and `notes_link_title` control the optional recent-notes heading and link. Root-level `about.md` and `impressum.md` files automatically use their redesigned templates; you can also select them explicitly with `type = "page"` and `layout = "about"` or `layout = "impressum"`.

### Project Cards

Project frontmatter supports an optional page resource image and these links:

```toml
+++
title = "Example project"
link = "https://example.com/reference"
live_demo = "https://example.com/demo"
source_code = "https://github.com/example/project"
image = "preview.jpg"
+++
```

- `live_demo` (aliases: `live`, `demo`, `project_url`) is labeled **Live demo**.
- `source_code` (aliases: `source`, `repository`, `repo`, `github`) is labeled **Source code**.
- `link` is retained as a **Reference** link. Use `link_label`, `live_label`, or `source_label` to override link text.
- URLs without a scheme receive `https://`; existing HTTP(S), email, telephone, root-relative, and fragment URLs are preserved.

The same card partial is used by the homepage and list templates.

### Notes

Create notes in `content/notes/`. The theme provides a dated `/notes/` index and detail pages, sorted newest first. Notes use the same metadata cards as projects, including categories, tags, and optional downloads.

```toml
+++
title = "Example note"
date = 2026-09-08
categories = ["Reading Notes"]
tags = ["Research"]
download = "slides.pdf"
+++

A short summary shown on note cards.

<!--more-->

The rest of the note.
```

For `download`, place the file next to the note's `index.md` (for example, `content/notes/example-note/slides.pdf`). The download link uses the page resource when available.

The notes index includes a collapsible overview of categories, tags, and series, with links and counts limited to the notes in that list. Set `taxonomy_overview = false` in `content/notes/_index.md` to disable it. Other list pages can opt in with `taxonomy_overview = true` in their section's `_index.md` frontmatter:

```toml
+++
title = "Projects"
taxonomy_overview = true
+++
```

Add `notes` to `homepageSections` to show the four newest notes on the homepage. The section links to `/notes/` and is omitted when the site has no notes:

```toml
[params]
homepageSections = ["posts", "notes"]
notes_title = "Recent notes"
notes_link_title = "View all notes"
```

### CV Configuration

Enable the sections you want and optionally set a download link:

```toml
[params.cv]
url = "/cv/"
download = "#cvdownload"
general = true
education = true
work_experience = true
technical_skills = true
projects = true
```

CV data lives in `data/general.yaml`, `data/education.yaml`, `data/work_experience.yaml`, `data/technical_skills.yaml`, and `data/projects.yaml`. Each file is keyed by language:

```yaml
en:
  name: Ada Lovelace
  email: ada@example.com
  website: example.com
```

The loader tries the exact site language, its base language (for example `en` for `en-US`), English, and finally the first available language. External CV URLs are normalized instead of blindly receiving another `https://` prefix. The print stylesheet is included automatically on every page.

### Social Links

Add social or contact links to the landing page:

```toml
[params.social.email]
link = "ada@example.com"

[params.social.orcid]
link = "https://orcid.org/0000-0000-0000-0000"

[params.social.github]
link = "https://github.com/example"

[params.social.gitlab]
link = "https://gitlab.com/example"

[params.social.linkedin]
link = "https://www.linkedin.com/in/example"

[params.social.bgg]
link = "https://boardgamegeek.com/user/example"

[params.social.gpg]
link = "/gpg.txt"
```

Supported links are Email, ORCID, GitHub, GitLab, LinkedIn, BoardGameGeek, GPG, and the optional CV download. Email uses a `mailto:` link; the other external links open in a new tab with safe `rel` attributes.

### Taxonomies

```toml
[taxonomies]
category = "categories"
tag = "tags"
series = "series"
```

### Date Handling

Set the date fields used in frontmatter:

```toml
[frontmatter]
date = ['date_finished', ':default']
```

## Archetypes

Create a project with:

```bash
hugo new content/projects/post1/index.md
```

The project archetype includes fields for the reference, live demo, and source-code links.

## Deployment

Sunflower can be deployed on platforms like Netlify or GitHub Pages. Use Hugo Extended, set the correct `baseURL`, and make the local PostCSS dependencies available when Hugo Pipes is used. A Docker deployment must install a Hugo version compatible with the theme; the CV templates do not require the newer `hugo.Data` API exclusively.
