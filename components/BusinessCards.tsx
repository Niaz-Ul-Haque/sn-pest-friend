import { BUSINESSES } from '@/content/business';
import type { Language } from '@/content/types';
import { keysOf } from '@/lib/quote';
import LinkCards from './LinkCards';

export default function BusinessCards({ language }: { language: Language }) {
  const cards = keysOf(BUSINESSES).map((business) => {
    const { name, cardText } = BUSINESSES[business].text[language];
    return { page: `business/${business}` as const, title: name, text: cardText };
  });
  return <LinkCards language={language} cards={cards} />;
}
