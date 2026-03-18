/**
 * Site base URL for canonical links and schema.
 * Set NEXT_PUBLIC_SITE_URL in production (e.g. https://yoursalon.com).
 */
export function getBaseUrl(): string {
  if (typeof process.env.NEXT_PUBLIC_SITE_URL === "string" && process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  }
  return "";
}
