// @ts-check
import { defineConfig } from "astro/config";

// Where the site is served. CI passes what GitHub Pages reports (actions/configure-pages), so the
// switch from crittercorp-hq.github.io/crittercorp to crittercorp.app needs no code change.
// Locally the site runs at the root.
const site = process.env.SITE_ORIGIN || "https://crittercorp.app";
const base = process.env.SITE_BASE || "/";

export default defineConfig({
  site,
  base,
  trailingSlash: "always",
  i18n: {
    // German first: / is German, /en/ is English.
    locales: ["de", "en"],
    defaultLocale: "de",
    routing: { prefixDefaultLocale: false },
  },
});
