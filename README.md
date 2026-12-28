# srmt99.github.io — now at srmt.dev

Personal web page of Soroush Mortazavi. A small [Jekyll](https://jekyllrb.com/)
site (layouts + includes, no hand-duplicated page boilerplate) served by
GitHub Pages and reachable at both `srmt99.github.io` and `srmt.dev`.

## How it's organized

- `_layouts/default.html` — the page shell (head, header/footer includes)
- `_layouts/post.html` / `_layouts/project.html` — article wrappers
- `_includes/header.html`, `footer.html`, `social-links.html` — shared blocks
- `_posts/` — thoughts posts (Markdown); `blog/index.html` (route stays `/blog/`) lists them automatically
- `projects/*.md` — project detail pages using the `project` layout
- `styles.css`, `script.js`, `data/` — static assets, shared by every page

Header, nav, and footer live in exactly one place each. Change them there
and every page updates.

## Adding a post to Thoughts

Create `_posts/<YYYY-MM-DD>-<slug>.md`:

```md
---
layout: post
title: My post title
description: One sentence used on the Thoughts index and in search results.
permalink: /blog/<slug>/
---

Write in **Markdown** like this.
Images: put files in `data/` and reference them as
`{{ '/data/your-image.jpg' | relative_url }}`.
```

The Thoughts index (`/blog/`) is generated from `site.posts`, newest first —
no manual list editing. Commit and push; GitHub Pages rebuilds automatically.

## Custom domain (Cloudflare + GitHub Pages)

The site stays on GitHub Pages; `srmt.dev` just points at it.

1. **GitHub:** repo Settings → Pages → Custom domain: enter `srmt.dev` and save.
   (The `CNAME` file in this repo already contains `srmt.dev`.)
2. **Cloudflare:** DNS → Records → Import and Export → Import DNS records,
   and upload the BIND zone file (`srmt.dev.zone.txt`). It contains:

   | Type  | Name  | Content                   | Proxy |
   |-------|-------|---------------------------|-------|
   | A     | `@`   | `185.199.108.153`         | DNS only (grey cloud) |
   | A     | `@`   | `185.199.109.153`         | DNS only (grey cloud) |
   | A     | `@`   | `185.199.110.153`         | DNS only (grey cloud) |
   | A     | `@`   | `185.199.111.153`         | DNS only (grey cloud) |
   | CNAME | `www` | `srmt99.github.io`        | DNS only (grey cloud) |

   Leave **"Proxy imported DNS records" off** — the file also tags every
   record `cf-proxied:false`. GitHub Pages provides its own TLS certificate.
3. **GitHub:** once DNS resolves, check **Enforce HTTPS** in Settings → Pages.
   GitHub redirects `www.srmt.dev` to `srmt.dev` automatically.

## Local preview

```sh
# Jekyll 4 needs a modern Ruby (the macOS system Ruby 2.6 is too old).
# On this machine Ruby 4 is available via Homebrew:
export PATH="/opt/homebrew/opt/ruby/bin:$PATH"
bundle install
bundle exec jekyll serve   # http://127.0.0.1:4000
```

Local Jekyll may be version 4 while GitHub Pages uses its pinned 3.x —
templates here deliberately stick to features common to both.
