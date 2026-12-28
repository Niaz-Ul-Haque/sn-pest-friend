import type { PageRef } from '@/content/slugs';
import type { Language } from '@/content/types';
import LocalLink from './LocalLink';

interface LinkCard {
  page: PageRef;
  title: string;
  text: string;
  search?: string;
}

export default function LinkCards({ language, cards }: { language: Language; cards: LinkCard[] }) {
  return (
    <ul className="card-grid">
      {cards.map(({ page, title, text, search }) => (
        <li key={page} className="card linked-card" data-search={search}>
          <h3><LocalLink language={language} to={page}>{title}</LocalLink></h3>
          <p>{text}</p>
        </li>
      ))}
    </ul>
  );
}
