# CLAUDE.md

Personal website of Louise Derizhy (derizhy.com): portfolio and journal. SvelteKit 3 + Svelte 5 + Tailwind CSS 4 + TypeScript, fully prerendered and hosted on GitHub Pages. There is no backend.

## Commands

Use **pnpm**, never `npm install`: CI installs from `pnpm-lock.yaml`, and there should be no `package-lock.json`.

```sh
pnpm dev
pnpm check                          # svelte-check
pnpm lint                           # eslint
pnpm build                          # also prerenders every page into build/
pnpm exec prettier --write <files>  # format only the files you changed
```

There are no tests. Before finishing, run `check`, `lint` and `build`.

## Architecture

Content lives in typed data files; Svelte files only render it. Most updates touch only `src/lib/data/`.

- `src/lib/data/`: all content. `portfolio/*` and `journal/*` hold the entries, `journal.ts` the journal index, `menu.ts` navigation and page metadata
- `src/lib/type/data-type.ts`: types for all the data
- `src/lib/image-render/index.ts`: registry of icons, logos and vihara photos
- `src/lib/section/`: page sections; `src/lib/custom-components/`: shared components
- `src/routes/+layout.svelte`: sets `<title>` and description by matching the pathname against `menu` in `menu.ts`. A page missing from `menu` has no metadata.

## Conventions

- Import with the `#lib/` alias (not `$lib`) and an explicit extension: `#lib/utils/index.js` for a `.ts` file, `.svelte` for components.
- SvelteKit config is in `vite.config.ts`; there is no `svelte.config.js`.
- Use Svelte 5 runes.
- Font Awesome is self-hosted, and only icons declared in `src/app.css` render. For a new icon, add its `.fa-name::before` rule there.
- Long text is an array of paragraphs rendered by `parseCustomHTML`, which supports only `**bold**` and lines starting with `- `. Its output goes into `{@html}`, so never pass it untrusted input.
- Lists are ordered newest first. Display dates look like `20th December 2026`.
- Site content is in English, in Louise's first-person voice. Don't invent facts, dates or stories; ask for them.

## UI style

Louise prefers a **modern minimalist** UI: generous whitespace, few borders and shadows, clear type hierarchy, short and subtle motion. Keep the theme colors; don't replace them or add new accent colors.

Colors are defined in `@theme` in `src/app.css`:

| Color       | Hex       | Use                                                                                                                      |
| ----------- | --------- | ------------------------------------------------------------------------------------------------------------------------ |
| white       | `#ffffff` | Page background; text on `gray`                                                                                          |
| `gray`      | `#2b303b` | Primary: text on white, and dark surfaces (header, footer, hero, icon tiles, buttons)                                    |
| `lightgray` | `#373d49` | Secondary dark surface next to `gray` (photo placeholder, button hover, mobile drawer)                                   |
| `yellow`    | `#f8e9a1` | Main accent: text, links, hover and primary button fill on `gray`; on white only as a fill (active filter, timeline dot) |
| `maroon`    | `#c32148` | Small emphasis: links, highlights and hover text on white                                                                |
| `green`     | `#5cecc6` | Defined but not used by any class                                                                                        |
| `navy`      | `#0d192b` | Defined but not used by any class                                                                                        |

- Contrast: never put `yellow` or `green` text on white (below 1.5:1), or `maroon` text on `gray` (2.3:1). Text on a `yellow` fill is `gray`.
- Cards are white with a hairline border and no shadow.
- Secondary text on white is `text-gray/70`; hairlines are `border-gray/15` or `/20`.
- `bg-gray` / `text-gray` are the theme color; numbered shades such as `gray-200` are Tailwind's defaults.

## Adding a visited Buddhist site

1. Add the photo as `src/lib/assets/image/vihara/<name>_<city>.webp` (snake_case), portrait 576x704 like the others; the layout shows it at that ratio.
2. Import it in `src/lib/image-render/index.ts` and add it to `imageRender` (camelCase).
3. In `src/lib/data/journal/buddhist-site.ts`, add an entry at the top of **both** lists:
    - `siteList`: page content. `time` is a display date.
    - `locationList`: map pin. `date` is `YYYY-MM-DD`, plus `coordinates`.

`id` (kebab-case, ending with the city) must be identical in both lists, and `link` must be `/journal/visited-buddhist-site/<id>`.

The detail page, its metadata and prerendering follow from the data. Update `time` for this journal in `journal.ts` only when asked.

## Adding a journal page

Create `src/routes/journal/<slug>/+page.svelte` using `JournalArticle` (page title, back link, text width) `JournalSection` (heading and paragraphs) and, for dated items, `JournalTimeline` from `src/lib/custom-components/`, put its text in `src/lib/data/journal/<slug>.ts`, and add it to `journalMenu` in `src/lib/data/journal.ts`, which feeds the journal list, search and metadata.

## Adding software

The `/software` page renders `src/lib/data/software.ts`. Add an entry at the top, with its text condensed from the README of its repository (user-facing parts only, no build instructions) and a Font Awesome `icon`. For a new version, update `version`, `link` and `size` together. `link` is the direct file URL of a GitHub release (`.../releases/download/<tag>/<file>`), so the download starts on click; Google Drive links show a warning page first. The page description in `menu.ts` names the apps.

## Sitemap

`static/sitemap.xml` is maintained by hand and lists only the top-level pages.

## Environment

`PUBLIC_MAPTILER_KEY` (map tiles) is declared in `src/env.ts` and imported from `$app/env/public`. Set it in `.env.local`; CI reads it from a GitHub secret. Without it everything builds, but the map shows an error message. The key only works on allowed origins: use `http://localhost:5175` (`pnpm dev --port 5175`) to see the map locally. It ends up in the client bundle, so never put a real secret in a `PUBLIC_` variable.

## Deployment

Pushing a `v*` tag builds and deploys to production (`.github/workflows/deployment.yml`); pushing to `main` does not. Only tag or push when asked. Keep `version` in `package.json` in line with the tag.

Commit messages follow `feat: ...` / `fix: ...`.
