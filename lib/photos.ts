import { GUIDES } from '@/content/guides';
import type { GuideKey, PageRef, PhotoKey } from '@/content/slugs';

export function photoOf(page: PageRef): PhotoKey | undefined {
  const [kind, key] = page.split('/');
  if (kind === 'pest') return key as PhotoKey;
  if (kind === 'guide') return GUIDES[key as GuideKey].photo;
}
