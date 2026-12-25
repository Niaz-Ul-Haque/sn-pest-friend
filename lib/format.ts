import type { Language, SiteLanguage } from '@/content/types';
import { LOCALES } from './locales';

export function formatPrice(language: Language, amount: number): string {
  return new Intl.NumberFormat(LOCALES[language], { style: 'currency', currency: 'CAD', maximumFractionDigits: 0 }).format(amount);
}

export function formatNumber(language: SiteLanguage, amount: number): string {
  return new Intl.NumberFormat(LOCALES[language]).format(amount);
}

export function formatRating(language: SiteLanguage, rating: number): string {
  return new Intl.NumberFormat(LOCALES[language], { minimumFractionDigits: 1 }).format(rating);
}

export function formatDate(language: Language, isoDate: string): string {
  return new Intl.DateTimeFormat(LOCALES[language], { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(isoDate));
}

export const LINK_PATTERN = /\[([^\]]+)\]\(([^)]+)\)/;

const NBSP = '\u00a0';

export function typeset(language: SiteLanguage, text: string): string {
  if (language !== 'fr') return text;
  return text.replace(/ ([:%$»])/g, `${NBSP}$1`).replace(/« /g, `«${NBSP}`).replace(/(\d) (?=(?:\d{3}\b|h\b|cm\b|mm\b|m\b|km\b|°C|kg\b|g\b))/g, `$1${NBSP}`);
}

export function headingId(heading: string): string {
  return heading.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');
}

export const formatPercent = (language: Language, ratio: number) => `${Math.round(ratio * 100)}${language === 'fr' ? ' %' : '%'}`;
