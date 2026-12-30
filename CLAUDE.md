# Will Jarvis Portfolio Site

## Overview

Personal portfolio website for Will Jarvis, a Creative Producer and Scriptwriter. Built with Astro 5.x, deployed to GitHub Pages at https://willjarvis.co.

## Tech Stack

- **Framework**: Astro 5.x (static site generation)
- **Deployment**: GitHub Pages via Actions (`.github/workflows/deploy.yml`)
- **Fonts**: Archivo Black (display/headings) + Inter (body) + Space Mono (small technical labels), self-hosted in `public/fonts/`
- **Domain**: willjarvis.co (custom domain via CNAME, root-relative paths)

## Project Structure

```
src/
  components/ProjectCard.astro    # Reusable project card component
  content/projects.ts             # All project data (title, client, category, description, awards, images)
  content/person.ts               # Who Will is, as search engines read it (schema.org Person, his profile links); used by every page
  layouts/Base.astro              # Site layout with header nav, footer, global styles
  pages/
    index.astro                   # Homepage: hero with image strip, CTA, brands, selected work
    about.astro                   # About page
    writing.astro                 # Writing page: the Hamilton festive film plus the opening of Aortic. Will left Break A Leg pages out (28 December 2026)
    contact.astro                 # Contact page
    privacy.astro                 # Privacy page
    404.astro                     # Not-found page
    llms.txt.ts                   # Plain-text summary of the site for AI assistants, built from projects.ts and person.ts
    ddd.astro                     # Standalone colour grading deck for Dinner, Diamonds and Death (own styles and fonts, noindex)
    work/index.astro              # Work listing page (projects grouped by category)
    work/[slug].astro             # Individual project detail pages (full-width clip hero; small or odd-shaped media listed in `framed` sit in a frame)
  styles/global.css               # CSS custom properties, resets, typography
public/
  fonts/                          # Self-hosted woff2 files (latin and latin-ext subsets)
  images/                         # Project stills (.webp), portrait, share-card.png (default link preview, 1200x630)
    thumbs/                       # Poster still for each looping clip
    strip/                        # 760px copies of stills and posters, for the homepage strip
    share/                        # 1200x630 JPG link-preview card per project, named by slug
    photos/                       # Campaign photography shown on project pages; small/ holds the 800px copies
    brands/                       # Brand logos for the homepage (SVG from Wikimedia Commons; Fora is a PNG)
  video/                          # Looping project clips (.mp4), full size
    strip/                        # 640px copies: homepage strip, project cards on phones, and the small homepage cards on standard-density screens
    phone/                        # 960px copies: project page hero on phones; half-width project cards on tablets, small laptops and standard-density screens
```

## Design System

### Spacing scale
- `--space-xs`: 0.5rem (8px)
- `--space-sm`: 1rem (16px)
- `--space-md`: 2rem (32px)
- `--space-lg`: 4rem (64px)
- `--space-xl`: 8rem (128px)

### Colors
- `--color-bg`: #ffffff (light), #0a0a0a (dark)
- `--color-fg`: #0a0a0a (light), #f5f5f5 (dark)
- `--color-accent`: #d62828 (light), #e84040 (dark). Red for hover states, ampersand, nav hover, labels
- `--color-accent-solid`: #d62828 in both themes. Use this, not `--color-accent`, as a fill behind white text (the dark-mode accent is only 4:1 against white)
- `--color-border`: #ddd (light), #2a2a2a (dark)
- `--color-bg-muted`: #f2f2f2 (light), #161616 (dark)

### Typography
- Display: `'Archivo Black', sans-serif` for headings, project numbers
- Body: `'Inter', sans-serif` for everything else
- Mono: `'Space Mono', monospace` for small technical labels
- Hero name: `clamp(4.5rem, min(13vw, 17vh), 15rem)`
- Hero discipline: `clamp(2rem, min(6vw, 8vh), 7rem)`

## Homepage Sections

1. **Hero**: Full-viewport with "Will Jarvis" right-aligned, decorative cross marks
2. **Image strip carousel**: Horizontally scrolling project thumbnails (380px wide, 200px on phones, 16:9 aspect ratio), in `carouselOrder`. Most are looping clips, played from `video/strip/`. CSS animation with duplicated items for infinite scroll. Supports drag-to-scroll and wheel-to-scroll.
3. **Discipline text**: "Creative Producer & Scriptwriter" right-aligned below the strip
4. **CTA**: a two-sentence introduction (what Will does, for whom, and the two Gold awards), then "Get in touch" and "A bit about me" links. On phones the links come first, so they stay on the first screen with the hero, and the introduction follows. Will chose to keep the introduction (24 December 2026)
5. **Brands**: "Brands I've worked with" label above an even grid of the fifteen brands, five across (three across on tablets and phones), each logo centred in its cell (the `brands` list at the top of `index.astro`; files in `public/images/brands/`). Logos are shown in one colour through the `--logo-filter` token; the two club crests are greyscale instead. A brand with no logo file is set as text: Culture Trip stays as text, Will's choice on 24 December 2026, as no good logo file could be found (the Fora wordmark is a PNG, from the brand files in Will's Drive). Scroll-triggered reveal animation.
6. **Selected work**: six small project cards (`compact`, three across; two across on tablets and phones), from the top of `carouselOrder`, linking to all work

## Project Categories

- `branded`: Branded Content
- `film`: Film
- `tv`: TV Development
- `other`: Theatre & Other Work. These four projects also carry a `kind` ("Theatre", "Audio Tours", "Children's TV"), shown on their pages and cards in place of the category name

## Current Client List

Formula 1, Manchester City FC, Chelsea FC, Booking.com, Hamilton Watches, Fora Travel, DAMAC Properties, Walt Disney, Hilton Hotels, Lonely Planet, Netflix, Culture Trip, Amazon, Cognizant, Ares Management

## Projects (16 total)

Every project has an image. In `projects.ts` an `image` ending in `.gif` is only an identifier: the file served is the MP4 of the same name in `public/video/`, with its poster in `public/images/thumbs/` (see `getVideo`, `getThumb`, `getStripVideo`, `getPhoneVideo`, `getStripImage`).

- Looping clip (13): The Magic in the Mess (slug `hamilton-in-the-midst-of-it`), Power Up, Into the Wild, Where Hospitality Begins (Booking.com), Chelsea FC, Fora at Five, Manchester City FC, Aortic, Steaks, Dinner, Diamonds and Death, Break A Leg, Chuggington, Vidi Guides
- Still image (3): Brain Drain, The Clockwork Arms, The Emoji Project
- Low-resolution source clips, shown in a frame rather than full width: Break A Leg, Chuggington, Dinner, Diamonds and Death (and The Clockwork Arms still). Vidi Guides is framed too, although its clip is now sharp (1480x832), because the film has large words across it that would clash with the page title. Will does not plan to supply better footage (24 December 2026), so the framed treatment stays.

## Copy and Voice

- Page copy is in the first person ("I produced", "we shot"), matching "Brands I've worked with" and "Let's work together". This covers the project write-ups (`description` in `projects.ts`), About, Contact and the Work intro. Rewritten 24 December 2026 at Will's request.
- Search and link-preview text stays in the third person and names Will: `seoTitle`, `metaDescription`, page `description` props and the structured data.
- On a project page the first `description` paragraph is set large as the opening, so keep it to one or two sentences that say what the piece is. The second paragraph is what Will did; the third is the outcome. Do not add facts that Will has not given.
- Every branded project names RD Content. No em dashes. No serial comma. Film and campaign titles go in double quotes inside running text.

## Key Implementation Details

- Site uses root-relative paths (e.g. `/work/`, `/images/...`). No base path prefix needed. Internal page links end in a slash, matching the built URLs, so they do not redirect.
- Clips are chosen by screen size with `<source media="(max-width: 599px)">`: phones get the small copies, larger screens the full clip. A new clip needs all three sizes (`video/`, `video/strip/`, `video/phone/`) plus posters in `images/thumbs/` and `images/strip/`.
- Clips play only while on screen (script at the end of `Base.astro`). WebKit can freeze a clip near its first frame after a quick scroll past it, so a check once a second reloads any clip on screen that says it is playing but has not moved. Chromium and Firefox never need it.
- Film players on project pages show a YouTube still (`maxresdefault`); per-film exceptions (`posterZoom`, `poster`) live in `filmMeta` in `projects.ts`.
- Link previews: project pages use `images/share/<slug>.jpg` (still plus title in the site type; made by `scripts/make-share-cards.mjs`, not at build time) and fall back to the project's still when that file is missing. Every other page uses `images/share-card.png`.
- Moving between pages is an ordinary page load with a short fade done by the browser (`@view-transition` in `global.css`). Do not bring back Astro's `ClientRouter`/`ViewTransitions`: it swaps pages without re-running the scripts, and from 15 to 30 December 2026 the phone menu, theme switch and clips stopped working after a visitor's first click. Test by clicking through (`navigation.cjs`), as opening each page directly does not show it.
- The "Next project" banner blurs the picture for projects whose still has words in it (`nextBlurred` in `work/[slug].astro`), and keeps to the still where only the moving clip has words (`nextStill`), so they do not clash with the title.
- The Booking.com clip starts at the photographer's close-up, not at the empty sky the film opens on (loop re-ordered at its hard cut, 7.04 seconds, on 30 December 2026).
- The copyright year is written at build time and moved on in the browser once a new year starts (`data-year`).
- The strip carousel duplicates all items in the track for seamless infinite scrolling via CSS `translateX(-50%)`.
- Nav links turn red on hover using `color: var(--color-accent)`.
- The site has both light and dark theme support via `prefers-color-scheme` and `data-theme` attributes.
- Google Analytics is loaded by one inline script in `Base.astro`. It is skipped when the browser sends Global Privacy Control or Do Not Track, or when the visitor has used the switch on the Privacy page (`localStorage` key `analytics` set to `off`). Advertising features are off. There is no consent banner.
- Search: every indexable page has a unique title and description, a canonical address, a robots tag allowing large previews, and structured data. The Person data lives in `content/person.ts` (add a new public profile to `sameAs` there). Project pages are typed by what they are (`Movie` for films, `TVSeries`, `Play`, otherwise `CreativeWork`) and credit Will by his role: `author` if the role says writer or creator, `director`, `producer`, otherwise `contributor`. On branded work the client is the `sponsor` and RD Content a `producer`. Reviewed 24 December 2026 (Lighthouse on a phone: SEO 100, accessibility 100, performance 97 to 100).
- Icons: `public/favicon.ico` and `public/apple-touch-icon.png` are "WJ" in Archivo Black, made by `scripts/make-icons.mjs`. `favicon.svg` is the version browsers use, and follows light and dark.
- Deploy workflow triggers on push to `main` only. `main` is the default branch.

## Adding a Project's Media

1. Put the full-size clip in `public/video/<name>.mp4` and its poster still in `public/images/thumbs/<name>.webp` (or, for a project with no clip, a still in `public/images/<name>.webp`). Set `image` in `projects.ts` to `images/<name>.gif` for a clip, `images/<name>.webp` for a still.
2. Run `./scripts/make-clip-sizes.sh` (needs ffmpeg). It makes any missing 640px and 960px clip copies, 760px strip posters and 800px copies of campaign photographs, and leaves existing ones alone.
3. Run `node scripts/make-share-cards.mjs <slug>` (needs Playwright and ffmpeg) for the link-preview card. Look at the result: stills that are title artwork, or that need a different frame, are listed at the top of that script.

`scripts/generate-thumbs.sh` is from when clips were GIFs in `public/images/` and no longer matches the layout.

## Checking the Site

`scripts/checks/` holds the Playwright checks used after changes (run with `node`; each file says what it needs at the top):

- `axe.cjs`: accessibility scan of the main pages in both themes, plus the homepage's first-load weight on a phone
- `home-layout.cjs`: homepage section order, overflow, broken images, which clips the small cards load
- `brands-grid.cjs`: the brands grid at five screen sizes
- `home-weight.cjs`: what the live homepage downloads at three screen types
- `analytics.cjs`: the analytics switch (loads by default, off and on from the Privacy page, off when the browser sends a privacy signal)
- `photos.cjs`: the Photography rows on project pages at thirteen widths. The order of `photos` decides how the rows fill, so run it after changing a set and look for a lone oversized picture
- `navigation.cjs`: clicks from page to page on phone and desktop, and checks the menu, theme switch, clips, strip, film player and back button still work after each click. Run it after any change to scripts or `Base.astro`
- `links.cjs`: every internal link on every page in the sitemap, including jumps to part of a page, and that the structured data is valid
- `webkit-clips.py` (Python): whether every clip plays in WebKit, Safari's engine, after a quick scroll. 97 of 97 on 27 December 2026

Cloud sessions can only reach hosts on the environment's network list. The personal environment "Will Jarvis sites" (made 24 December 2026) allows willjarvis.co, the YouTube still host, Wikimedia, the eight award sites linked from About and Google Drive downloads.

## Open Questions for Will (as of 24 December 2026)

Will said on 24 December 2026 that he will not be acting on the open items himself, so each was taken as far as it could go without him. Do not re-raise them unless he asks.

- Google Analytics and cookies: Will has not asked for a consent banner, so there is none. Analytics now respects browser privacy signals and has an off switch on the Privacy page (see Key Implementation Details). A banner is the only step that would make the cookies fully consent-based; add one only if he asks.
- Lens Awards 2027: the three shortlistings are confirmed (see Settled). The Lens shortlist page still showed the 2026 list on 24 December 2026, so the About link goes to the main Lens Awards page. The level of each award (Gold, Silver, Bronze or Highly Commended) is announced at the ceremony on 11 February 2027. A scheduled task ("Lens Awards 2027 results") runs on 15 February 2027 to update the three award lines in `projects.ts`, the Booking.com, Power Up and Fora write-ups and the line on About. If it did not run, do that by hand.
- Two About links cannot be opened from a cloud session (both sites answer 403 to automated visits) and Will has not clicked them. Creativepool Annual 2026 (`creativepool.com/annual/2026/`): the Silver in B2B is confirmed by RD Content's own announcement of 21 September 2026, and RD staff linked `creativepool.com/annual/2026/shortlist/` in July 2026, so the address is very likely right. London Library: the link now goes to `londonlibrary.co.uk/about-us/ll-emerging-writers`, which a search of the library's own site returns as the programme page (changed 24 December 2026 from `/explore-library/emerging-writers-programme`, which that search did not return).
- Campaign photography (looked for on 27 December 2026 at Will's request, in Drive, Slack and Gmail). Project pages show a Photography section when a project has `photos` in `projects.ts` (files in `public/images/photos/`, credited to the photographer). Live with Will's approval (27 December 2026): nine Hamilton "The Magic in the Mess" and seven Booking.com, all by Makiyo Lio, and one Chelsea FC portrait of Moises Caicedo by Joshua Bratt. This repository is public, so add only pictures Will has approved. The Hamilton files are the photographer's finished edits of August 2026; the client approved the stills on 15 September 2026, and any later retouched set is on the Frame.io link in the Hamilton Slack channel that day. Files over the Drive connector's 10 MB limit can be downloaded from `drive.usercontent.google.com`, which the "Will Jarvis sites" environment allows. Nothing usable for Power Up, Into the Wild, Fora at Five, Manchester City FC or Aortic.
- Better footage: Will does not plan to supply any. The Vidi Guides clip was remade on 28 December 2026 from the 68.8 MB screen recording in his Drive (`Vidi Guides`, a .mov beside `STEAKS.mp4`): 14.68 seconds from 27.16, cropped to 1480x832 at 24,9 to lose the recording's border. The player controls show only at the very start and end of that file. Drive has nothing better for Dinner, Diamonds and Death (its `DDD.mp4` is the same 848x480 clip), Chuggington (GIFs only), Break A Leg or The Clockwork Arms.

Settled: the Lens Awards 2027 shortlistings match RD Content's own announcement of 17 November 2026 (Hamilton "Power Up" for Best Creative Execution, Booking.com for Hospitality, Fora for Sport, Travel, Leisure and Tourism), and its announcement of 5 August 2026 confirms the Cannes Corporate 2026 wins for "Power Up" (Product and Launch Videos) and Booking.com (Marketing Communication B2B); About says RD Content has "twice been named Production Company of the Year" at Cannes Corporate, from RD Content's 2026 agency deck (its awards sheet agrees on twice; the two disagree on the first year, 2019 or 2022, so no years are given); the Chelsea film names are right as they are; Will wrote one of the Emoji Project plays; the two Booking.com results on its page (3 million asset downloads, US partner satisfaction 78% to 92%) come from the campaign's award entry in Will's Drive and went up with his approval (24 December 2026), and both match Booking.com's own final results deck of June 2026 (US satisfaction a record 92%, up 14 points; more than 3 million asset downloads), so leave them: the 95.1% on RD Content's Creativepool entry is an interim figure from March 2026; Brain Drain is "co-created" (Will, 24 December 2026), Break A Leg is "created" and dated 2024 (Will, 24 December 2026). The Vidi Guides GIF in the repo root is not used by the site; Will chose to keep it (24 December 2026), so leave it alone.
