import FilterableList from '@/components/FilterableList';
import { AreaLinks, JumpLinks, PageHero, PestCards, TextSection } from '@/components/PageParts';
import PageShell from '@/components/PageShell';
import GuideCards from '@/components/GuideCards';
import { GUIDE_GROUPS, PEST_GROUPS } from '@/content/names';
import { INDEXES } from '@/content/pages/indexes';
import { AREA_SLUGS } from '@/content/slugs';
import type { AreaKey } from '@/content/slugs';
import type { Language } from '@/content/types';
import { UI } from '@/content/ui';
import { headingId } from '@/lib/format';
import { buildMetadata } from '@/lib/metadata';

const LISTS = {
  pests: (language: Language) => (
    <FilterableList label={UI[language].searchPests} results={UI[language].searchResults}>
      {PEST_GROUPS.map(({ title, pests }) => (
        <section key={title.en}>
          <h2>{title[language]}</h2>
          <PestCards language={language} pests={pests} />
        </section>
      ))}
    </FilterableList>
  ),
  areas: (language: Language) => <AreaLinks language={language} areas={Object.keys(AREA_SLUGS) as AreaKey[]} />,
  guides: (language: Language) => (
    <FilterableList label={UI[language].searchGuides} results={UI[language].searchResults}>
      <JumpLinks label={UI[language].pest.onThisPage} headings={GUIDE_GROUPS.map(({ title }) => title[language])} />
      {GUIDE_GROUPS.map(({ title, guides }) => (
        <section key={title.en} id={headingId(title[language])}>
          <h2>{title[language]}</h2>
          <GuideCards language={language} guides={guides} />
        </section>
      ))}
    </FilterableList>
  ),
};

export function indexPage(page: keyof typeof LISTS, language: Language) {
  const text = INDEXES[page][language];
  return {
    metadata: buildMetadata(language, page, text),
    Page: () => (
      <PageShell language={language} page={page} crumbs={[{ label: UI[language][page], page }]}>
        <PageHero language={language} page={page} heading={text.heading} summary={text.summary} />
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
