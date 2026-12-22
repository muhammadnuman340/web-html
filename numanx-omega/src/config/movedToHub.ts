/**
 * Developer converters that now live on NumanX Tools Hub.
 *
 * Used by the pair redirect function and by the guides. The category pages
 * themselves are redirected in public/_redirects (keep both in step).
 */
const HUB_TOOLS = 'https://toolshub.numanxstudio.com/tools'

export const NUMBER_BASE_TOOL = `${HUB_TOOLS}/number-base-converter/`
export const IEEE_754_TOOL = `${HUB_TOOLS}/ieee-754-converter/`
export const PX_TO_REM_TOOL = `${HUB_TOOLS}/px-to-rem-converter/`

const MOVED_CATEGORIES: Record<string, string> = {
  'number-base': NUMBER_BASE_TOOL,
  'ieee-754': IEEE_754_TOOL,
}

const MOVED_PAIRS: Record<string, string> = {
  'typography/pixel-to-root-em': PX_TO_REM_TOOL,
  'typography/root-em-to-pixel': PX_TO_REM_TOOL,
}

// The hub's number base tool does not cover these codes, so redirecting would mislead
const REMOVED_UNITS = ['gray', 'bcd']

export type MovedPair = { type: 'redirect'; url: string } | { type: 'gone' } | null

/** Where a /convert/:category/:pair URL lives now, or null if it never moved. */
export function resolveMovedPair(category: string, pair: string): MovedPair {
  const cat = category.toLowerCase()
  const slug = pair.toLowerCase()

  const movedPair = MOVED_PAIRS[`${cat}/${slug}`]
  if (movedPair) return { type: 'redirect', url: movedPair }

  const movedCategory = MOVED_CATEGORIES[cat]
  if (!movedCategory) return null

  if (cat === 'number-base' && slug.split('-').some(part => REMOVED_UNITS.includes(part))) {
    return { type: 'gone' }
  }
  return { type: 'redirect', url: movedCategory }
}
