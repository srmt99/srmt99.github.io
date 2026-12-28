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
- `experience/*.md` — experience detail pages using the `experience` layout
  (opened in a new tab from the home-page timeline)
- `index.html` — the home page (hero, timeline, projects, hobbies)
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
`{{ '/data/your-image.jpg' | relative_url }}`. Everything in `data/` is
published exactly as committed — strip image metadata first (e.g.
`exiftool -all= -overwrite_original data/your-image.jpg`) and never put
private files there.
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

## Deploying changes

GitHub Pages builds the `main` branch of `srmt99/srmt99.github.io`
automatically on every push — there is no Actions workflow or manual
deploy step. Pages serves it at `srmt.dev` via the custom domain above.

1. Make your edit.
2. If `styles.css` or `script.js` changed, bump the `?v=NN` query on
   **both** asset links in `_layouts/default.html` (currently `v36`) —
   otherwise browsers/CDN keep serving the stale cached files.
3. Optional sanity check: `bundle exec jekyll build` (with the Homebrew
   Ruby `PATH` from "Local preview"). `_site/`, `.jekyll-cache/`, and
   `Gemfile.lock` are gitignored; delete them before committing if in doubt.
4. `git add` / `git commit` / `git push origin main`.
5. Wait for the Pages build to finish (usually ~1 minute), then hard-refresh:

   ```sh
   gh api repos/srmt99/srmt99.github.io/pages --jq .status   # until it prints "built"
   ```

This README is excluded in `_config.yml` (`exclude: README.md`), so it
renders on the GitHub repo page but returns 404 on `srmt.dev`.
