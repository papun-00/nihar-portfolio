/**
 * Resolves the canonical site URL from environment or Vercel deployment metadata,
 * falling back to localhost during local development (never claiming a third-party domain).
 */
export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) return configured.replace(/\/$/, "");

  const prodHost = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (prodHost) return `https://${prodHost}`;

  const previewHost = process.env.VERCEL_URL?.trim();
  if (previewHost) return `https://${previewHost}`;

  return "http://localhost:3000";
}
