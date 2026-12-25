import type { MetadataRoute } from 'next';
import { AREAS } from '@/content/areas';
import { GUIDES } from '@/content/guides';
import { ACCESSIBILITY, PRIVACY, TERMS } from '@/content/pages/legal';
import { PESTS } from '@/content/pests';
import type { AreaKey, GuideKey, PageRef, PestKey, PhotoKey, SectionKey } from '@/content/slugs';
import { languageAlternates } from '@/lib/metadata';
import { ALL_PAGES, LANGUAGES, SITE_URL, urlTo } from '@/lib/routes';

export const dynamic = 'force-static';

const latestUpdate = (pages: Record<string, { updated: string }>) => Object.values(pages).map(({ updated }) => updated).sort().at(-1)!;

const SECTION_UPDATES: Record<SectionKey, string> = {
  home: latestUpdate({ ...PESTS, ...AREAS, ...GUIDES }),
  pests: latestUpdate(PESTS),
  areas: latestUpdate(AREAS),
  guides: latestUpdate(GUIDES),
  prices: '2026-12-25',
  quote: '2026-12-25',
  contact: '2026-12-25',
  commercial: '2026-12-25',
  cleaning: '2026-12-25',
  about: '2026-12-25',
  privacy: PRIVACY.updated,
  terms: TERMS.updated,
  accessibility: ACCESSIBILITY.updated,
};

function pageDetails(page: PageRef): { updated: string; photo?: PhotoKey } {
  const [name, key] = page.split('/');
  if (name === 'pest') return { updated: PESTS[key as PestKey].updated, photo: key as PestKey };
  if (name === 'area') return AREAS[key as AreaKey];
  if (name === 'guide') return GUIDES[key as GuideKey];
  return { updated: SECTION_UPDATES[page as SectionKey] };
}

export default function sitemap(): MetadataRoute.Sitemap {
  return ALL_PAGES.flatMap((page) => {
    const { updated, photo } = pageDetails(page);
    return LANGUAGES.map((language) => ({
      url: urlTo(language, page),
      lastModified: updated,
      alternates: { languages: languageAlternates(page) },
      images: photo && [`${SITE_URL}/images/pests/${photo}.webp`],
    }));
  });
}
