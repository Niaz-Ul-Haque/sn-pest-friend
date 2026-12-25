import { existsSync, globSync, readFileSync } from 'node:fs';
import { overlapBetween, proseProblems } from './copyRules.ts';

const SITE_URL = 'https://www.silvernestpestcontrol.com';
const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', '#x27': "'", nbsp: '\u00a0' };
const MAX_AREA_OVERLAP = 0.12;
const OLD_PESTS = 'ants bed-bugs boxelder-bugs carpet-beetles centipedes cockroaches drain-flies earwigs fleas fruit-flies hornets house-flies mice mosquitoes moths rats silverfish spiders termites ticks wasps';
const OLD_PATHS = ['/pests/', '/quote-calculator/', '/privacy-policy/', '/terms-of-service/', ...OLD_PESTS.split(' ').map((pest) => `/pests/${pest}/`)];

const problems: string[] = [];
const decode = (text: string) => text.replace(/&(#x27|\w+);/g, (entity, name) => ENTITIES[name] ?? entity);
const pathOf = (file: string) => `/${file.replaceAll('\\', '/').replace(/^out\//, '').replace(/index\.html$/, '')}`;
const pages = new Map(
  globSync('out/**/index.html').filter((file) => !/out[\\/]404/.test(file)).map((file) => [pathOf(file), readFileSync(file, 'utf8')]),
);
const all = (html: string, pattern: RegExp) => [...html.matchAll(pattern)].map((match) => decode(match[1]));
const seen = { title: new Map<string, string>(), description: new Map<string, string>() };
const alternates = new Map<string, string>();
const mainTexts = new Map<string, string>();

for (const [path, html] of pages) {
  const report = (problem: string) => problems.push(`${path} ${problem}`);
  const one = (name: string, pattern: RegExp) => {
    const values = all(html, pattern);
    if (values.length !== 1) report(`has ${values.length} ${name}`);
    return values[0] ?? '';
  };
  const language = path.startsWith('/en/') ? 'en' : 'fr';
  const title = one('title', /<title>([^<]*)<\/title>/g);
  const description = one('description', /<meta name="description" content="([^"]*)"/g);
  one('h1', /<h1[^>]*>(.*?)<\/h1>/g);
  if (one('html lang', /<html lang="([^"]*)"/g) !== `${language}-CA`) report('wrong lang');
  if (one('canonical', /<link rel="canonical" href="([^"]*)"/g) !== SITE_URL + path) report('wrong canonical');
  if (title.length > 60 || title.length < 20) report(`title length ${title.length}`);
  if (description.length > 158 || description.length < 100) report(`description length ${description.length}`);
  for (const [kind, value] of Object.entries({ title, description })) {
    const other = seen[kind as keyof typeof seen].get(value);
    if (other) report(`same ${kind} as ${other}`);
    seen[kind as keyof typeof seen].set(value, path);
  }

  for (const [, locale, url] of html.matchAll(/<link rel="alternate" hrefLang="([^"]*)" href="([^"]*)"/g)) alternates.set(`${path} ${locale}`, url);
  for (const locale of ['fr-CA', 'en-CA', 'x-default']) if (!alternates.has(`${path} ${locale}`)) report(`no hreflang ${locale}`);
  if (alternates.get(`${path} ${language}-CA`) !== SITE_URL + path) report('hreflang does not list itself');
  if (/<meta name="robots" content="[^"]*noindex/.test(html)) report('noindex');
  const shareImage = one('og:image', /<meta property="og:image" content="([^"]*)"/g);
  if (!existsSync(`out${shareImage.replace(SITE_URL, '')}`)) report(`missing share image ${shareImage}`);
  if (alternates.get(`${path} x-default`) !== alternates.get(`${path} fr-CA`)) report('x-default is not the French page');

  if (/<th[^>]*><\/th>/.test(html)) report('empty table heading');
  const ids = new Set(all(html, /\sid="([^"]*)"/g));
  if (ids.size !== all(html, /\sid="([^"]*)"/g).length) report('duplicate id');
  for (const target of all(html, /\s(?:href|src)="([^"]*)"/g)) {
    if (target.startsWith('#') && !ids.has(target.slice(1))) report(`broken anchor ${target}`);
    if (!target.startsWith('/') || target.startsWith('//')) continue;
    const clean = decodeURIComponent(target.split(/[?#]/)[0]);
    if (!pages.has(clean) && !existsSync(`out${clean}`)) report(`broken link ${target}`);
    if (!clean.endsWith('/') && !/\.\w+$/.test(clean)) report(`link without trailing slash ${target}`);
  }
  for (const source of all(html, /srcSet="([^"]*)"/g)) {
    for (const candidate of source.split(',')) if (!existsSync(`out${candidate.trim().split(' ')[0]}`)) report(`missing image ${candidate}`);
  }
  one('JSON-LD block', /<script type="application\/ld\+json">(.*?)<\/script>/g);
  for (const json of [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].map((match) => match[1])) {
    if (/aggregateRating|"review"/.test(json)) report('review markup');
    if (!JSON.parse(json)['@graph'].length) report('empty schema');
  }

  const body = html.slice(html.indexOf('<body')).replace(/<(script|style|blockquote)\b.*?<\/\1>/gs, ' ');
  const texts = [title, description, ...all(body, /\salt="([^"]+)"/g), ...all(body, /aria-label="([^"]+)"/g), ...all(body.replace(/<\/?(a|strong|em|small|time)\b[^>]*>|<!-- -->/g, ''), />([^<>]+)</g)];
  const sources = body.includes('sources-list') ? new Set(all(body.slice(body.indexOf('sources-list')), />([^<>]+)</g)) : new Set<string>();
  for (const text of new Set(texts)) if (!sources.has(text)) for (const problem of proseProblems(language, text)) report(problem);
  mainTexts.set(path, decode((/<main.*<\/main>/s.exec(body)?.[0] ?? '').replace(/<[^>]+>/g, ' ')));
}

for (const [key, url] of alternates) {
  const [path, locale] = key.split(' ');
  const target = url.replace(SITE_URL, '');
  if (!pages.has(target)) problems.push(`${path} hreflang ${locale} points to missing ${url}`);
  if (locale !== 'x-default' && !Object.values(['fr-CA', 'en-CA'].map((code) => alternates.get(`${target} ${code}`))).includes(SITE_URL + path)) problems.push(`${path} hreflang ${locale} is not returned`);
}

const areaPages = [...mainTexts].filter(([path]) => /\/(exterminateur|exterminator)\/.+/.test(path));
for (const [index, [path, text]] of areaPages.entries()) {
  for (const [otherPath, otherText] of areaPages.slice(index + 1)) {
    const overlap = overlapBetween(text, otherText);
    if (overlap > MAX_AREA_OVERLAP) problems.push(`${path} shares ${Math.round(overlap * 100)}% of its text with ${otherPath}`);
  }
}

const sitemap = new Set(all(readFileSync('out/sitemap.xml', 'utf8'), /<loc>([^<]*)<\/loc>/g));
for (const path of pages.keys()) if (!sitemap.has(SITE_URL + path)) problems.push(`${path} missing from sitemap`);
if (sitemap.size !== pages.size) problems.push(`sitemap has ${sitemap.size} pages, build has ${pages.size}`);

const { redirects } = JSON.parse(readFileSync('vercel.json', 'utf8')) as { redirects: { source: string; destination: string }[] };
for (const { source, destination } of redirects) {
  if (!pages.has(destination)) problems.push(`redirect to missing page ${destination}`);
  if (pages.has(source)) problems.push(`redirect hides page ${source}`);
}
for (const path of OLD_PATHS) if (!redirects.some(({ source }) => source === path)) problems.push(`no redirect from ${path}`);
if (!/<meta name="robots" content="[^"]*noindex/.test(readFileSync('out/404.html', 'utf8'))) problems.push('404 page can be indexed');

console.log(problems.length ? `${problems.join('\n')}\n${problems.length} problems` : `${pages.size} pages checked, no problems`);
process.exitCode = problems.length ? 1 : 0;
