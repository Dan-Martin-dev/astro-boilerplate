/**
 * CDN Configuration for Cloudflare Pages
 * Cloudflare automatically serves assets from their global CDN
 */

export const CDN_CONFIG = {
  enabled: true, // Cloudflare Pages handles this automatically
  baseUrl: '', // Leave empty for Cloudflare automatic optimization
};

export function getCdnUrl(path: string): string {
  // Cloudflare Pages automatically optimizes and serves from CDN
  // No need for external CDN configuration
  return path;
}
