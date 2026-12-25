import type { TranslatedKey } from '../slugs';
import type { Faq, PageMeta, RichString, Section } from '../types';

export interface CommonUi {
  skipToContent: string;
  mainNavigation: string;
  breadcrumbs: string;
  menu: string;
  languages: string;
  home: string;
  quote: string;
  call: string;
  whatsapp: string;
  whatsappMessages: { general: string; photo: string; about: (page: string, pageInEnglish: string) => string };
  emergency: string;
  emergencyLabel: string;
  quickContact: string;
  googleRating: (rating: string, reviewCount: number) => string;
  faq: string;
  onThisPage: string;
  photo: string;
  publicDomain: string;
  footerCta: { general: { title: string; text: string } };
  footerText: string;
  privacy: string;
  terms: string;
  accessibility: string;
  rights: string;
  backToTop: string;
  print: string;
  copyText: string;
  copied: string;
  copyFailed: string;
}

export interface TranslatedPage extends PageMeta {
  name: string;
  cardText: string;
  heading: string;
  summary: RichString;
  imageAlt: string;
  sections: Section[];
  faqs: Faq[];
}

export interface Translation {
  updated: string;
  topics: string;
  ui: CommonUi;
  pages: Record<TranslatedKey, TranslatedPage>;
}
