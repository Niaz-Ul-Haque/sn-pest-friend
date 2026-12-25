import type { ReactNode } from 'react';
import { GOOGLE_PROFILE } from '@/constants/contact';
import { AREA_NAMES, PEST_NAMES } from '@/content/names';
import { PEST_PHOTOS } from '@/content/photos';
import type { AreaKey, PestKey } from '@/content/slugs';
import type { Card, Fact, Faq, Language, RichString, Section, Source, WithLanguage } from '@/content/types';
import { TRANSLATED_SOURCES } from '@/content/sources';
import { UI } from '@/content/ui';
import { formatDate, formatPrice, formatRating, headingId, typeset } from '@/lib/format';
import { licenseLink } from '@/lib/links';
import { PRICES } from '@/lib/quote';
import type { ServiceId } from '@/lib/quote';
import ContactActions from './ContactActions';
import { ChevronDownIcon, StarIcon } from './icons';
import LocalLink from './LocalLink';
import { Blocks, RichText } from './RichText';

export function startingPrice(pest: PestKey): number | undefined {
  return PRICES.apartment[pest as ServiceId];
}

export function PriceFrom({ language, pest, short }: WithLanguage & { pest: PestKey; short?: boolean }) {
  const ui = UI[language];
  const price = startingPrice(pest);
  if (!price) return ui.priceByPhone;
  const amount = formatPrice(language, price);
  return short ? `${ui.fromShort} ${amount}` : `${ui.from} ${amount}, ${ui.taxesIncluded}`;
}

export function GoogleRating({ language }: WithLanguage) {
  return (
    <a href={GOOGLE_PROFILE.url} className="rating"><StarIcon size={18} />{UI[language].googleRating(formatRating(language, GOOGLE_PROFILE.rating), GOOGLE_PROFILE.reviewCount)}</a>
  );
}

const PHOTO_SIZES = {
  thumbnail: '64px',
  card: '(max-width: 640px) 100vw, 400px',
  hero: '(max-width: 992px) 100vw, 600px',
};

export function PestPhoto({ pest, alt, size }: { pest: PestKey; alt: string; size: keyof typeof PHOTO_SIZES }) {
  const source = (suffix = '') => `/images/pests/${pest}${suffix}.webp`;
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

export function PestFigure({ language, pest, caption }: WithLanguage & { pest: PestKey; caption?: string }) {
  const { alt, credit } = PEST_PHOTOS[pest];
  const licenseUrl = licenseLink(credit.license);
  return (
    <figure className="figure">
      <PestPhoto pest={pest} alt={typeset(language, alt[language])} size="hero" />
      <figcaption>
        {caption && <>{typeset(language, caption)} </>}
        <small>
          {UI[language].photo} <a href={credit.url}>{credit.author}</a>, {licenseUrl ? <a href={licenseUrl}>{credit.license}</a> : UI[language].publicDomain}
        </small>
      </figcaption>
    </figure>
  );
}

interface PageHeroProps extends WithLanguage {
  heading: string;
  summary: RichString;
  figure?: ReactNode;
  children?: ReactNode;
}

export function PageHero({ language, heading, summary, figure, children }: PageHeroProps) {
  return (
    <header className="page-hero">
      <div className={figure ? 'container hero-grid' : 'container narrow'}>
        <div>
          <h1>{typeset(language, heading)}</h1>
          <p className="lead"><RichText language={language} text={summary} /></p>
          {children}
          <ContactActions language={language} />
          <GoogleRating language={language} />
        </div>
        {figure}
      </div>
    </header>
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

export function TextSection({ language, section }: WithLanguage & { section: Section }) {
  return (
    <section className="prose" id={headingId(section.heading)}>
      <h2>{typeset(language, section.heading)}</h2>
      <Blocks language={language} blocks={section.blocks} />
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

export function FaqList({ language, faqs }: WithLanguage & { faqs: Faq[] }) {
  const title = UI[language].faq;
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

export function PestCards({ language, pests }: WithLanguage & { pests: PestKey[] }) {
  return (
    <ul className="pest-grid">
      {pests.map((pest) => (
        <li key={pest} className="pest-card">
          <PestPhoto pest={pest} alt="" size="card" />
          <div>
            <h3><LocalLink language={language} to={`pest/${pest}`}>{PEST_NAMES[pest][language]}</LocalLink></h3>
            <p><PriceFrom language={language} pest={pest} /></p>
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

export function PageEnd({ language, sources, updated, children }: WithLanguage & { sources: Source[]; updated: string; children?: ReactNode }) {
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
      <p className="updated">{ui.updated} <time dateTime={updated}>{formatDate(language, updated)}</time></p>
    </div>
  );
}

