import { BUSINESSES } from '@/content/business';
import { GUIDES } from '@/content/guides';
import type { BusinessKey, GuideKey, PageRef, PhotoKey } from '@/content/slugs';

export function photoOf(page: PageRef): PhotoKey | undefined {
  const [kind, key] = page.split('/');
  if (kind === 'pest') return key as PhotoKey;
  if (kind === 'business') return BUSINESSES[key as BusinessKey].photo;
  if (kind === 'guide') return GUIDES[key as GuideKey].photo;
}
