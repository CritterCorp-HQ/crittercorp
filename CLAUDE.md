# CritterCorp website

Static website for the CritterCorp suite (crittercorp.app), Astro, deployed to GitHub Pages.
Overview, structure and deployment: `README.md`.

## Commands

- `pnpm check` · `pnpm typecheck` · `pnpm build` — run all three before finishing a change
- `pnpm dev` — development server; `pnpm preview` serves the built site

## Workflow

- Work items live in Leeroy, area **CC** (CritterCorp), sub-area **Website**, mostly in the
  project "CritterCorp 1.0". English.
- Branch per change, pull request with the identifier at the end of the title (`… (CC-42)`) and a
  `type:` label. Merge (squash) when CI is green, then set the work item to its completed status
  by hand.

## Rules

- German first, English second. All text in `src/i18n/` (`de.ts` is the source, `en.ts` mirrors
  its keys); a new page exists in both languages.
- Longer legal prose (privacy policy) is Markdown per language in `src/content/<page>.<locale>.md`
  instead of i18n strings; German is authoritative, the English version says so.
- No Tailwind or other utility-class CSS. Styles live in the component (`<style>`, scoped by
  Astro) and use the variables from `src/styles/tokens.css`, not literal colors or sizes.
- Ship no JavaScript unless a page really needs it (an island with `client:*`).
- Internal links via `getRelativeLocaleUrl` from `astro:i18n` (it adds the base path and the
  language), never a hard-coded path.
- Images via `astro:assets` from `src/assets/`; `public/` only for files that must keep their exact
  name and URL.
- Actions are pinned by commit SHA, npm packages exactly; Dependabot moves them. A public
  repository: no self-hosted runners.
