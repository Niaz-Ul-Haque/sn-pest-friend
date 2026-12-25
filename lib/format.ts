import type { Language } from '@/content/types';
import { LOCALES } from './locales';

export function formatPrice(language: Language, amount: number): string {
  return new Intl.NumberFormat(LOCALES[language], { style: 'currency', currency: 'CAD', maximumFractionDigits: 0 }).format(amount);
}

export function formatNumber(language: Language, amount: number): string {
  return new Intl.NumberFormat(LOCALES[language]).format(amount);
}

export function formatRating(language: Language, rating: number): string {
  return new Intl.NumberFormat(LOCALES[language], { minimumFractionDigits: 1 }).format(rating);
}

export function formatDate(language: Language, isoDate: string): string {
  return new Intl.DateTimeFormat(LOCALES[language], { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(isoDate));
}

export const LINK_PATTERN = /\[([^\]]+)\]\(([^)]+)\)/;

const NBSP = '\u00a0';

export function typeset(language: Language, text: string): string {
  if (language === 'en') return text;
  return text.replace(/ ([:%$»])/g, `${NBSP}$1`).replace(/« /g, `«${NBSP}`).replace(/(\d) (?=(?:\d{3}\b|h\b|cm\b|mm\b|m\b|km\b|°C|kg\b|g\b))/g, `$1${NBSP}`);
}

export function headingId(heading: string): string {
  return heading.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export const formatPercent = (language: Language, ratio: number) => `${Math.round(ratio * 100)}${language === 'fr' ? ' %' : '%'}`;
