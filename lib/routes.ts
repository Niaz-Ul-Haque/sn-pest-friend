import { AREA_SLUGS, BUSINESS_SLUGS, GUIDE_SLUGS, PEST_SLUGS, SECTION_SLUGS, TRANSLATED_SLUGS } from '@/content/slugs';
import type { PageRef, SectionKey, TranslatedKey } from '@/content/slugs';
import type { Language, Localized, SiteLanguage } from '@/content/types';
import { ADDED_LANGUAGES, LANGUAGES, isAdded } from './locales';

export const SITE_URL = 'https://www.silvernestpestcontrol.com';

const COLLECTIONS: Record<string, { section: SectionKey; slugs: Record<string, Localized> }> = {
  business: { section: 'commercial', slugs: BUSINESS_SLUGS },
  pest: { section: 'pests', slugs: PEST_SLUGS },
  area: { section: 'areas', slugs: AREA_SLUGS },
  guide: { section: 'guides', slugs: GUIDE_SLUGS },
};

export const ALL_PAGES = [
  ...Object.keys(SECTION_SLUGS),
  ...Object.entries(COLLECTIONS).flatMap(([name, { slugs }]) => Object.keys(slugs).map((key) => `${name}/${key}`)),
] as PageRef[];

export function otherLanguage(language: Language): Language {
  return language === 'fr' ? 'en' : 'fr';
}

export const TRANSLATED_KEYS = Object.keys(TRANSLATED_SLUGS) as TranslatedKey[];
const isTranslated = (page: PageRef): page is TranslatedKey => page in TRANSLATED_SLUGS;

export const languagesOf = (page: PageRef): SiteLanguage[] => (isTranslated(page) ? [...LANGUAGES, ...ADDED_LANGUAGES] : LANGUAGES);

export function pathTo(language: SiteLanguage, page: PageRef): string {
  if (isAdded(language)) {
    if (!isTranslated(page)) return pathTo('en', page);
    const translatedSlug = TRANSLATED_SLUGS[page][language];
    return translatedSlug ? `/${language}/${translatedSlug}/` : `/${language}/`;
  }
  const [name, key] = page.split('/');
  const collection = key ? COLLECTIONS[name] : undefined;
  const slug = collection?.slugs[key]?.[language];
  const section = SECTION_SLUGS[(collection?.section ?? name) as SectionKey]?.[language];
  if (section === undefined || (key && !slug)) throw new Error(`Unknown page reference: ${page}`);
  return `/${[language === 'en' ? 'en' : '', section, slug].filter(Boolean).join('/')}/`.replace('//', '/');
}

export function urlTo(language: SiteLanguage, page: PageRef): string {
  return SITE_URL + pathTo(language, page);
}

export function keyFromSlug<Key extends string>(slugs: Record<Key, Localized>, language: Language, slug: string): Key {
  const key = (Object.keys(slugs) as Key[]).find((candidate) => slugs[candidate][language] === slug);
  if (!key) throw new Error(`Unknown ${language} slug: ${slug}`);
  return key;
}
