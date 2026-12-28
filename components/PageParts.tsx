import type { ReactNode } from 'react';
import { BUSINESS_NAME, GOOGLE_PROFILE } from '@/constants/contact';
import { AREA_NAMES, PEST_NAMES } from '@/content/names';
import { PEST_PHOTOS } from '@/content/photos';
import type { AreaKey, PageRef, PestKey, PhotoKey } from '@/content/slugs';
import type { Card, Dataset, Fact, Faq, Language, RichString, Section, SiteLanguage, Source, WithLanguage } from '@/content/types';
import { TRANSLATED_SOURCES } from '@/content/sources';
import { COMMON_UI } from '@/content/translations';
import { UI } from '@/content/ui';
import { formatDate, formatRating, headingId, typeset } from '@/lib/format';
import { licenseLink } from '@/lib/links';
import { coreLanguage } from '@/lib/locales';
import ContactActions from './ContactActions';
import { ChevronDownIcon, StarIcon } from './icons';
import LocalLink from './LocalLink';
import { Blocks, RichText } from './RichText';

export function GoogleRating({ language }: WithLanguage<SiteLanguage>) {
  return (
    <a href={GOOGLE_PROFILE.url} className="rating"><StarIcon size={18} />{COMMON_UI[language].googleRating(formatRating(language, GOOGLE_PROFILE.rating), GOOGLE_PROFILE.reviewCount)}</a>
  );
}

const PHOTO_SIZES = {
  thumbnail: '64px',
  card: '(max-width: 640px) 100vw, 400px',
  hero: '(max-width: 992px) 100vw, 600px',
};

export function PestPhoto({ photo, alt, size }: { photo: PhotoKey; alt: string; size: keyof typeof PHOTO_SIZES }) {
  const source = (suffix = '') => `/images/pests/${photo}${suffix}.webp`;
  return (
    <img
      src={source(size === 'thumbnail' ? '-112' : '')}
      srcSet={size === 'thumbnail' ? undefined : `${source('-480')} 480w, ${source('-800')} 800w, ${source()} 1200w`}
      sizes={PHOTO_SIZES[size]}
      width={size === 'thumbnail' ? 112 : 1200}
      height={size === 'thumbnail' ? 112 : 800}
      alt={alt}
      loading={size === 'card' ? 'lazy' : 'eager'}
      decoding="async"
    />
  );
}

export function PestFigure({ language, photo, alt, caption }: WithLanguage<SiteLanguage> & { photo: PhotoKey; alt?: string; caption?: string }) {
  const { alt: photoAlt, credit } = PEST_PHOTOS[photo];
  const ui = COMMON_UI[language];
  const licenseUrl = licenseLink(credit.license);
  return (
    <figure className="figure">
      <PestPhoto photo={photo} alt={typeset(language, alt ?? photoAlt[coreLanguage(language)])} size="hero" />
      <figcaption>
        {caption && <>{typeset(language, caption)} </>}
        <small>
          {ui.photo} <a href={credit.url}>{credit.author}</a>, {licenseUrl ? <a href={licenseUrl}>{credit.license}</a> : ui.publicDomain}
        </small>
      </figcaption>
    </figure>
  );
}

interface PageHeroProps extends WithLanguage<SiteLanguage> {
  page: PageRef;
  heading: string;
  summary: RichString;
  figure?: ReactNode;
  sells?: boolean;
  children?: ReactNode;
}

export function PageHero({ language, page, heading, summary, figure, sells = true, children }: PageHeroProps) {
  return (
    <header className="page-hero">
      <div className={figure ? 'container hero-grid' : 'container narrow'}>
        <div>
          <h1>{typeset(language, heading)}</h1>
          <p className="lead"><RichText language={language} text={summary} /></p>
          {children}
          {sells && <ContactActions language={language} page={page} />}
          {sells && <GoogleRating language={language} />}
        </div>
        {figure}
      </div>
    </header>
  );
}

export function PriceByWork({ language }: WithLanguage) {
  const { priceByWork, howPriceIsSet } = UI[language];
  return (
    <p className="price-line">
      <strong>{priceByWork}</strong>{' '}
      <LocalLink language={language} to="prices">{howPriceIsSet}</LocalLink>
    </p>
  );
}

export function Facts({ language, facts }: WithLanguage & { facts: Fact[] }) {
  return (
    <dl className="facts">
      {facts.map(({ label, value }) => (
        <div key={label}><dt>{label}</dt><dd>{typeset(language, value)}</dd></div>
      ))}
    </dl>
  );
}

export interface Stat {
  value: string;
  label: string;
}

export function Stats({ stats }: { stats: Stat[] }) {
  return <dl className="stats">{stats.map(({ value, label }) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>;
}

export function Cards({ language, cards, tone }: WithLanguage & { cards: Card[]; tone?: 'warning' | 'tip' }) {
  return (
    <ul className="card-grid">
      {cards.map(({ title, text }) => (
        <li key={title} className={`card ${tone ?? ''}`}>
          <h3>{title}</h3>
          <p><RichText language={language} text={text} /></p>
        </li>
      ))}
    </ul>
  );
}

export function DataDownload({ language, file, dataset }: WithLanguage & { file: string; dataset: Dataset }) {
  const ui = UI[language];
  return (
    <>
      <p><a href={file} download>{ui.downloadData}</a></p>
      <p><RichText language={language} text={`${dataset.description[language]} ${ui.dataCredit(dataset.basedOn)}`} /></p>
    </>
  );
}

export function TextSection({ language, section, children }: WithLanguage<SiteLanguage> & { section: Section; children?: ReactNode }) {
  return (
    <section className="prose" id={headingId(section.heading)}>
      <h2>{typeset(language, section.heading)}</h2>
      <Blocks language={language} blocks={section.blocks} />
      {children}
    </section>
  );
}

export function JumpLinks({ headings, label }: { headings: string[]; label: string }) {
  return (
    <nav className="jump-links" aria-label={label}>
      <ul>{headings.map((heading) => <li key={heading}><a href={`#${headingId(heading)}`}>{heading}</a></li>)}</ul>
    </nav>
  );
}

export function FaqList({ language, faqs }: WithLanguage<SiteLanguage> & { faqs: Faq[] }) {
  const title = COMMON_UI[language].faq;
  return (
    <section className="prose" id={headingId(title)}>
      <h2>{title}</h2>
      {faqs.map(({ question, answer }) => (
        <details key={question} className="faq-item">
          <summary><h3>{typeset(language, question)}</h3><ChevronDownIcon /></summary>
          <p><RichText language={language} text={answer} /></p>
        </details>
      ))}
    </section>
  );
}

export function PestCards({ language, pests, detail }: WithLanguage & { pests: PestKey[]; detail?: (pest: PestKey) => ReactNode }) {
  return (
    <ul className="pest-grid">
      {pests.map((pest) => (
        <li key={pest} className="pest-card" data-pest={pest}>
          <PestPhoto photo={pest} alt="" size="card" />
          <div>
            <h3><LocalLink language={language} to={`pest/${pest}`}>{PEST_NAMES[pest][language]}</LocalLink></h3>
            {detail?.(pest)}
          </div>
        </li>
      ))}
    </ul>
  );
}

export function AreaLinks({ language, areas }: WithLanguage & { areas: AreaKey[] }) {
  return (
    <ul className="pill-links">
      {areas.map((area) => (
        <li key={area}><LocalLink language={language} to={`area/${area}`}>{AREA_NAMES[area][language]}</LocalLink></li>
      ))}
    </ul>
  );
}

function sourceIn(language: Language, source: Source): Source {
  return TRANSLATED_SOURCES.find(({ fr, en }) => source.url === fr.url || source.url === en.url)?.[language] ?? source;
}

export function UpdatedLine({ language, updated, signed }: WithLanguage & { updated: string; signed?: boolean }) {
  const ui = UI[language];
  return (
    <p className="updated">
      {signed ? <>{ui.by} <LocalLink language={language} to="about">{BUSINESS_NAME}</LocalLink>, {ui.updated.toLowerCase()}</> : ui.updated} <time dateTime={updated}>{formatDate(language, updated)}</time>
    </p>
  );
}

export function PageEnd({ language, sources, updated, children }: WithLanguage & { sources: Source[]; updated?: string; children?: ReactNode }) {
  const ui = UI[language];
  return (
    <div className="page-end">
      {children}
      {sources.length > 0 && (
        <section className="prose">
          <h2>{ui.sources}</h2>
          <ul className="bullets sources-list">{sources.map((source) => sourceIn(language, source)).map(({ label, url }) => <li key={url}><a href={url}>{label}</a></li>)}</ul>
        </section>
      )}
      {updated && <UpdatedLine language={language} updated={updated} />}
    </div>
  );
}

