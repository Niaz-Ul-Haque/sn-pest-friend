import type { PageRef } from '@/content/slugs';
import type { Language } from '@/content/types';
import { UI } from '@/content/ui';
import { pageName } from '@/lib/pageName';
import LocalLink from './LocalLink';

export default function RelatedLinks({ language, pages }: { language: Language; pages: PageRef[] }) {
  return (
    <section className="prose">
      <h2>{UI[language].related}</h2>
      <ul className="bullets">
        {pages.map((page) => <li key={page}><LocalLink language={language} to={page}>{pageName(language, page)}</LocalLink></li>)}
      </ul>
    </section>
  );
}
