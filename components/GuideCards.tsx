import { GUIDES } from '@/content/guides';
import type { GuideKey } from '@/content/slugs';
import type { Language } from '@/content/types';
import LocalLink from './LocalLink';

export default function GuideCards({ language, guides }: { language: Language; guides: GuideKey[] }) {
  return (
    <ul className="card-grid">
      {guides.map((guide) => {
        const { heading, cardText, description } = GUIDES[guide].text[language];
        return (
          <li key={guide} className="card linked-card" data-search={description}>
            <h3><LocalLink language={language} to={`guide/${guide}`}>{heading}</LocalLink></h3>
            <p>{cardText}</p>
          </li>
        );
      })}
    </ul>
  );
}
