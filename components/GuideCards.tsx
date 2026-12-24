import { GUIDES } from '@/content/guides';
import type { GuideKey } from '@/content/slugs';
import type { Language } from '@/content/types';
import LocalLink from './LocalLink';

export default function GuideCards({ language, guides, level }: { language: Language; guides: GuideKey[]; level: 2 | 3 }) {
  const Heading = `h${level}` as const;
  return (
    <ul className="card-grid">
      {guides.map((guide) => {
        const { heading, cardText } = GUIDES[guide].text[language];
        return (
          <li key={guide} className="card linked-card">
            <Heading><LocalLink language={language} to={`guide/${guide}`}>{heading}</LocalLink></Heading>
            <p>{cardText}</p>
          </li>
        );
      })}
    </ul>
  );
}
