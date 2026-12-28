import type { PageRef, TranslatedKey } from '@/content/slugs';
import { COMMON_UI, TRANSLATIONS } from '@/content/translations';
import type { SiteLanguage } from '@/content/types';
import { UI } from '@/content/ui';
import { whatsappLink } from './links';
import { isAdded } from './locales';
import { pageName } from './pageName';

export function whatsappFrom(language: SiteLanguage, page: PageRef): string {
  const { general, about } = COMMON_UI[language].whatsappMessages;
  if (isAdded(language)) {
    const { name } = TRANSLATIONS[language].pages[page as TranslatedKey];
    return whatsappLink(page === 'home' ? general : about(name, pageName('en', page)));
  }
  if (page.includes('/')) {
    const name = pageName(language, page);
    return whatsappLink(about(name, name));
  }
  const { commercial, cleaning } = UI[language].whatsappMessages;
  if (page.startsWith('commercial')) return whatsappLink(commercial);
  return whatsappLink(page === 'cleaning' ? cleaning : general);
}
