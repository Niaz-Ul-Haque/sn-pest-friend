import type { PageRef } from '@/content/slugs';
import type { SiteLanguage, WithLanguage } from '@/content/types';
import { COMMON_UI } from '@/content/translations';
import { LANGUAGE_NAMES, LOCALES, isAdded } from '@/lib/locales';
import { languagesOf, pathTo } from '@/lib/routes';

const allLanguages = Object.keys(LANGUAGE_NAMES) as SiteLanguage[];

export default function LanguageLinks({ language, page, className = '' }: WithLanguage<SiteLanguage> & { page: PageRef; className?: string }) {
  const others = allLanguages.filter((other) => other !== language && (isAdded(language) || isAdded(other)));
  return (
    <ul className={`languages ${className}`} aria-label={COMMON_UI[language].languages}>
      {others.map((other) => (
        <li key={other}>
          <a href={pathTo(other, languagesOf(page).includes(other) ? page : 'home')} lang={LOCALES[other]} hrefLang={LOCALES[other]}>{LANGUAGE_NAMES[other]}</a>
        </li>
      ))}
    </ul>
  );
}
