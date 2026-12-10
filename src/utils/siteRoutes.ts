// Which pages actually exist for each locale.
//
// List pages are only built for a locale once they have at least one article
// (an empty "check back soon" list is exactly the kind of page AdSense rejects
// as low-value content), and translations don't exist in every locale. Menus,
// hub cards, the language picker and hreflang tags all ask this module before
// linking anywhere, so no page links to a URL that was never built.
import { getCollection } from 'astro:content';
import { languages, getVisibleSports } from '../i18n/ui';

type Source = { collection: string; filter: (entry: any) => boolean };

const src = (collection: string, filter: (entry: any) => boolean = () => true): Source => ({ collection, filter });
const league = (name: string) => (e: any) => e.data.league === name;

// List pages (path without the locale) → what fills them. Must mirror the
// list page's own query.
export const LIST_SECTIONS: Record<string, Source[]> = {
  'football/leagues/guides': [src('guides', (e) => e.data.sport === 'football' && e.data.league === 'club-football')],
  'football/leagues/predictions': [src('predictions', league('club-football')), src('matchAnalysis', league('club-football'))],
  'football/leagues/verification': [src('verification', league('club-football'))],
  'football/leagues/trends': [src('trends', league('club-football'))],
  'football/champions-league/guides': [src('guides', (e) => e.data.sport === 'football' && e.data.league === 'champions-league')],
  'football/champions-league/predictions': [src('predictions', league('champions-league')), src('matchAnalysis', league('champions-league'))],
  'football/champions-league/verification': [src('verification', league('champions-league'))],
  'football/champions-league/trends': [src('trends', league('champions-league'))],
  'football/world-cup/analysis': [src('analysis', (e) => (e.data.league ?? 'world-cup') === 'world-cup')],
  'football/world-cup/guides': [src('guides', (e) => e.data.sport === 'football' && e.data.league === 'world-cup')],
  'nba/guides': [src('guides', (e) => e.data.sport === 'basketball')],
  'nba/predictions': [src('predictions', league('nba'))],
  'nba/verification': [src('verification', league('nba'))],
  'nba/trends': [src('trends', league('nba'))],
  'cricket/guides': [src('guides', (e) => e.data.sport === 'cricket')],
  'cricket/predictions': [src('predictions', league('cricket'))],
  'cricket/verification': [src('verification', league('cricket'))],
  'cricket/trends': [src('trends', league('cricket'))],
  'strategy': [src('strategy')],
};

// Article routes: /{lang}/{prefix}/{slug}/ → the collection that builds them.
// Must mirror each [...slug].astro's getStaticPaths.
const ARTICLE_ROUTES: Record<string, Source> = {
  'football/leagues/analysis': src('matchAnalysis', league('club-football')),
  'football/leagues/guides': LIST_SECTIONS['football/leagues/guides'][0],
  'football/leagues/predictions': src('predictions', league('club-football')),
  'football/leagues/verification': src('verification', league('club-football')),
  'football/leagues/trends': src('trends', league('club-football')),
  'football/champions-league/analysis': src('matchAnalysis', league('champions-league')),
  'football/champions-league/guides': LIST_SECTIONS['football/champions-league/guides'][0],
  'football/champions-league/predictions': src('predictions', league('champions-league')),
  'football/champions-league/verification': src('verification', league('champions-league')),
  'football/champions-league/trends': src('trends', league('champions-league')),
  'football/world-cup/analysis': LIST_SECTIONS['football/world-cup/analysis'][0],
  'football/world-cup/guides': LIST_SECTIONS['football/world-cup/guides'][0],
  'nba/analysis': src('analysis', league('nba')),
  'nba/guides': LIST_SECTIONS['nba/guides'][0],
  'nba/predictions': src('predictions', league('nba')),
  'nba/verification': src('verification', league('nba')),
  'nba/trends': src('trends', league('nba')),
  'cricket/analysis': src('analysis', (e) => e.data.league === 'cricket' && !e.data.draft),
  'cricket/guides': LIST_SECTIONS['cricket/guides'][0],
  'cricket/predictions': src('predictions', league('cricket')),
  'cricket/verification': src('verification', league('cricket')),
  'cricket/trends': src('trends', league('cricket')),
  'strategy': src('strategy'),
};

// Sport hubs that are only built for locales showing that sport.
const SPORT_HUBS: Record<string, string> = { cricket: 'cricket' };

// Pages removed from every locale (redirected in vercel.json).
const REMOVED = new Set(['football/world-cup/schedule']);

const trim = (p: string) => p.replace(/^\/+|\/+$/g, '');

async function ids(source: Source): Promise<Set<string>> {
  const entries = await getCollection(source.collection as any, source.filter);
  return new Set(entries.map((e: any) => e.id as string));
}

const countCache = new Map<string, Promise<number>>();
async function sectionCount(lang: string, section: string): Promise<number> {
  const key = `${lang}|${section}`;
  if (!countCache.has(key)) {
    countCache.set(key, (async () => {
      let n = 0;
      for (const s of LIST_SECTIONS[section]) {
        for (const id of await ids(s)) if (id.startsWith(lang + '/')) n++;
      }
      return n;
    })());
  }
  return countCache.get(key)!;
}

/** Locales whose list page for `section` has at least one article. */
export async function sectionLangs(section: string): Promise<string[]> {
  const out: string[] = [];
  for (const lang of Object.keys(languages)) if ((await sectionCount(lang, section)) > 0) out.push(lang);
  return out;
}

/** Locales a sport hub is built for. */
export function hubLangs(hub: string): string[] {
  return Object.keys(languages).filter((l) => getVisibleSports(l).includes(SPORT_HUBS[hub]));
}

/** Whether `/{lang}/{path}/` is a page this build produces. */
export async function pathExists(lang: string, path: string): Promise<boolean> {
  const p = trim(path);
  if (p === '') return true;
  if (REMOVED.has(p)) return false;
  if (p in SPORT_HUBS) return getVisibleSports(lang).includes(SPORT_HUBS[p]);
  if (p in LIST_SECTIONS) return (await sectionCount(lang, p)) > 0;
  if (p in ARTICLE_ROUTES) return false; // article-only prefix with no list page (e.g. nba/analysis)
  for (const [prefix, source] of Object.entries(ARTICLE_ROUTES)) {
    if (p.startsWith(prefix + '/')) {
      return (await ids(source)).has(`${lang}/${p.slice(prefix.length + 1)}`);
    }
  }
  return true; // static pages (hubs, bracket, group stage, site pages) exist in every locale
}

/** The page itself if it exists in `lang`, otherwise its nearest existing parent. */
export async function nearestExisting(lang: string, path: string): Promise<string> {
  const parts = trim(path).split('/').filter(Boolean);
  while (parts.length && !(await pathExists(lang, parts.join('/')))) parts.pop();
  return `/${lang}/${parts.length ? parts.join('/') + '/' : ''}`;
}

/** Keep only links (`/{lang}/...` hrefs) whose target exists. */
export async function existingLinks<T extends { href: string }>(lang: string, items: T[]): Promise<T[]> {
  const keep = await Promise.all(items.map((it) => pathExists(lang, it.href.replace(new RegExp(`^/${lang}(?=/|$)`), ''))));
  return items.filter((_, i) => keep[i]);
}
