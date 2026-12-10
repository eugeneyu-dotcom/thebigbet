// Shared source of truth for the old (pre-restructure) URL -> new URL mapping.
// Used by astro.config.mjs (Astro's own client-side redirect pages, kept as a
// fallback) and scripts/generate_vercel_redirects.mjs (real HTTP 301/308s via
// vercel.json, which is what Google actually follows without extra crawl cost).
import fs from 'node:fs';
import path from 'node:path';

export const LANGS = ['zh-tw', 'en', 'th', 'bn'];

// Locales whose cricket hub is built (must match localeSports in src/i18n/ui.ts).
const CRICKET_LANGS = ['en', 'th', 'bn'];

// Whether `lang` has at least one published World Cup analysis article (the
// list page is only built when it has articles).
function hasWorldCupAnalysis(lang) {
  const dir = path.resolve(`src/content/analysis/${lang}`);
  if (!fs.existsSync(dir)) return false;
  return fs.readdirSync(dir).some((file) => {
    if (!/\.(md|mdx)$/.test(file)) return false;
    const src = fs.readFileSync(path.join(dir, file), 'utf8');
    if (/^draft:\s*true/m.test(src)) return false;
    const m = src.match(/^league:\s*(\S+)/m);
    return !m || m[1] === 'world-cup';
  });
}

// Whether `lang` has at least one guide with `sport: cricket` (the cricket
// guides list is only built when it has articles — see src/utils/siteRoutes.ts).
function hasCricketGuides(lang) {
  const dir = path.resolve(`src/content/guides/${lang}`);
  if (!fs.existsSync(dir)) return false;
  return fs.readdirSync(dir).some((file) => /\.(md|mdx)$/.test(file)
    && /^sport:\s*cricket\s*$/m.test(fs.readFileSync(path.join(dir, file), 'utf8')));
}

export function buildRedirects() {
  const r = {};
  for (const lang of LANGS) {
    r[`/${lang}/analysis`] = hasWorldCupAnalysis(lang) ? `/${lang}/football/world-cup/analysis` : `/${lang}/football/world-cup`;
    r[`/${lang}/guides`] = `/${lang}/football/world-cup/guides`;
    r[`/${lang}/bracket`] = `/${lang}/football/world-cup/bracket`;
    r[`/${lang}/group-stage`] = `/${lang}/football/world-cup/group-stage`;
    // The World Cup schedule page was removed after the tournament ended
    // (2026-12-10) — it had no fixtures left to show.
    r[`/${lang}/schedule`] = `/${lang}/football/world-cup`;
    // Match analysis and predictions are written the same way, so Top 5 Leagues
    // and Champions League share one "Analysis & Predictions" list (the
    // predictions index). The old analysis list pages redirect there; individual
    // analysis articles keep their /analysis/<slug> URLs.
    r[`/${lang}/football/leagues/analysis`] = `/${lang}/football/leagues/predictions`;
    r[`/${lang}/football/champions-league/analysis`] = `/${lang}/football/champions-league/predictions`;
    // MLB was retired in favor of cricket — send any already-indexed old URLs
    // to their closest new equivalent.
    const cricketHub = CRICKET_LANGS.includes(lang) ? `/${lang}/cricket` : `/${lang}/`;
    r[`/${lang}/mlb`] = cricketHub;
    r[`/${lang}/mlb/guides`] = hasCricketGuides(lang) ? `/${lang}/cricket/guides` : cricketHub;

    // These two started out in `trends` before match-specific analysis was
    // split into its own `matchAnalysis` collection/route — redirect their
    // old URLs in case they were already shared or indexed.
    for (const slug of ['epl-matchweek-1-review', 'man-city-matchweek-2-analysis']) {
      if (!fs.existsSync(path.resolve(`src/content/matchAnalysis/${lang}/${slug}.mdx`))) continue;
      r[`/${lang}/football/leagues/trends/${slug}`] = `/${lang}/football/leagues/analysis/${slug}`;
    }

    const aDir = path.resolve(`src/content/analysis/${lang}`);
    if (fs.existsSync(aDir)) {
      for (const file of fs.readdirSync(aDir)) {
        if (!/\.(md|mdx)$/.test(file)) continue;
        const slug = file.replace(/\.(md|mdx)$/, '');
        const src = fs.readFileSync(path.join(aDir, file), 'utf8');
        if (/^draft:\s*true/m.test(src)) continue;
        const m = src.match(/^league:\s*(\S+)/m);
        const league = m ? m[1] : 'world-cup';
        const dest = league === 'nba' ? `/${lang}/nba/analysis/${slug}`
          : league === 'cricket' ? `/${lang}/cricket/analysis/${slug}`
          : `/${lang}/football/world-cup/analysis/${slug}`;
        r[`/${lang}/analysis/${slug}`] = dest;
      }
    }
    const gDir = path.resolve(`src/content/guides/${lang}`);
    if (fs.existsSync(gDir)) {
      for (const file of fs.readdirSync(gDir)) {
        if (!/\.(md|mdx)$/.test(file)) continue;
        const slug = file.replace(/\.(md|mdx)$/, '');
        const src = fs.readFileSync(path.join(gDir, file), 'utf8');
        const m = src.match(/^sport:\s*(\S+)/m);
        const sport = m ? m[1] : 'football';
        const lm = src.match(/^league:\s*(\S+)/m);
        const guideLeague = lm ? lm[1] : 'world-cup';
        const dest = sport === 'cricket' ? `/${lang}/cricket/guides/${slug}`
          : sport === 'basketball' ? `/${lang}/nba/guides/${slug}`
          : guideLeague === 'club-football' ? `/${lang}/football/leagues/guides/${slug}`
          : guideLeague === 'champions-league' ? `/${lang}/football/champions-league/guides/${slug}`
          : `/${lang}/football/world-cup/guides/${slug}`;
        r[`/${lang}/guides/${slug}`] = dest;
      }
    }
  }
  for (const lang of [...LANGS, 'tl']) {
    r[`/${lang}/football/world-cup/schedule`] = `/${lang}/football/world-cup`;
  }
  return r;
}
