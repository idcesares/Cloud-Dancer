# Cloud Dancer

## 1.0.0 — Release candidate

- Added layered daylight and twilight backgrounds, active navigation, featured project artwork and optional preview images.
- Kept the introduction, mobile navigation and full work history available without JavaScript. Improved keyboard navigation and reduced motion.
- Generated Markdown and crawler links from the content modules. Empty collections now disappear from the page and section links.
- Unified deployment metadata under `NEXT_PUBLIC_SITE_URL`. Replaced dated availability and removed sample project links to unrelated homepages.
- Updated Next.js, React, Tailwind, Node and pnpm. Added production browser checks, full-page accessibility scans in both themes and screenshot artifacts.

### Upgrading a fork

Use Node 24 and pnpm 11.25. Set the production origin before building. Move any edits from `public/index.md` and `public/llms.txt` into the content modules or route handlers, then remove the old public files to avoid route conflicts.
