import { GUIDES } from '@/content/guides';
import { AREA_NAMES, PEST_NAMES } from '@/content/names';
import type { AreaKey, GuideKey, PageRef, PestKey } from '@/content/slugs';
import type { Language } from '@/content/types';
import { UI } from '@/content/ui';
import { whatsappLink } from './links';

function pageName(language: Language, page: PageRef): string | undefined {
  const [kind, key] = page.split('/');
  if (kind === 'pest') return PEST_NAMES[key as PestKey][language];
  if (kind === 'area') return AREA_NAMES[key as AreaKey][language];
  if (kind === 'guide') return GUIDES[key as GuideKey].text[language].heading;
}

export function whatsappFrom(language: Language, page: PageRef): string {
  const { general, commercial, cleaning, about } = UI[language].whatsappMessages;
  const name = pageName(language, page);
  if (name) return whatsappLink(about(name));
  return whatsappLink({ commercial, cleaning }[page as string] ?? general);
}
