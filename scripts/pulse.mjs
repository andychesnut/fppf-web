// Social pulse: what people complain about in personal finance. Public sources only.
// Run by .github/workflows/pulse.yml. Writes pulse/latest.json. No authors, no private data.
import { writeFileSync, mkdirSync } from 'node:fs';

const UA = { 'User-Agent': 'fppf-pulse/0.1 (public-data research; contact via repo)' };
const QUERIES = [
  'budgeting app quit', 'budget not working', 'paycheck to paycheck', 'overspending',
  'where does my money go', 'money anxiety', 'spending guilt', 'financial priorities',
];
const SINCE = Math.floor(Date.now() / 1000) - 14 * 86400;

const THEMES = {
  'hard to stick with': /(stick|stopped|quit|gave up|give up|abandon|consisten|habit|motivat)/i,
  'too manual or complex': /(manual|tedious|categor|complicated|spreadsheet|too much work)/i,
  'guilt and shame': /(guilt|shame|anxiety|stress|embarrass|afraid|overwhelm)/i,
  'paycheck to paycheck': /(paycheck to paycheck|living check|no savings|can't save|cant save)/i,
  'where did it go': /(where.*(money|paycheck).*(go|went)|can't figure out|no idea where)/i,
  'values vs spending': /(value|priorit|worth it|regret|waste|impulse|lifestyle)/i,
  'privacy and trust': /(bank login|credentials|plaid|privacy|data|sell my)/i,
  'app shutdown or price': /(mint|shut ?down|subscription|price|too expensive|ynab|monarch|copilot)/i,
};

const j = async (url) => {
  const r = await fetch(url, { headers: UA, signal: AbortSignal.timeout(25000) });
  if (!r.ok) throw new Error(`${r.status}`);
  return r;
};

const sources = {
  async hn() {
    const out = [];
    for (const q of QUERIES) {
      const d = await (await j(`https://hn.algolia.com/api/v1/search_by_date?query=${encodeURIComponent(q)}&tags=(story,comment)&numericFilters=created_at_i>${SINCE}&hitsPerPage=20`)).json();
      for (const h of d.hits) out.push({ source: 'hn', text: h.title || h.story_title || (h.comment_text || '').replace(/<[^>]+>/g, ' ').slice(0, 400), url: `https://news.ycombinator.com/item?id=${h.objectID}`, score: h.points ?? 0, at: h.created_at });
    }
    return out;
  },
  async stackexchange() {
    const d = await (await j(`https://api.stackexchange.com/2.3/questions?order=desc&sort=votes&site=money&pagesize=50&fromdate=${SINCE}&filter=default`)).json();
    return d.items.map((i) => ({ source: 'money.stackexchange', text: i.title, url: i.link, score: i.score, at: new Date(i.creation_date * 1000).toISOString() }));
  },
  async reddit() {
    const out = [];
    for (const sub of ['personalfinance', 'budgeting', 'Frugal', 'povertyfinance', 'FinancialPlanning']) {
      const x = await (await j(`https://www.reddit.com/r/${sub}/top/.rss?t=week`)).text();
      for (const m of x.matchAll(/<entry>[\s\S]*?<title>([\s\S]*?)<\/title>[\s\S]*?<link href="([^"]+)"[\s\S]*?<updated>([^<]+)<\/updated>/g))
        out.push({ source: `r/${sub}`, text: m[1].replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"'), url: m[2], score: 0, at: m[3] });
    }
    return out;
  },
  async bluesky() {
    const out = [];
    for (const q of QUERIES.slice(0, 5)) {
      const d = await (await j(`https://public.api.bsky.app/xrpc/app.bsky.feed.searchPosts?q=${encodeURIComponent(q)}&limit=25&sort=latest`)).json();
      for (const p of d.posts || []) out.push({ source: 'bluesky', text: (p.record?.text || '').slice(0, 400), url: `https://bsky.app/profile/${p.author.did}/post/${p.uri.split('/').pop()}`, score: (p.likeCount || 0) + (p.repostCount || 0), at: p.record?.createdAt });
    }
    return out;
  },
};

const items = [];
const status = {};
for (const [name, fn] of Object.entries(sources)) {
  try { const r = await fn(); items.push(...r); status[name] = { ok: true, n: r.length }; }
  catch (e) { status[name] = { ok: false, error: String(e.message || e) }; }
}

const seen = new Set();
const uniq = items.filter((i) => i.text && !seen.has(i.url) && seen.add(i.url));
const themes = Object.fromEntries(Object.keys(THEMES).map((k) => [k, 0]));
for (const i of uniq) { i.themes = Object.keys(THEMES).filter((k) => THEMES[k].test(i.text)); i.themes.forEach((k) => themes[k]++); }

const top = uniq.filter((i) => i.themes.length).sort((a, b) => b.score - a.score).slice(0, 40);
mkdirSync('pulse', { recursive: true });
writeFileSync('pulse/latest.json', JSON.stringify({ collected_at: new Date().toISOString(), window_days: 14, status, total_items: uniq.length, themes, top }, null, 2));
console.log(JSON.stringify({ status, total: uniq.length, themes }));
