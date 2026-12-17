# CritterCorp

The website of CritterCorp, a suite of self-hosted web apps: [crittercorp.app](https://crittercorp.app).
The apps themselves live in their own repositories in the
[CritterCorp-HQ](https://github.com/CritterCorp-HQ) organization.

A static site built with [Astro](https://astro.build), deployed to GitHub Pages on every push to
`main`.

## Development

```sh
corepack enable     # uses the pnpm version pinned in package.json
pnpm install
pnpm dev            # http://localhost:4321
```

| Command          | What it does                                   |
| ---------------- | ---------------------------------------------- |
| `pnpm dev`       | Development server with hot reload             |
| `pnpm build`     | Static site into `dist/`                       |
| `pnpm preview`   | Serves `dist/` as it will be deployed          |
| `pnpm typecheck` | `astro check` (TypeScript and Astro templates) |
| `pnpm check`     | Biome (lint and format); `pnpm fix` fixes      |

## Structure

- `src/pages/`: one file per page. German at the root (`/`), English under `/en/`. Both render a
  shared component from `src/components/` with their locale.
- `src/i18n/`: all user-facing text, German (`de.ts`, the source) and English (`en.ts`, must have
  the same keys). No text is written into components directly.
- `src/styles/tokens.css`: brand colors, type and spacing as CSS variables (light only). They will
  come from the brand package once it exists.
- `src/apps.ts`: the five apps in their fixed order, with slug, repository and accent color.
- `src/assets/illustrations/`: generated illustrations as transparent PNGs, each with a `.md`
  recording how it was made (tool, references, prompt, post-processing). Pages look them up through
  `src/illustrations.ts`; a missing file leaves an empty slot and the layout holds without images.
- Images: through Astro's `<Image>`/`<Picture>` from `src/assets/`, so the build creates AVIF/WebP
  in the sizes needed. Commit sources at a sensible resolution, not raw exports: every version of
  a file stays in the history.

## Deployment

`.github/workflows/ci.yml` checks and builds every pull request. On `main` it also deploys to
GitHub Pages. The site's address comes from the Pages settings (`actions/configure-pages`), so
moving from `crittercorp-hq.github.io/crittercorp` to `crittercorp.app` is a settings change, not
a code change. Internal links therefore always go through `getRelativeLocaleUrl` (or
`import.meta.env.BASE_URL`), never a hard-coded `/`.
