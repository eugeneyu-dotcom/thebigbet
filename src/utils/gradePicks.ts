// Grading of football picks against src/data/footballResults.json
// (scripts/update_match_results.mjs, football-data.org).
//
// Shared by the per-article results tables (PredictionScoreboard.astro,
// PredictionResult.astro) and the site-wide track-record page, so the numbers
// can never disagree. Convention: a pick that wins is a hit; if it misses but
// the stated fallback market (`alt`) lands it is partial; otherwise a miss.
import results from '../data/footballResults.json';

export type Verdict = 'hit' | 'partial' | 'miss';

const DAY = 24 * 60 * 60 * 1000;

// football-data.org names ("Brighton & Hove Albion FC", "FC Bayern München")
// vs the site's names ("Brighton and Hove Albion", "Bayern Munich"): compare
// normalised token sets.
const STOP = new Set(['fc', 'afc', 'cf', 'sc', 'sk', 'fk', 'kv', 'osc', 'ssc', 'club', 'de', 'the', 'and', 'ac', 'as', 'cd', 'sv', 'vfb', 'balompie', 'linz', 'pae']);
const ALIAS: Record<string, string> = { munchen: 'munich', saintgermain: 'saint germain' };
function tokens(n: string): Set<string> {
  const base = n
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .toLowerCase().replace(/&/g, ' ').replace(/[^a-z0-9 ]/g, ' ');
  const out = new Set<string>();
  for (const raw of base.split(/\s+/)) {
    const w = ALIAS[raw] ?? raw;
    for (const part of w.split(' ')) if (part && !STOP.has(part)) out.add(part);
  }
  return out;
}
export function sameTeam(a: string, b: string): boolean {
  const ta = tokens(a), tb = tokens(b);
  if (!ta.size || !tb.size) return false;
  const [small, big] = ta.size <= tb.size ? [ta, tb] : [tb, ta];
  return [...small].every((w) => big.has(w));
}

export interface GuideMatch {
  home: string;
  away: string;
  pick: string;
  double?: boolean;
  alt?: string;
  _pubMs: number; // publish time of the guide the match came from
}

export interface GradedGuideMatch {
  m: GuideMatch;
  played: boolean;
  homeName?: string;
  awayName?: string;
  hs?: number;
  as?: number;
  utcDate?: string;
  verdict?: Verdict;
}

/** One match from a prediction guide's `matches:` list. */
export function gradeGuideMatch(m: GuideMatch): GradedGuideMatch {
  const r = (results as any[]).find((x) => {
    const t = new Date(x.utcDate).getTime();
    return t >= m._pubMs - DAY && t <= m._pubMs + 8 * DAY &&
      ((sameTeam(x.homeTeam, m.home) && sameTeam(x.awayTeam, m.away)) || (sameTeam(x.homeTeam, m.away) && sameTeam(x.awayTeam, m.home)));
  });
  if (!r) return { m, played: false };
  // oriented to the real fixture (home team first)
  const homeName = sameTeam(r.homeTeam, m.home) ? m.home : m.away;
  const awayName = homeName === m.home ? m.away : m.home;
  const hs = r.fullTime.home, as = r.fullTime.away;
  const pickHome = m.pick !== 'Draw' && sameTeam(m.pick, homeName);
  let main: boolean;
  if (m.pick === 'Draw') main = hs === as;
  else {
    const won = pickHome ? hs > as : as > hs;
    main = won || (!!m.double && hs === as);
  }
  const total = hs + as;
  const ou = typeof m.alt === 'string' ? m.alt.match(/^(over|under)-(\d+\.5)$/) : null;
  const altOk = m.alt === 'btts-yes' ? hs > 0 && as > 0 : m.alt === 'btts-no' ? !(hs > 0 && as > 0) : ou ? (ou[1] === 'over' ? total > Number(ou[2]) : total < Number(ou[2])) : false;
  const verdict: Verdict = main ? 'hit' : altOk ? 'partial' : 'miss';
  return { m, played: true, homeName, awayName, hs, as, utcDate: r.utcDate, verdict };
}

// Names used in World Cup articles that differ from football-data.org's.
const WC_ALIAS: Record<string, string> = { USA: 'United States' };
const api = (n: string) => WC_ALIAS[n] ?? n;

export interface WorldCupGrade {
  verdict: Verdict;
  reg: { h: number; a: number };
  full: { h: number; a: number };
  pens: { h: number; a: number } | null;
  duration: string;
  stage: string;
  advancer: string | null;
  utcDate: string;
}

/** A single-match World Cup analysis (`match`, `pick`, `pickBasis`, `pickDouble`). Null if no pick or not played. */
export function gradeWorldCup(data: any): WorldCupGrade | null {
  const [rawHome, rawAway] = String(data.match ?? '').split(' vs ').map((x: string) => x.trim());
  const pubMs = new Date(data.pubDate).getTime();
  const found = (results as any[]).filter((m) => {
    const t = new Date(m.utcDate).getTime();
    return (
      t >= pubMs - DAY && t <= pubMs + 3 * DAY &&
      ((m.homeTeam === api(rawHome) && m.awayTeam === api(rawAway)) || (m.homeTeam === api(rawAway) && m.awayTeam === api(rawHome)))
    );
  })[0];
  if (!found || !data.pick) return null;
  const swapped = found.homeTeam !== api(rawHome); // article lists the teams in the other order
  const pair = (s: any) => (s ? (swapped ? { h: s.away, a: s.home } : { h: s.home, a: s.away }) : null);
  const reg = pair(found.regularTime ?? found.fullTime)!;
  const full = pair(found.fullTime)!;
  const pens = pair(found.penalties);
  const pickTeam = api(data.pick);
  const dir = (x: { h: number; a: number }, team: string) =>
    x.h === x.a ? 'draw' : (x.h > x.a) === (api(rawHome) === team) ? 'win' : 'lose';
  const advancer = found.winner === 'DRAW' ? null : (found.winner === 'HOME_TEAM') === !swapped ? api(rawHome) : api(rawAway);

  let verdict: Verdict;
  if (data.pick === 'Draw') {
    verdict = dir(reg, api(rawHome)) === 'draw' ? 'hit' : 'miss';
  } else if (data.pickBasis === 'final') {
    verdict = advancer === pickTeam ? 'hit' : 'miss';
  } else {
    const d = dir(reg, pickTeam);
    verdict = d === 'win' || (data.pickDouble && d === 'draw') ? 'hit' : 'miss';
    if (verdict === 'miss' && found.duration !== 'REGULAR' && advancer === pickTeam) verdict = 'partial';
  }
  return { verdict, reg, full, pens, duration: found.duration, stage: found.stage, advancer, utcDate: found.utcDate };
}
