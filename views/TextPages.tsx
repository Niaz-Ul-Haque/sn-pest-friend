import type { Metadata } from 'next';
import Exterminator from '@/components/Exterminator';
import { FaqList, PageEnd, PageHero, TextSection } from '@/components/PageParts';
import PageShell from '@/components/PageShell';
import Reviews from '@/components/Reviews';
import { CLEANING } from '@/content/pages/cleaning';
import { ABOUT } from '@/content/pages/company';
import { ACCESSIBILITY, PRIVACY, TERMS } from '@/content/pages/legal';
import type { LegalPage } from '@/content/pages/legal';
import { PRICES_PAGE } from '@/content/pages/prices';
import type { Language, Localized, PageText } from '@/content/types';
import { UI } from '@/content/ui';
import { buildMetadata } from '@/lib/metadata';
import { serviceSchema } from '@/lib/schema';

const SERVICE_PAGES: Record<'prices' | 'cleaning' | 'about', Localized<PageText>> = {
  prices: PRICES_PAGE, cleaning: CLEANING, about: ABOUT,
};
const LEGAL_PAGES: Record<'privacy' | 'terms' | 'accessibility', LegalPage> = { privacy: PRIVACY, terms: TERMS, accessibility: ACCESSIBILITY };

interface PageRoute {
  metadata: Metadata;
  Page: () => React.JSX.Element;
}

export function servicePage(page: keyof typeof SERVICE_PAGES, language: Language): PageRoute {
  const text = SERVICE_PAGES[page][language];
  const schema = page === 'cleaning' ? [serviceSchema(language, page, { name: text.heading, description: text.description })] : [];
  return {
    metadata: buildMetadata(language, page, text),
    Page: () => (
      <PageShell language={language} page={page} crumbs={[{ label: UI[language][page], page }]} schema={schema}>
        <PageHero language={language} page={page} heading={text.heading} summary={text.summary} figure={page === 'about' && <Exterminator language={language} />} />
        <div className="container narrow">
          {text.sections.map((section) => <TextSection key={section.heading} language={language} section={section} />)}
          <Reviews language={language} page={page} />
          <FaqList language={language} faqs={text.faqs} />
        </div>
      </PageShell>
    ),
  };
}

export function legalPage(page: keyof typeof LEGAL_PAGES, language: Language): PageRoute {
  const { text: texts, updated } = LEGAL_PAGES[page];
  const text = texts[language];
  return {
    metadata: buildMetadata(language, page, text),
    Page: () => (
      <PageShell language={language} page={page} crumbs={[{ label: UI[language][page], page }]}>
        <div className="container narrow legal">
          <h1>{text.heading}</h1>
          <p className="lead">{text.summary}</p>
          {text.sections.map((section) => <TextSection key={section.heading} language={language} section={section} />)}
          <PageEnd language={language} sources={[]} updated={updated} />
        </div>
      </PageShell>
    ),
  };
}
