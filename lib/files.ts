import { existsSync, readdirSync } from "node:fs";

export const slug = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export function images(folder: string) {
  const dir = `${process.cwd()}/public/${folder}`;
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((f) => /\.(png|jpe?g|webp)$/i.test(f))
    .sort()
    .map((f) => ({
      src: `/${folder}/${encodeURIComponent(f)}`,
      title: f.replace(/\.\w+$/, "").replace(/[-_]/g, " "),
    }));
}