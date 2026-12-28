import BusinessCards from '@/components/BusinessCards';
import Exterminator from '@/components/Exterminator';
import GuideCards from '@/components/GuideCards';
import LocalLink from '@/components/LocalLink';
import { FaqList, PageEnd, PageHero, PestFigure, Stats, TextSection } from '@/components/PageParts';
import PageShell from '@/components/PageShell';
import RelatedLinks from '@/components/RelatedLinks';
import Reviews from '@/components/Reviews';
import { BUSINESSES } from '@/content/business';
import { COMMERCIAL_GUIDES } from '@/content/names';
import { COMMERCIAL } from '@/content/pages/commercial';
import { BUSINESS_SLUGS } from '@/content/slugs';
import type { BusinessKey } from '@/content/slugs';
import type { Language } from '@/content/types';
import { UI } from '@/content/ui';
import { collectionRoute } from '@/lib/collectionRoute';
import { buildMetadata } from '@/lib/metadata';
import { serviceSchema } from '@/lib/schema';

export function commercialPage(language: Language) {
  const text = COMMERCIAL[language];
  const ui = UI[language];
  return {
    metadata: buildMetadata(language, 'commercial', text),
    Page: () => (
      <PageShell
        language={language}
        page="commercial"
        crumbs={[{ label: ui.commercial, page: 'commercial' }]}
        schema={[serviceSchema(language, 'commercial', { name: text.heading, description: text.description })]}
      >
        <PageHero language={language} page="commercial" heading={text.heading} summary={text.summary} figure={<Exterminator language={language} />}>
          <Stats stats={[ui.unitsInADay]} />
        </PageHero>
        <section className="band">
          <div className="container">
            <div className="section-intro"><h2>{ui.commercialServices}</h2></div>
            <BusinessCards language={language} />
            <p className="centered"><LocalLink language={language} to="commercialQuote" className="btn btn-primary">{ui.commercialQuote}</LocalLink></p>
          </div>
        </section>
        <div className="container narrow">
          {text.sections.map((section) => <TextSection key={section.heading} language={language} section={section} />)}
          <Reviews language={language} page="commercial" />
        </div>
        <section className="band tinted">
          <div className="container">
            <div className="section-intro"><h2>{ui.commercialGuides}</h2></div>
            <GuideCards language={language} guides={COMMERCIAL_GUIDES} />
          </div>
        </section>
        <div className="container narrow"><FaqList language={language} faqs={text.faqs} /></div>
      </PageShell>
    ),
  };
}

function BusinessPage({ language, business }: { language: Language; business: BusinessKey }) {
  const { text: texts, photo, related, sources, updated } = BUSINESSES[business];
  const text = texts[language];
  const page = `business/${business}` as const;
  return (
    <PageShell
      language={language}
      page={page}
      crumbs={[{ label: UI[language].commercial, page: 'commercial' }, { label: text.name, page }]}
      schema={[serviceSchema(language, page, { name: text.heading, description: text.description })]}
    >
      <PageHero language={language} page={page} heading={text.heading} summary={text.summary} figure={<PestFigure language={language} photo={photo} />} />
      <div className="container narrow">
        {text.sections.map((section) => <TextSection key={section.heading} language={language} section={section} />)}
        <FaqList language={language} faqs={text.faqs} />
        <PageEnd language={language} sources={sources} updated={updated}>
          <RelatedLinks language={language} pages={related} />
        </PageEnd>
      </div>
    </PageShell>
  );
}

export const businessRoute = collectionRoute<BusinessKey>({
  slugs: BUSINESS_SLUGS,
  pageRef: (business) => `business/${business}`,
  meta: (language, business) => BUSINESSES[business].text[language],
  render: (language, business) => <BusinessPage language={language} business={business} />,
});
