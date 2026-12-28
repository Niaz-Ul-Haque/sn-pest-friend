import type { AreaKey, PageRef, PestKey, PhotoKey } from './slugs';

export type Language = 'fr' | 'en';
export type AddedLanguage = 'es' | 'ar' | 'zh';
export type SiteLanguage = Language | AddedLanguage;
export type Localized<T = string> = Record<Language, T>;

/** Strings may contain links: [label](pest/rats), [label](guide/bed-bug-bites), [label](prices), [label](whatsapp) or [label](https://...). */
export type RichString = string;

export type Block =
  | RichString
  | { list: RichString[] }
  | { steps: RichString[] }
  | { checklist: RichString[] }
  | { letter: string; writtenIn?: Language }
  | { bars: { caption: string; head: [string, string]; rows: [RichString, number][] } }
  | { table: { caption: string; head: string[]; rows: RichString[][] } };

export interface Section {
  heading: string;
  blocks: Block[];
}

export interface Card {
  title: string;
  text: RichString;
}

export interface Fact {
  label: string;
  value: string;
}

export interface Faq {
  question: string;
  answer: RichString;
}

export interface Source {
  label: string;
  url: string;
}

export interface PageMeta {
  title: string;
  description: string;
}

export interface PageText extends PageMeta {
  heading: string;
  summary: RichString;
  sections: Section[];
  faqs: Faq[];
}

export interface Photo {
  alt: Localized;
  credit: { author: string; license: string; url: string };
}

export interface PestText extends PageMeta {
  heading: string;
  summary: RichString;
  imageCaption: string;
  facts: Fact[];
  signs: Card[];
  actNow: RichString[];
  treatmentHeading?: string;
  treatment: Block[];
  identification: Block[];
  lifecycle: Card[];
  hidingPlaces: RichString[];
  health: Block[];
  prevention: Card[];
  extraSections: Section[];
  faqs: Faq[];
}

export interface Pest {
  updated: string;
  related: PageRef[];
  sources: Source[];
  text: Localized<PestText>;
}

export interface AreaText extends PageText {
  facts: Fact[];
}

export interface Area {
  updated: string;
  pests: PestKey[];
  nearby: AreaKey[];
  sources: Source[];
  text: Localized<AreaText>;
}

export interface BusinessText extends PageText {
  name: string;
  cardText: string;
}

export interface Business {
  updated: string;
  photo: PhotoKey;
  related: PageRef[];
  sources: Source[];
  text: Localized<BusinessText>;
}

export interface GuideText extends PageText {
  cardText: string;
}

export interface Dataset {
  basedOn: string;
  period: string;
  name: Localized;
  description: Localized;
  variables: Localized<string[]>;
}

export interface Guide {
  dataset?: Dataset;
  published: string;
  updated: string;
  photo: PhotoKey;
  related: PageRef[];
  sources: Source[];
  text: Localized<GuideText>;
}

export interface WithLanguage<Any extends SiteLanguage = Language> {
  language: Any;
}
