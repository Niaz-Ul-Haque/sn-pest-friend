import { COMMERCIAL_GUIDES } from '@/content/names';
import type { PageRef } from '@/content/slugs';
import { BUSINESS_TYPES, serviceFor } from './quote';

export function isCommercial(page: PageRef): boolean {
  return page.startsWith('commercial') || page.startsWith('business/') || COMMERCIAL_GUIDES.some((guide) => page === `guide/${guide}`);
}

export function quoteLink(page: PageRef): { to: PageRef; hash?: string } {
  if (!isCommercial(page)) return { to: 'quote', hash: serviceFor(page.replace('pest/', '')) };
  return { to: 'commercialQuote', hash: BUSINESS_TYPES.find((type) => page === `business/${type}`) };
}
