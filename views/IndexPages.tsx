import FilterableList from '@/components/FilterableList';
import { AreaLinks, JumpLinks, PageHero, PestCards, TextSection } from '@/components/PageParts';
import PageShell from '@/components/PageShell';
import PestFinder from '@/components/PestFinder';
import { RichText } from '@/components/RichText';
import GuideCards from '@/components/GuideCards';
import { GUIDE_GROUPS, PEST_GROUPS } from '@/content/names';
import { FINDER, INDEXES } from '@/content/pages/indexes';
import { AREA_SLUGS } from '@/content/slugs';
import type { AreaKey, PestKey } from '@/content/slugs';
import { PEST_TRAITS } from '@/content/traits';
import type { Language } from '@/content/types';
import { UI } from '@/content/ui';
import { formatNumber, headingId, typeset } from '@/lib/format';
import { buildMetadata } from '@/lib/metadata';

function TraitLines({ language, pest }: { language: Language; pest: PestKey }) {
  const { sizeLabel, to, colourLabel, roomLabel, options } = FINDER[language];
  const { sizeMm, colours, rooms } = PEST_TRAITS[pest];
  const size = [...new Set(sizeMm)].map((millimetres) => formatNumber(language, millimetres)).join(` ${to} `);
  const line = (label: string, value: string) => <p>{typeset(language, `${label} ${value}`)}</p>;
  return (
    <>
      {line(sizeLabel, `${size} mm`)}
      {line(colourLabel, colours.map((colour) => options.colour[colour]).join(', ').toLowerCase())}
      {line(roomLabel, rooms.map((room) => options.room[room]).join(', ').toLowerCase())}
    </>
  );
}

const LISTS = {
  pests: (language: Language) => (
    <FilterableList label={UI[language].searchPests} results={UI[language].searchResults} none={<RichText language={language} text={UI[language].noPestFound} />}>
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
    <FilterableList label={UI[language].searchGuides} results={UI[language].searchResults} none={<RichText language={language} text={UI[language].noGuideFound} />}>
      <JumpLinks label={UI[language].onThisPage} headings={GUIDE_GROUPS.map(({ title }) => title[language])} />
      {GUIDE_GROUPS.map(({ title, guides }) => (
        <section key={title.en} id={headingId(title[language])}>
          <h2>{title[language]}</h2>
          <GuideCards language={language} guides={guides} />
        </section>
      ))}
    </FilterableList>
  ),
  identify: (language: Language) => (
    <PestFinder text={FINDER[language]} results={UI[language].searchResults} none={<RichText language={language} text={FINDER[language].none} />}>
      <h2>{FINDER[language].listHeading}</h2>
      <PestCards language={language} pests={PEST_GROUPS.flatMap(({ pests }) => pests)} detail={(pest) => <TraitLines language={language} pest={pest} />} />
    </PestFinder>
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
