import { Cards, Facts, FaqList, JumpLinks, PageEnd, PageHero, PestFigure, PriceFrom, AreaLinks, TextSection } from '@/components/PageParts';
import PageShell from '@/components/PageShell';
import RelatedLinks from '@/components/RelatedLinks';
import Reviews from '@/components/Reviews';
import { Blocks, RichList } from '@/components/RichText';
import LocalLink from '@/components/LocalLink';
import { guidesAbout } from '@/content/guides';
import { PEST_NAMES } from '@/content/names';
import { PESTS } from '@/content/pests';
import { AREA_SLUGS, PEST_SLUGS } from '@/content/slugs';
import type { AreaKey, PestKey } from '@/content/slugs';
import type { Language } from '@/content/types';
import { UI } from '@/content/ui';
import { collectionRoute } from '@/lib/collectionRoute';
import { headingId } from '@/lib/format';
import { startingPrice } from '@/lib/quote';
import { serviceSchema } from '@/lib/schema';

function PestPage({ language, pest }: { language: Language; pest: PestKey }) {
  const { text: texts, related, sources, updated } = PESTS[pest];
  const text = texts[language];
  const ui = UI[language];
  const labels = ui.pest;
  const treatmentHeading = text.treatmentHeading ?? labels.treatment;
  const name = PEST_NAMES[pest][language];
  const page = `pest/${pest}` as const;

  return (
    <PageShell
      language={language}
      page={page}
      crumbs={[{ label: ui.pests, page: 'pests' }, { label: name, page }]}
      schema={[serviceSchema(language, page, { name: text.heading, description: text.description, priceFrom: startingPrice(pest) })]}
    >
      <article>
        <PageHero
          language={language}
          page={page}
          heading={text.heading}
          summary={text.summary}
          figure={<PestFigure language={language} photo={pest} caption={text.imageCaption} />}
        >
          <p className="price-line">
            <strong><PriceFrom language={language} pest={pest} /></strong>{' '}
            <LocalLink language={language} to="prices">{ui.prices}</LocalLink>
          </p>
        </PageHero>
        <div className="container narrow">
          <JumpLinks label={labels.onThisPage} headings={[labels.actNow, labels.signs, treatmentHeading, labels.identification, labels.prevention, ui.faq]} />
          <Facts language={language} facts={text.facts} />
          <section className="prose" id={headingId(labels.actNow)}>
            <h2>{labels.actNow}</h2>
            <RichList language={language} items={text.actNow} ordered />
          </section>
          <section id={headingId(labels.signs)}>
            <h2>{labels.signs}</h2>
            <Cards language={language} cards={text.signs} tone="warning" />
          </section>
          <TextSection language={language} section={{ heading: treatmentHeading, blocks: text.treatment }} />
          <TextSection language={language} section={{ heading: labels.identification, blocks: text.identification }} />
          {text.extraSections.map((section) => <TextSection key={section.heading} language={language} section={section} />)}
          <section className="prose" id={headingId(labels.hidingPlaces)}>
            <h2>{labels.hidingPlaces}</h2>
            <RichList language={language} items={text.hidingPlaces} />
          </section>
          <section id={headingId(labels.lifecycle)}>
            <h2>{labels.lifecycle}</h2>
            <Cards language={language} cards={text.lifecycle} />
          </section>
          <section className="prose" id={headingId(labels.health)}>
            <h2>{labels.health}</h2>
            <Blocks language={language} blocks={text.health} />
          </section>
          <section id={headingId(labels.prevention)}>
            <h2>{labels.prevention}</h2>
            <Cards language={language} cards={text.prevention} tone="tip" />
          </section>
          <Reviews language={language} page={page} />
          <FaqList language={language} faqs={text.faqs} />
          <PageEnd language={language} sources={sources} updated={updated}>
            <RelatedLinks language={language} pages={[...new Set([...related, ...guidesAbout(pest).map((guide) => `guide/${guide}` as const)])]} />
            <section>
              <h2>{labels.nearYou}</h2>
              <AreaLinks language={language} areas={Object.keys(AREA_SLUGS) as AreaKey[]} />
            </section>
          </PageEnd>
        </div>
      </article>
    </PageShell>
  );
}

export const pestRoute = collectionRoute<PestKey>({
  slugs: PEST_SLUGS,
  pageRef: (pest) => `pest/${pest}`,
  meta: (language, pest) => PESTS[pest].text[language],
  render: (language, pest) => <PestPage language={language} pest={pest} />,
});
