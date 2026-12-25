import { DataDownload, FaqList, JumpLinks, PageEnd, PageHero, PestFigure, TextSection, UpdatedLine } from '@/components/PageParts';
import PageShell from '@/components/PageShell';
import RelatedLinks from '@/components/RelatedLinks';
import { GUIDES } from '@/content/guides';
import { GUIDE_SLUGS } from '@/content/slugs';
import type { GuideKey } from '@/content/slugs';
import type { Language } from '@/content/types';
import { UI } from '@/content/ui';
import { collectionRoute } from '@/lib/collectionRoute';
import { articleSchema, datasetSchema } from '@/lib/schema';

const WILDLIFE_GUIDES: GuideKey[] = ['squirrels-in-attic', 'raccoons', 'skunk-under-shed', 'bat-in-house', 'pigeons-on-balcony'];

function GuidePage({ language, guide }: { language: Language; guide: GuideKey }) {
  const { text: texts, photo, related, sources, published, updated, dataset } = GUIDES[guide];
  const text = texts[language];
  const ui = UI[language];
  const page = `guide/${guide}` as const;
  const dataFile = `/data/${guide}.csv`;
  const firstDataSection = text.sections.find(({ blocks }) => blocks.some((block) => typeof block !== 'string' && 'bars' in block));

  return (
    <PageShell
      language={language}
      page={page}
      crumbs={[{ label: ui.guides, page: 'guides' }, { label: text.heading, page }]}
      schema={[
        articleSchema(language, page, { headline: text.heading, description: text.description, image: `/images/pests/${photo}.webp`, published, updated }),
        ...(dataset ? [datasetSchema(language, page, dataFile, dataset)] : []),
      ]}
    >
      <article>
        <PageHero
          language={language}
          page={page}
          heading={text.heading}
          summary={text.summary}
          figure={<PestFigure language={language} photo={photo} />}
          sells={!WILDLIFE_GUIDES.includes(guide)}
        >
          <UpdatedLine language={language} updated={updated} signed />
        </PageHero>
        <div className="container narrow">
          <JumpLinks label={ui.onThisPage} headings={text.sections.map(({ heading }) => heading)} />
          {text.sections.map((section) => (
            <TextSection key={section.heading} language={language} section={section}>
              {dataset && section === firstDataSection && <DataDownload language={language} file={dataFile} dataset={dataset} />}
            </TextSection>
          ))}
          <FaqList language={language} faqs={text.faqs} />
          <PageEnd language={language} sources={sources}>
            <RelatedLinks language={language} pages={related} />
          </PageEnd>
        </div>
      </article>
    </PageShell>
  );
}

export const guideRoute = collectionRoute<GuideKey>({
  slugs: GUIDE_SLUGS,
  pageRef: (guide) => `guide/${guide}`,
  meta: (language, guide) => GUIDES[guide].text[language],
  render: (language, guide) => <GuidePage language={language} guide={guide} />,
  type: 'article',
});
