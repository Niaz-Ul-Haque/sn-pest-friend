import { AreaLinks, PageHero, PestCards, TextSection } from '@/components/PageParts';
import PageShell from '@/components/PageShell';
import GuideCards from '@/components/GuideCards';
import { PEST_GROUPS } from '@/content/names';
import { INDEXES } from '@/content/pages/indexes';
import { AREA_SLUGS, GUIDE_SLUGS } from '@/content/slugs';
import type { AreaKey, GuideKey } from '@/content/slugs';
import type { Language } from '@/content/types';
import { UI } from '@/content/ui';
import { buildMetadata } from '@/lib/metadata';

const LISTS = {
  pests: (language: Language) => PEST_GROUPS.map(({ title, pests }) => (
    <section key={title.en}>
      <h2>{title[language]}</h2>
      <PestCards language={language} pests={pests} />
    </section>
  )),
  areas: (language: Language) => <AreaLinks language={language} areas={Object.keys(AREA_SLUGS) as AreaKey[]} />,
  guides: (language: Language) => <GuideCards language={language} guides={Object.keys(GUIDE_SLUGS) as GuideKey[]} level={2} />,
};

export function indexPage(page: keyof typeof LISTS, language: Language) {
  const text = INDEXES[page][language];
  return {
    metadata: buildMetadata(language, page, text),
    Page: () => (
      <PageShell language={language} page={page} crumbs={[{ label: UI[language][page], page }]}>
        <PageHero language={language} heading={text.heading} summary={text.summary} />
        <div className={text.sections ? 'container narrow listing' : 'container listing'}>{LISTS[page](language)}</div>
        {text.sections && (
          <div className="container narrow">
            {text.sections.map((section) => <TextSection key={section.heading} language={language} section={section} />)}
          </div>
        )}
      </PageShell>
    ),
  };
}
