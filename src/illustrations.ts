import type { ImageMetadata } from "astro";

const files = import.meta.glob<ImageMetadata>("./assets/illustrations/*.png", {
  eager: true,
  import: "default",
});

export function illustration(name: string): ImageMetadata | undefined {
  const lookup = (key: string) => files[`./assets/illustrations/${key}.png`];
  return lookup(name) ?? lookup(name.replace("budget-budget", "budget"));
}
