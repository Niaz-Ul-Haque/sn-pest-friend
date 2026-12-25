import { AREA_SLUGS, GUIDE_SLUGS, PEST_SLUGS, SECTION_SLUGS } from '../content/slugs.ts';
import type { SiteLanguage } from '../content/types.ts';
import { PRICES } from '../lib/quote.ts';

const PAGE_REFS = new Set([
  'whatsapp',
  ...Object.keys(SECTION_SLUGS),
  ...Object.keys(PEST_SLUGS).map((key) => `pest/${key}`),
  ...Object.keys(AREA_SLUGS).map((key) => `area/${key}`),
  ...Object.keys(GUIDE_SLUGS).map((key) => `guide/${key}`),
]);

const ANY_LANGUAGE: [RegExp, string][] = [
  [/[\u2013\u2014]|--/, 'dash used as punctuation'],
  [/[\u2018\u2019\u201c\u201d]/, 'curly quote'],
  [/(?![\u00a9\u00ae\u2122])\p{Extended_Pictographic}/u, 'emoji'],
  [/#1\b|\b100 ?%/, 'unprovable claim'],
  [/\*\*|<\/?[a-z]+>/, 'markup in text'],
];

const ENGLISH: [RegExp, string][] = [
  [/\b(delve|foster|leverag\w*|utiliz\w*|facilitat\w*|empower\w*|streamlin\w*|robust|cutting-edge|paradigm|game.changer|tapestry|realm|beacon|multifaceted|meticulous\w*|intricate|paramount|transformative|elevat(e|es|ing)|embark\w*|supercharg\w*|harness\w*|ever-evolving|crucial\w*|pivotal|vital|testament|vibrant|seamless\w*|comprehensive|nestled|boasts?|showcas\w*|underscor\w*|moreover|furthermore|additionally|notorious\w*)\b/i, 'banned word'],
  [/\b(it'?s worth noting|it is important to note|important to note|at the end of the day|when it comes to|at its core|in today'?s world|let'?s dive|in conclusion|ultimately|rest assured|look no further|peace of mind|here'?s the thing|the good news|the bad news|here'?s what)\b/i, 'filler phrase'],
  [/\b(best|premier|leading|top-rated|most trusted|world-class|guaranteed results)\s+(exterminator|pest control|company|service)/i, 'puffery'],
  [/\b(eco-?friendly|non-?toxic|green solution|(safe|harmless) (for|to|around) (kids|children|pets|your family|families))\b/i, 'claim not allowed for pesticides'],
  [/\b(experts (agree|say|recommend)|studies show|many experts|it is believed)\b/i, 'vague attribution'],
  [/\bnot (just|only|merely)\b.*\b(but|it'?s)\b/i, 'not X but Y'],
];

const FRENCH: [RegExp, string][] = [
  [/(^|[^\p{L}])(cruciale?s?|crucialement|primordiale?s?|incontournables?|optimiser|optimale?s?|exhaustifs?|exhaustives?|robustes?|de pointe(?!-)|n'hésitez pas|il est important de noter|il convient de|par ailleurs|en outre|de plus en plus|en conclusion|au cœur de|clé en main|tranquillité d'esprit|bonne nouvelle|mauvaise nouvelle|leader|haut de gamme|sur mesure|redoutables?)(?=$|[^\p{L}])/iu, 'banned word'],
  [/(^|[^\p{L}])(écologiques?|non toxiques?|sans danger pour|sécuritaires? pour|inoffensifs? pour)/iu, 'claim not allowed for pesticides'],
  [/(les experts (disent|recommandent|s'accordent)|des études montrent)/iu, 'vague attribution'],
  [/(^|[^\p{L}])non seulement(?=$|[^\p{L}])/iu, 'not X but Y'],
  [/ [?!;]/, 'space before ? ! or ;'],
  [/[^\s\d]:(?!\/\/)(?=\s|$)/, 'missing space before colon'],
  [/\d%|\d\$|\$\d/, 'missing space before % or $'],
  [/«\S|\S»/, 'missing space inside « »'],
  [/(^|[^\p{L}])(cafards?|rampants? nuisibles?|exterminateurs? professionnels?)(?=$|[^\p{L}])/iu, 'not Quebec usage'],
];

const SPANISH: [RegExp, string][] = [
  [/(^|[^\p{L}])(crucial(es)?|fundamental(es)?|vital(es)?|robust[oa]s?|integral(es)?|optimizar|además de ello|cabe destacar|es importante (señalar|destacar)|en conclusión|sin duda|no dude en|tranquilidad|de vanguardia|líder(es)?)(?=$|[^\p{L}])/iu, 'banned word'],
  [/(^|[^\p{L}])(ecológic[oa]s?|no tóxic[oa]s?|inofensiv[oa]s?|segur[oa]s? para (niños|mascotas|su familia))/iu, 'claim not allowed for pesticides'],
  [/(^|[^\p{L}])no solo(?=$|[^\p{L}])/iu, 'not X but Y'],
];

const LISTED_PRICES = new Set(Object.values(PRICES).flatMap((prices) => Object.values(prices)));
const QUOTED_PRICE = /(?:partir de|commence(?:nt)? à|dès|prix de départ(?: est de| de| :)|from|starts? at|starting price (?:is|of)) (?:\$(\d+)|(\d+)\s\$)/gi;

export function quotedPrices(prose: string): number[] {
  return [...prose.matchAll(QUOTED_PRICE)].map(([, before, after]) => Number(before ?? after));
}

const RULES: Record<SiteLanguage, [RegExp, string][]> = { fr: FRENCH, en: ENGLISH, es: SPANISH, ar: [], zh: [] };

export function proseProblems(language: SiteLanguage, prose: string): string[] {
  const brokenRules = [...ANY_LANGUAGE, ...RULES[language]].flatMap(([pattern, reason]) => {
    const match = pattern.exec(prose);
    return match ? [`${reason} "${prose.slice(Math.max(0, match.index - 25), match.index + match[0].length + 25).trim()}"`] : [];
  });
  const stalePrices = quotedPrices(prose).filter((price) => !LISTED_PRICES.has(price)).map((price) => `$${price} is not in lib/quote.ts`);
  return [...brokenRules, ...stalePrices];
}

export function overlapBetween(first: string, second: string): number {
  const phrases = (text: string) => {
    const words = text.toLowerCase().match(/[\p{L}\d]+/gu) ?? [];
    return new Set(words.slice(4).map((_, index) => words.slice(index, index + 5).join(' ')));
  };
  const [smaller, larger] = [phrases(first), phrases(second)].sort((a, b) => a.size - b.size);
  return [...smaller].filter((phrase) => larger.has(phrase)).length / smaller.size;
}

type Path = string[];

export function* textsIn(value: unknown, path: Path = []): Generator<[Path, string]> {
  if (typeof value === 'string') yield [path, value];
  else if (value && typeof value === 'object') for (const [key, child] of Object.entries(value)) yield* textsIn(child, [...path, key]);
}

function shapeOf(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(shapeOf);
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([key, child]) => [key, shapeOf(child)]));
  return typeof value;
}

const LENGTHS: Record<string, [number, number]> = { title: [25, 60], description: [110, 158] };

export function problemsIn(content: unknown, addedLanguage?: SiteLanguage): string[] {
  const problems: string[] = [];
  for (const [path, text] of textsIn(content)) {
    if (path.includes('sources') || /At$|^(published|updated|photo|url)$/.test(path.at(-1) ?? '')) continue;
    const at = path.join('.');
    const report = (reason: string, found: string) => problems.push(`${at}: ${reason} "${found.trim()}"`);
    const isQuote = path.includes('reviews');
    const language = addedLanguage ?? (path.includes('fr') ? 'fr' : 'en');
    if (!isQuote) problems.push(...proseProblems(language, text.replace(/\]\([^)]*\)/g, ']')).map((problem) => `${at}: ${problem}`));
    for (const [, target] of text.matchAll(/\]\(([^)]*)\)/g)) {
      if (!/^(https:\/\/|mailto:|tel:)/.test(target) && !PAGE_REFS.has(target)) report('unknown link', target);
    }
    const isPageMeta = path.length <= 3 && ['fr', 'en'].includes(path.at(-2) ?? '');
    const limits = isPageMeta && LENGTHS[path.at(-1) ?? ''];
    if (limits && (text.length < limits[0] || text.length > limits[1])) report(`length ${text.length}, allowed ${limits.join(' to ')}`, text);
  }
  return [...problems, ...languageMismatches(content)];
}

function languageMismatches(value: unknown, path = ''): string[] {
  if (!value || typeof value !== 'object') return [];
  const { fr, en } = value as Record<string, unknown>;
  if (fr && en) return JSON.stringify(shapeOf(fr)) === JSON.stringify(shapeOf(en)) ? [] : [`${path || 'root'}: French and English do not have the same structure`];
  return Object.entries(value).flatMap(([key, child]) => languageMismatches(child, `${path}.${key}`));
}
