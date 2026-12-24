import { AREA_NAMES, PEST_NAMES } from '@/content/names';
import { GUIDES } from '@/content/guides';
import type { AreaKey, GuideKey, PageRef, PestKey, SectionKey } from '@/content/slugs';
import type { Language } from '@/content/types';
import { UI } from '@/content/ui';
import LocalLink from './LocalLink';

function pageLabel(language: Language, page: PageRef): string {
  const [name, key] = page.split('/');
  if (name === 'pest') return PEST_NAMES[key as PestKey][language];
  if (name === 'area') return AREA_NAMES[key as AreaKey][language];
  if (name === 'guide') return GUIDES[key as GuideKey].text[language].heading;
  return UI[language][name as SectionKey];
}

export default function RelatedLinks({ language, pages }: { language: Language; pages: PageRef[] }) {
  return (
    <section className="prose">
      <h2>{UI[language].related}</h2>
      <ul className="bullets">
        {pages.map((page) => <li key={page}><LocalLink language={language} to={page}>{pageLabel(language, page)}</LocalLink></li>)}
      </ul>
    </section>
  );
}
