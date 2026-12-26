/**
 * Prefix root-relative public asset paths (e.g. "/images/hero.webp") with
 * NEXT_PUBLIC_BASE_PATH when deployed under a GitHub Pages subpath.
 */
const rawBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const BASE_PATH =
  rawBasePath && rawBasePath !== "/" ? rawBasePath.replace(/\/$/, "") : "";

export function assetPath(path: string): string {
  if (!path.startsWith("/")) return path;
  if (!BASE_PATH || path.startsWith(`${BASE_PATH}/`)) return path;
  return `${BASE_PATH}${path}`;
}
