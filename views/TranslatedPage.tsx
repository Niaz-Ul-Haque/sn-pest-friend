import { FaqList, JumpLinks, PageHero, PestFigure, TextSection } from '@/components/PageParts';
import LocalLink from '@/components/LocalLink';
import PageShell from '@/components/PageShell';
import { TRANSLATED_SLUGS } from '@/content/slugs';
import type { TranslatedKey } from '@/content/slugs';
import { TRANSLATIONS } from '@/content/translations';
import type { AddedLanguage, WithLanguage } from '@/content/types';
import { ADDED_LANGUAGES } from '@/lib/locales';
import { buildMetadata } from '@/lib/metadata';
import { photoOf } from '@/lib/photos';
import { startingPrice } from '@/lib/quote';
import { TRANSLATED_KEYS } from '@/lib/routes';
import { serviceSchema, websiteSchema } from '@/lib/schema';

type TranslatedParams = { params: Promise<{ locale: string; slug?: string }> };

function TopicCards({ language }: WithLanguage<AddedLanguage>) {
  const { topics, pages } = TRANSLATIONS[language];
  return (
    <section>
      <h2>{topics}</h2>
      <ul className="card-grid">
        {TRANSLATED_KEYS.filter((page) => page !== 'home').map((page) => (
          <li key={page} className="card linked-card">
            <h3><LocalLink language={language} to={page}>{pages[page].name}</LocalLink></h3>
            <p>{pages[page].cardText}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function TranslatedPage({ language, page }: WithLanguage<AddedLanguage> & { page: TranslatedKey }) {
  const { ui, pages } = TRANSLATIONS[language];
  const text = pages[page];
  const photo = photoOf(page);
  const isHome = page === 'home';
  const priceFrom = startingPrice(page.replace('pest/', ''));
  const service = priceFrom && serviceSchema(language, page, { name: text.heading, description: text.description, priceFrom });

  return (
    <PageShell
      language={language}
      page={page}
      crumbs={isHome ? [] : [{ label: text.name, page }]}
      schema={[...(isHome ? [websiteSchema()] : []), ...(service ? [service] : [])]}
    >
      <article>
        <PageHero
          language={language}
          page={page}
          heading={text.heading}
          summary={text.summary}
          figure={photo && <PestFigure language={language} photo={photo} alt={text.imageAlt} />}
        />
        <div className="container narrow">
          {isHome ? <TopicCards language={language} /> : <JumpLinks label={ui.onThisPage} headings={text.sections.map(({ heading }) => heading)} />}
          {text.sections.map((section) => <TextSection key={section.heading} language={language} section={section} />)}
          <FaqList language={language} faqs={text.faqs} />
        </div>
      </article>
    </PageShell>
  );
}

async function pageFrom({ params }: TranslatedParams): Promise<{ language: AddedLanguage; page: TranslatedKey }> {
  const { locale, slug = '' } = await params;
  const language = locale as AddedLanguage;
  return { language, page: TRANSLATED_KEYS.find((key) => TRANSLATED_SLUGS[key][language] === slug)! };
}

export const translatedParams = () => ADDED_LANGUAGES.flatMap((locale) => (
  TRANSLATED_KEYS.filter((key) => key !== 'home').map((key) => ({ locale, slug: TRANSLATED_SLUGS[key][locale] }))
));

export async function translatedMetadata(props: TranslatedParams) {
  const { language, page } = await pageFrom(props);
  return buildMetadata(language, page, TRANSLATIONS[language].pages[page]);
}

export default async function TranslatedRoute(props: TranslatedParams) {
  return <TranslatedPage {...await pageFrom(props)} />;
}
