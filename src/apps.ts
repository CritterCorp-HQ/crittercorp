import { links } from "./links.ts";

export const apps = [
  { slug: "leeroy", repo: `${links.github}/leeroy`, accent: "var(--cc-leeroy)" },
  { slug: "budget-budget", repo: `${links.github}/budget-budget`, accent: "var(--cc-budget)" },
  { slug: "cats", repo: `${links.github}/cats-bookmarking`, accent: "var(--cc-cats)" },
  { slug: "hampster", repo: `${links.github}/hampster`, accent: "var(--cc-hampster)" },
  { slug: "orly", repo: `${links.github}/orly`, accent: "var(--cc-orly)" },
] as const;

export type App = (typeof apps)[number];
