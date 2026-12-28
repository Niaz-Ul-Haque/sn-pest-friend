import { GUIDES } from '@/content/guides';
import type { GuideKey } from '@/content/slugs';
import type { Language } from '@/content/types';
import LinkCards from './LinkCards';

export default function GuideCards({ language, guides }: { language: Language; guides: GuideKey[] }) {
  const cards = guides.map((guide) => {
    const { heading, cardText, description } = GUIDES[guide].text[language];
    return { page: `guide/${guide}` as const, title: heading, text: cardText, search: description };
  });
  return <LinkCards language={language} cards={cards} />;
}
