# MiDNAno Site

This repository contains the Astro-based website for the MiDNAno workshop series.

The site is designed to do two jobs at once:

- serve the current MiDNAno meeting as the primary public website
- preserve previous and upcoming meetings in a shared archive

## Purpose

MiDNAno is a recurring workshop series. Instead of rebuilding a brand-new site each year, this project keeps a shared structure while allowing each meeting to have its own:

- overview page
- venue and date metadata
- homepage messaging
- photo and media assets
- theme settings and background art
- archive presence

That makes it possible to keep older meetings accessible without forcing new meetings to reuse exactly the same styling.

## Current Meeting Model

The site uses a hybrid meetings approach:

- the homepage promotes the current meeting
- the `/meetings/` archive lists past, current, and upcoming meetings
- each meeting can have its own overview page at `/meetings/[slug]/`
- future meetings can be announced before full program details exist

Meeting definitions live in:

- `src/data/meetings.ts`

This file contains:

- meeting metadata
- archive status (`past`, `current`, `upcoming`)
- organizer information
- theme tokens
- hero art paths
- page links
- photo settings

The legacy `src/data/conference.ts` export remains as a compatibility layer for the currently featured meeting.

## Site Structure

Key directories and files:

- `src/pages/`
  Main site routes such as homepage, program, labs, photo, location, and meetings archive pages.
- `src/pages/meetings/`
  Archive index and per-meeting overview routes.
- `src/data/meetings.ts`
  Source of truth for the workshop-series meeting registry.
- `src/data/program.ts`
  Program data for the current meeting schedule.
- `src/data/labs.ts`
  Participating lab and university data.
- `src/layouts/BaseLayout.astro`
  Shared layout, navigation, theme variables, footer, and base site chrome.
- `src/components/`
  Reusable display components such as the program table and lab map.
- `public/`
  Static assets such as SVG background art and photos.
- `.github/workflows/deploy.yml`
  GitHub Pages deployment workflow.

## Theme and Meeting Customization

Each meeting can define its own presentation layer inside `src/data/meetings.ts`, including:

- colors
- typography tokens
- background gradients
- SVG hero/orbit art
- layout variant label

This allows future meetings to evolve visually without changing archived meeting pages.

## Development

Install dependencies:

```bash
npm install
```

Start the local dev server:

```bash
npm run dev
```

For normal local development, open:

```text
http://localhost:4321/
```

If you want to simulate the GitHub Pages project path locally, run:

```bash
SITE_BASE=/midnano-site SITE_URL=http://localhost:4321 npm run dev
```

Then open:

```text
http://localhost:4321/midnano-site/
```

## Production Build

Create the static build:

```bash
npm run build
```

The generated output is written to:

- `dist/`

`dist/` is build output and should not be treated as the source of truth for the project.

## GitHub Pages Deployment

This repository is configured to deploy through GitHub Actions.

Required pieces:

- `.github/workflows/deploy.yml`
- `astro.config.mjs`
- GitHub repository Pages source set to `GitHub Actions`

The workflow builds the Astro site and deploys the generated `dist/` output to GitHub Pages.

The Astro config is environment-aware:

- local/default builds use `/`
- GitHub Pages builds use `/midnano-site` through workflow environment variables

## Current Content Scope

As of August 18, 2026, the site includes:

- current meeting: MiDNAno 2026 in Columbus, Ohio
- upcoming meeting: MiDNAno 2027 in Cleveland, Ohio, hosted by Prof. Divita Mathur at Case Western Reserve University

## Notes

This project began from an Astro adaptation of the data model used by the `jekyll-theme-conference` project, but it has since been reshaped into a MiDNAno-specific event and archive site.
