import { GUIDES } from '@/content/guides';
import { AREA_NAMES, PEST_NAMES } from '@/content/names';
import type { AreaKey, GuideKey, PageRef, PestKey, SectionKey } from '@/content/slugs';
import type { Language } from '@/content/types';
import { UI } from '@/content/ui';

export function pageName(language: Language, page: PageRef): string {
  const [kind, key] = page.split('/');
  if (kind === 'pest') return PEST_NAMES[key as PestKey][language];
  if (kind === 'area') return AREA_NAMES[key as AreaKey][language];
  if (kind === 'guide') return GUIDES[key as GuideKey].text[language].heading;
  return UI[language][kind as SectionKey];
}
