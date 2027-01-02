import { existsSync, globSync, readFileSync } from 'node:fs';
import { PHONE_LINK } from '../constants/contact.ts';
import { GUIDE_SLUGS, PEST_SLUGS, SECTION_SLUGS } from '../content/slugs.ts';
import { TRANSLATED_SOURCES } from '../content/sources.ts';
import type { SiteLanguage } from '../content/types.ts';
import { ADDED_LANGUAGES, LOCALES, coreLanguage, isAdded } from '../lib/locales.ts';
import { overlapBetween, proseProblems } from './copyRules.ts';

const SITE_URL = 'https://www.silvernestpestcontrol.com';
const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', '#x27': "'", nbsp: '\u00a0' };
const POISON_CONTROL_LINK = 'tel:+18004635060';
const MAX_AREA_OVERLAP = 0.12;
const MIN_WORDS = 80;
const LENGTHS = { title: [20, 60], description: [100, 158] };
const CHINESE_LENGTHS = { title: [10, 34], description: [45, 90] };
const OLD_PESTS = 'ants bed-bugs boxelder-bugs carpet-beetles centipedes cockroaches drain-flies earwigs fleas fruit-flies hornets house-flies mice mosquitoes moths rats silverfish spiders termites ticks wasps';
const OLD_PEST_FILES = 'ants bed-bugs cockroaches fleas flies mice mosquitoes moths rats spiders termites ticks wasps';
const RENAMED_PESTS: Record<string, keyof typeof PEST_SLUGS> = { moths: 'clothes-moths', flies: 'house-flies' };
const pestDirectory = `/${SECTION_SLUGS.pests.fr}/`;
const guideDirectory = `/${SECTION_SLUGS.guides.fr}/`;
const pestPage = (pest: string) => `${pestDirectory}${PEST_SLUGS[RENAMED_PESTS[pest] ?? pest as keyof typeof PEST_SLUGS].fr}/`;
const EXPECTED_REDIRECTS = {
  '/pests/': pestDirectory,
  '/quote-calculator/': `/${SECTION_SLUGS.quote.fr}/`,
  '/privacy-policy/': `/${SECTION_SLUGS.privacy.fr}/`,
  '/terms-of-service/': `/${SECTION_SLUGS.terms.fr}/`,
  ...Object.fromEntries(OLD_PESTS.split(' ').map((pest) => [`/pests/${pest}/`, pestPage(pest)])),
  ...Object.fromEntries(OLD_PEST_FILES.split(' ').map((pest) => [`/pests/${pest}.html`, pestPage(pest)])),
  ...Object.fromEntries(['/pests.html', '/pests/index.html', '/pests/beetles.html', '/pests/mites.html'].map((file) => [file, pestDirectory])),
  '/pests/bees.html': `${guideDirectory}${GUIDE_SLUGS['wasp-or-bee'].fr}/`,
  '/blog/': guideDirectory,
  '/blog/index.html': guideDirectory,
  '/blog/post.html': guideDirectory,
  '/index.html': '/',
  '/admin/index.html': '/',
  '/contact.html': `/${SECTION_SLUGS.contact.fr}/`,
  '/quote-calculator.html': `/${SECTION_SLUGS.quote.fr}/`,
  '/privacy-policy.html': `/${SECTION_SLUGS.privacy.fr}/`,
  '/terms-of-service.html': `/${SECTION_SLUGS.terms.fr}/`,
};

const officialUrls = (language: 'fr' | 'en') => new Set(TRANSLATED_SOURCES.filter(({ fr, en }) => fr.url !== en.url).map((page) => page[language].url));
const URLS_FOR_OTHER_LANGUAGE = { fr: officialUrls('en'), en: officialUrls('fr') };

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

const languageOf = (path: string): SiteLanguage => (['en', ...ADDED_LANGUAGES] as const).find((language) => path.startsWith(`/${language}/`)) ?? 'fr';
const homes = ['/', '/en/', ...ADDED_LANGUAGES.map((language) => `/${language}/`)];

const mainOf = (html = '') => /<main.*<\/main>/s.exec(html)?.[0] ?? '';

for (const path of pages.keys()) {
  const parent = path.replace(/[^/]+\/$/, '');
  const linkingHtml = homes.includes(parent) ? pages.get(parent) : mainOf(pages.get(parent));
  if (!linkingHtml?.includes(`href="${path}"`)) problems.push(`${path} is not linked from ${parent}`);
}

for (const [path, html] of pages) {
  const report = (problem: string) => problems.push(`${path} ${problem}`);
  const one = (name: string, pattern: RegExp) => {
    const values = all(html, pattern);
    if (values.length !== 1) report(`has ${values.length} ${name}`);
    return values[0] ?? '';
  };
  const language = languageOf(path);
  const limits = language === 'zh' ? CHINESE_LENGTHS : LENGTHS;
  const title = one('title', /<title>([^<]*)<\/title>/g);
  const description = one('description', /<meta name="description" content="([^"]*)"/g);
  one('h1', /<h1[^>]*>(.*?)<\/h1>/g);
  if (one('html lang', /<html lang="([^"]*)"/g) !== LOCALES[language]) report('wrong lang');
  if (language === 'ar' && !/<html [^>]*dir="rtl"/.test(html)) report('Arabic page is not right to left');
  if (one('canonical', /<link rel="canonical" href="([^"]*)"/g) !== SITE_URL + path) report('wrong canonical');
  for (const [kind, value] of Object.entries({ title, description })) {
    const [shortest, longest] = limits[kind as keyof typeof limits];
    if (value.length < shortest || value.length > longest) report(`${kind} length ${value.length}`);
    const other = seen[kind as keyof typeof seen].get(value);
    if (other) report(`same ${kind} as ${other}`);
    seen[kind as keyof typeof seen].set(value, path);
  }

  for (const [, locale, url] of html.matchAll(/<link rel="alternate" hrefLang="([^"]*)" href="([^"]*)"/g)) alternates.set(`${path} ${locale}`, url);
  for (const locale of ['fr-CA', 'en-CA', 'x-default']) if (!alternates.has(`${path} ${locale}`)) report(`no hreflang ${locale}`);
  for (const locale of Object.values(LOCALES)) {
    const version = alternates.get(`${path} ${locale}`)?.replace(SITE_URL, '');
    if (version && version !== path && !html.includes(`href="${version}"`)) report(`does not link to its ${locale} version`);
  }
  if (alternates.get(`${path} ${LOCALES[language]}`) !== SITE_URL + path) report('hreflang does not list itself');
  if (!isAdded(language) && SITE_URL + one('language switch', /<a href="([^"]*)" class="nav-link"[^>]*hrefLang/g) !== alternates.get(`${path} ${language === 'fr' ? 'en' : 'fr'}-CA`)) report('language switch opens another page');
  for (const link of all(mainOf(html), /href="(\/[^"]*\/)"/g)) if (languageOf(link) !== language && languageOf(link) !== coreLanguage(language)) report(`link to a page in the other language ${link}`);
  if (/<meta name="robots" content="[^"]*noindex/.test(html)) report('noindex');
  const shareImage = one('og:image', /<meta property="og:image" content="([^"]*)"/g);
  if (!existsSync(`out${shareImage.replace(SITE_URL, '')}`)) report(`missing share image ${shareImage}`);
  if (alternates.get(`${path} x-default`) !== alternates.get(`${path} fr-CA`)) report('x-default is not the French page');

  if (/<th[^>]*><\/th>/.test(html)) report('empty table heading');
  if (!html.includes(`href="${PHONE_LINK}"`)) report('no phone link');
  for (const link of all(html, /href="(tel:[^"]*)"/g)) if (link !== PHONE_LINK && link !== POISON_CONTROL_LINK) report(`other phone link ${link}`);
  for (const [image] of html.matchAll(/<img [^>]*>/g)) if (!/\salt="/.test(image)) report(`image without alt ${image.slice(0, 80)}`);
  if (/<figure[^>]*><img [^>]*\salt=""/.test(html)) report('photo without a description');
  const citedSources = all(/sources-list">(.*?)<\/ul>/s.exec(html)?.[1] ?? '', /href="([^"]*)"/g);
  if (new Set(citedSources).size !== citedSources.length) report('source listed twice');
  const ids = new Set(all(html, /\sid="([^"]*)"/g));
  if (ids.size !== all(html, /\sid="([^"]*)"/g).length) report('duplicate id');
  for (const target of all(html, /\s(?:href|src)="([^"]*)"/g)) {
    if (URLS_FOR_OTHER_LANGUAGE[coreLanguage(language)].has(target) && !target.startsWith('https://creativecommons.org/')) report(`official page in the other language ${target}`);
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
  const mainText = decode(mainOf(body).replace(/<[^>]+>/g, ' '));
  if ((mainText.match(/\p{Script=Han}|[^\s\p{Script=Han}]+/gu) ?? []).length < MIN_WORDS) report(`fewer than ${MIN_WORDS} words`);
  mainTexts.set(path, mainText);
}

for (const [key, url] of alternates) {
  const [path, locale] = key.split(' ');
  const target = url.replace(SITE_URL, '');
  if (!pages.has(target)) problems.push(`${path} hreflang ${locale} points to missing ${url}`);
  if (locale !== 'x-default' && !Object.values(LOCALES).map((code) => alternates.get(`${target} ${code}`)).includes(SITE_URL + path)) problems.push(`${path} hreflang ${locale} is not returned`);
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

for (const [entry] of readFileSync('out/sitemap.xml', 'utf8').matchAll(/<url>.*?<\/url>/gs)) if (!entry.includes('<lastmod>')) problems.push(`sitemap entry without a date ${entry.slice(0, 120)}`);

if (/noindex/i.test(readFileSync('out/_headers', 'utf8'))) problems.push('_headers sends noindex');
const redirects = readFileSync('out/_redirects', 'utf8').trim().split(/\r?\n/).map((line) => line.split(' ')).map(([source, destination, status]) => ({ source, destination, status })).filter(({ status }) => status !== '200');
for (const { source, destination, status } of redirects) {
  if (status !== '308') problems.push(`redirect from ${source} is temporary`);
  if (!pages.has(destination)) problems.push(`redirect to missing page ${destination}`);
  if (pages.has(source)) problems.push(`redirect hides page ${source}`);
}
for (const [source, destination] of Object.entries(EXPECTED_REDIRECTS)) {
  if (redirects.find((redirect) => redirect.source === source)?.destination !== destination) problems.push(`${source} does not redirect to ${destination}`);
}
const robots = existsSync('out/robots.txt') ? readFileSync('out/robots.txt', 'utf8') : '';
if (/^Disallow: *\S/im.test(robots) || !robots.includes(`Sitemap: ${SITE_URL}/sitemap.xml`)) problems.push('robots.txt blocks pages or does not list the sitemap');
for (const [home, html] of [['/', pages.get('/')], ['/en/', pages.get('/en/')]]) if (!html?.includes('"@type":"LocalBusiness"')) problems.push(`${home} has no LocalBusiness schema`);
if (!/<meta name="robots" content="[^"]*noindex/.test(readFileSync('out/404.html', 'utf8'))) problems.push('404 page can be indexed');

console.log(problems.length ? `${problems.join('\n')}\n${problems.length} problems` : `${pages.size} pages checked, no problems`);
process.exitCode = problems.length ? 1 : 0;
