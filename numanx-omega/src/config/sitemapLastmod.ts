/**
 * src/config/sitemapLastmod.ts
 * Source of truth for <lastmod> in sitemap.xml.
 *
 * Google only trusts lastmod when it matches real, significant content changes.
 * Build-time "now" or git dates are unreliable (CI clones are shallow and every
 * deploy would bump every URL), so dates are committed here on purpose.
 *
 * When you change content site-wide (design, shared components, all pages),
 * bump SITE_CONTENT_UPDATED. When you change one page, add or bump its route in
 * ROUTE_LASTMOD. Use YYYY-MM-DD.
 */

/** Last change that touched every page (white NumanX redesign, 2026-11-23). */
export const SITE_CONTENT_UPDATED = '2026-11-23'

/** Per-route overrides for pages changed after SITE_CONTENT_UPDATED. Keys are route paths, e.g. '/convert/textile/gsm-to-oz'. */
export const ROUTE_LASTMOD: Record<string, string> = {}

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/

/** Latest of the site-wide date, the route override and the page's own date (e.g. a blog post date). */
export function lastmodFor(routePath: string, ownDate?: string): string {
  const candidates = [SITE_CONTENT_UPDATED, ROUTE_LASTMOD[routePath], ownDate].filter(
    (d): d is string => typeof d === 'string' && ISO_DATE.test(d)
  )
  return candidates.sort().at(-1) as string
}
