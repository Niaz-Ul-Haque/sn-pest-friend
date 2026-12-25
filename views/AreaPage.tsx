import { AreaLinks, Facts, FaqList, PageEnd, PageHero, PestCards, PriceByWork, TextSection } from '@/components/PageParts';
import PageShell from '@/components/PageShell';
import Reviews from '@/components/Reviews';
import { AREAS } from '@/content/areas';
import { AREA_NAMES } from '@/content/names';
import { AREA_SLUGS } from '@/content/slugs';
import type { AreaKey } from '@/content/slugs';
import type { Language } from '@/content/types';
import { UI } from '@/content/ui';
import { collectionRoute } from '@/lib/collectionRoute';
import { serviceSchema } from '@/lib/schema';

function AreaPage({ language, area }: { language: Language; area: AreaKey }) {
  const { text: texts, pests, nearby, sources, updated } = AREAS[area];
  const text = texts[language];
  const ui = UI[language];
  const name = AREA_NAMES[area][language];
  const page = `area/${area}` as const;

  return (
    <PageShell
      language={language}
      page={page}
      crumbs={[{ label: ui.areas, page: 'areas' }, { label: name, page }]}
      schema={[serviceSchema(language, page, { name: text.heading, description: text.description, areaServed: name })]}
    >
      <PageHero language={language} page={page} heading={text.heading} summary={text.summary}>
        <PriceByWork language={language} />
      </PageHero>
      <div className="container narrow">
        <Facts language={language} facts={text.facts} />
        {text.sections.map((section) => <TextSection key={section.heading} language={language} section={section} />)}
        <section>
          <h2>{ui.area.pests}</h2>
          <PestCards language={language} pests={pests} />
        </section>
        <Reviews language={language} page={page} />
        <FaqList language={language} faqs={text.faqs} />
        <PageEnd language={language} sources={sources} updated={updated}>
          <section>
            <h2>{ui.area.nearby}</h2>
            <AreaLinks language={language} areas={nearby} />
          </section>
        </PageEnd>
      </div>
    </PageShell>
  );
}

export const areaRoute = collectionRoute<AreaKey>({
  slugs: AREA_SLUGS,
  pageRef: (area) => `area/${area}`,
  meta: (language, area) => AREAS[area].text[language],
  render: (language, area) => <AreaPage language={language} area={area} />,
});
