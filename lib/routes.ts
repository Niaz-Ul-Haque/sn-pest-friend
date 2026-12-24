import { AREA_SLUGS, GUIDE_SLUGS, PEST_SLUGS, SECTION_SLUGS } from '@/content/slugs';
import type { PageRef, SectionKey } from '@/content/slugs';
import type { Language, Localized } from '@/content/types';

export const SITE_URL = 'https://www.silvernestpestcontrol.com';
export const LANGUAGES: Language[] = ['fr', 'en'];
export const LOCALES: Localized = { fr: 'fr-CA', en: 'en-CA' };

const COLLECTIONS: Record<string, { section: SectionKey; slugs: Record<string, Localized> }> = {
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

export function pathTo(language: Language, page: PageRef): string {
  const [name, key] = page.split('/');
  const collection = key ? COLLECTIONS[name] : undefined;
  const slug = collection?.slugs[key]?.[language];
  const section = SECTION_SLUGS[(collection?.section ?? name) as SectionKey]?.[language];
  if (section === undefined || (key && !slug)) throw new Error(`Unknown page reference: ${page}`);
  return `/${[language === 'en' ? 'en' : '', section, slug].filter(Boolean).join('/')}/`.replace('//', '/');
}

export function urlTo(language: Language, page: PageRef): string {
  return SITE_URL + pathTo(language, page);
}

export function keyFromSlug<Key extends string>(slugs: Record<Key, Localized>, language: Language, slug: string): Key {
  const key = (Object.keys(slugs) as Key[]).find((candidate) => slugs[candidate][language] === slug);
  if (!key) throw new Error(`Unknown ${language} slug: ${slug}`);
  return key;
}
