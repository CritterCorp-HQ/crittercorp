import type { ImageMetadata } from "astro";

const files = import.meta.glob<ImageMetadata>("./assets/illustrations/*.png", {
  eager: true,
  import: "default",
});

export function illustration(name: string): ImageMetadata | undefined {
  const lookup = (key: string) => files[`./assets/illustrations/${key}.png`];
  return lookup(name) ?? lookup(name.replace("budget-budget", "budget"));
}

// Transparent top and bottom padding as percentages of the artwork width.
// Leave a small safety margin around the ink when spacing adjacent features.
const featureMargins: Record<string, string> = {
  "budget-budget-feature-1": "-6% -3%",
  "budget-budget-feature-2": "-13% -4%",
  "cats-feature-2": "-4% -2%",
  "cats-feature-3": "-4% -3%",
  "hampster-feature-1": "-15% -10%",
  "hampster-feature-2": "-6% -4%",
  "orly-feature-3": "-8% -5%",
};

export function featureArt(name: string) {
  const src = illustration(name);

  return { src, marginBlock: src && featureMargins[name] };
}
