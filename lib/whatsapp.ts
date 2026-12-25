import { GUIDES } from '@/content/guides';
import { AREA_NAMES, PEST_NAMES } from '@/content/names';
import type { AreaKey, GuideKey, PageRef, PestKey, TranslatedKey } from '@/content/slugs';
import { COMMON_UI, TRANSLATIONS } from '@/content/translations';
import type { Language, SiteLanguage } from '@/content/types';
import { UI } from '@/content/ui';
import { whatsappLink } from './links';
import { isAdded } from './locales';

function pageName(language: Language, page: PageRef): string | undefined {
  const [kind, key] = page.split('/');
  if (kind === 'pest') return PEST_NAMES[key as PestKey][language];
  if (kind === 'area') return AREA_NAMES[key as AreaKey][language];
  if (kind === 'guide') return GUIDES[key as GuideKey].text[language].heading;
}

export function whatsappFrom(language: SiteLanguage, page: PageRef): string {
  const { general, about } = COMMON_UI[language].whatsappMessages;
  if (isAdded(language)) {
    const { name } = TRANSLATIONS[language].pages[page as TranslatedKey];
    return whatsappLink(page === 'home' ? general : about(name, pageName('en', page) ?? UI.en.prices));
  }
  const name = pageName(language, page);
  if (name) return whatsappLink(about(name, name));
  return whatsappLink(page === 'commercial' || page === 'cleaning' ? UI[language].whatsappMessages[page] : general);
}
