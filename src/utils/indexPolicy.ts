// Locales kept out of search and ads (2026-12-17, after the second AdSense
// "low value content" rejection). Their pages still build and stay reachable
// from the language picker, but get `noindex, follow`, no AdSense script, no
// hreflang entry and no sitemap entry, so a review only sees zh-tw/en/th.
// To bring a locale back, remove it here AND from the sitemap filter in
// astro.config.mjs, which keeps its own copy of the list.
export const NOINDEX_LOCALES = ['bn', 'tl'];

export function isNoindexPath(pathname: string): boolean {
  const first = pathname.split('/').filter(Boolean)[0] ?? '';
  return NOINDEX_LOCALES.includes(first);
}
