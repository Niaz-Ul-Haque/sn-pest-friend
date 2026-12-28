import type { MetadataRoute } from 'next';
import { AREAS } from '@/content/areas';
import { BUSINESSES } from '@/content/business';
import { GUIDES } from '@/content/guides';
import { ACCESSIBILITY, PRIVACY, TERMS } from '@/content/pages/legal';
import { PESTS } from '@/content/pests';
import type { AreaKey, BusinessKey, GuideKey, PageRef, PestKey, SectionKey } from '@/content/slugs';
import { TRANSLATIONS } from '@/content/translations';
import { isAdded } from '@/lib/locales';
import { languageAlternates } from '@/lib/metadata';
import { photoOf } from '@/lib/photos';
import { ALL_PAGES, SITE_URL, languagesOf, urlTo } from '@/lib/routes';

export const dynamic = 'force-static';

const latestUpdate = (pages: Record<string, { updated: string }>) => Object.values(pages).map(({ updated }) => updated).sort().at(-1)!;

const SECTION_UPDATES: Record<SectionKey, string> = {
  home: latestUpdate({ ...PESTS, ...AREAS, ...GUIDES }),
  pests: latestUpdate(PESTS),
  areas: latestUpdate(AREAS),
  guides: latestUpdate(GUIDES),
  identify: '2026-12-25',
  prices: '2026-12-27',
  quote: '2026-12-27',
  contact: '2026-12-27',
  commercial: '2026-12-27',
  commercialQuote: '2026-12-27',
  cleaning: '2026-12-25',
  about: '2026-12-27',
  privacy: PRIVACY.updated,
  terms: TERMS.updated,
  accessibility: ACCESSIBILITY.updated,
};

function updatedOn(page: PageRef): string {
  const [name, key] = page.split('/');
  if (name === 'business') return BUSINESSES[key as BusinessKey].updated;
  if (name === 'pest') return PESTS[key as PestKey].updated;
  if (name === 'area') return AREAS[key as AreaKey].updated;
  if (name === 'guide') return GUIDES[key as GuideKey].updated;
  return SECTION_UPDATES[page as SectionKey];
}

export default function sitemap(): MetadataRoute.Sitemap {
  return ALL_PAGES.flatMap((page) => {
    const photo = photoOf(page);
    return languagesOf(page).map((language) => ({
      url: urlTo(language, page),
      lastModified: isAdded(language) ? TRANSLATIONS[language].updated : updatedOn(page),
      alternates: { languages: languageAlternates(page) },
      images: photo && [`${SITE_URL}/images/pests/${photo}.webp`],
    }));
  });
}
