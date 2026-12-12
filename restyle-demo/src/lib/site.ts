export const base = import.meta.env.BASE_URL.replace(/\/$/, "");
// Update alongside changes to the published portfolio, not on each page visit.
export const lastUpdated = "2026-12-12";
export function url(page = "") {
  return `${base}/${page}${page ? "/" : ""}`;
}
