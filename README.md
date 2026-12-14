# Cloud Dancer

A calm, high-performance developer portfolio landing page inspired by Pantone 11-4201 Cloud Dancer.

![Cloud Dancer preview](public/og.png)

## Live Demo
- https://cloud-dancer.dcesares.dev

## Highlights
- Single-page layout with bento-style sections and ambient motion
- Content-driven architecture (`content/*` is the single source of truth)
- Daylight and twilight themes with layered clouds and reduced-motion support
- Playwright coverage for navigation, accessibility, metadata and browsing without JavaScript
- Static Markdown and crawler index generated from the same content as the page

## Tech Stack
- Next.js App Router + React + TypeScript
- Tailwind CSS + shadcn/ui components
- Framer Motion for ambient drift

## System Requirements
- Node.js 24+ (see `.nvmrc`)
- pnpm 11.25+

## Getting Started
```bash
pnpm install
pnpm dev
```

## Customize in 5 Minutes
1. Edit `content/site.ts` with your name, links, and CTA targets.
2. Update projects in `content/projects.ts`.
3. Replace roles in `content/experience.ts` (4 entries recommended).
4. Optional: tweak `content/testimonials.ts` and `content/principles.ts`.
5. Swap images in `public/avatars/` and `public/og.png`.

See `content/README.md` for a quick reference.

## Publishing your own portfolio

Set `NEXT_PUBLIC_SITE_URL` in your deployment environment before building. Use the full origin, such as `https://portfolio.your-domain.com`. The template defaults to the Cloud Dancer demo. Hosting under a subdirectory is outside this template's routing setup.

The build uses this origin for canonical links, social cards, JSON-LD, robots.txt and the sitemap. It also generates [/index.md](https://cloud-dancer.dcesares.dev/index.md) and [/llms.txt](https://cloud-dancer.dcesares.dev/llms.txt). Edit the modules in `content/` and rebuild to refresh them.

Avery Lin, the contact details, testimonials and project metrics are sample content. Replace them before launch. Add real project links where available. The template omits missing links and hides empty sections automatically.

## Design and accessibility

The 2026 edition pairs Fraunces with Plus Jakarta Sans. Change the palette and cloud layers in `app/globals.css`. The header tracks the section in view. Reduced motion turns off drift and smooth scrolling. Without JavaScript the full timeline and mobile navigation remain available.

## Scripts
```bash
pnpm dev
pnpm build
pnpm start
pnpm typecheck
pnpm lint
pnpm format
pnpm test
```
First-time Playwright setup (required before `pnpm test`):
```bash
pnpm exec playwright install chromium --only-shell
```

## Deployment
Recommended: Vercel.
```bash
pnpm build
pnpm start
```

## Template Creator
- Isaac D'Césares — https://dcesares.dev
- GitHub: https://github.com/idcesares
- Project site: https://cloud-dancer.dcesares.dev
- Repository: https://github.com/idcesares/Cloud-Dancer

## Contact options
The contact CTA is static by default. Wire it to a form provider or server action if you want submissions.
