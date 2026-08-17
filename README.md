# Astro Conference Content Model

This project ports the content model from [`DigitaleGesellschaft/jekyll-theme-conference`](https://github.com/DigitaleGesellschaft/jekyll-theme-conference) into Astro.

Implemented equivalents:

- `talks`, `speakers`, and `rooms` as Astro content collections
- a typed `program` data structure matching the original `days -> rooms -> talks` schedule nesting
- a typed conference configuration covering navigation, venue, homepage CTA links, tracks, and tags
- overview and detail routes for talks, speakers, rooms, plus program and location pages

The upstream reference model is documented in the theme README:

- collections and URLs
- talk, speaker, and room front matter
- reusable link object rules
- program schedule data shape

Local structure:

- `src/content/config.ts`: Astro schemas for the required collections
- `src/data/conference.ts`: Astro equivalent of `_config.yml` conference settings
- `src/data/program.ts`: Astro equivalent of `_data/program.yml`
- `src/lib/conference.ts`: relation and lookup helpers
- `src/pages/`: overview and detail routes
