import ContactDetails from '@/components/ContactDetails';
import { PageHero, PriceByWork, TextSection } from '@/components/PageParts';
import PageShell from '@/components/PageShell';
import Reviews from '@/components/Reviews';
import { CONTACT } from '@/content/pages/company';
import type { Language } from '@/content/types';
import { UI } from '@/content/ui';
import { buildMetadata } from '@/lib/metadata';

export function contactPage(language: Language) {
  const text = CONTACT[language];
  return {
    metadata: buildMetadata(language, 'contact', text),
    Page: () => (
      <PageShell language={language} page="contact" crumbs={[{ label: UI[language].contact, page: 'contact' }]}>
        <PageHero language={language} page="contact" heading={text.heading} summary={text.summary}>
          <PriceByWork language={language} />
        </PageHero>
        <div className="container narrow listing">
          <ContactDetails language={language} />
          <Reviews language={language} page="contact" />
          <TextSection language={language} section={{ heading: text.photoTitle, blocks: [{ steps: text.photoSteps }] }} />
        </div>
      </PageShell>
    ),
  };
}
