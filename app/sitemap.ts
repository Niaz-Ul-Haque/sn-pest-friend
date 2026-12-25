import type { MetadataRoute } from 'next';
import { AREAS } from '@/content/areas';
import { GUIDES } from '@/content/guides';
import { ACCESSIBILITY, PRIVACY, TERMS } from '@/content/pages/legal';
import { PESTS } from '@/content/pests';
import type { AreaKey, GuideKey, PageRef, PestKey } from '@/content/slugs';
import { languageAlternates } from '@/lib/metadata';
import { ALL_PAGES, LANGUAGES, urlTo } from '@/lib/routes';

export const dynamic = 'force-static';

const LEGAL_UPDATES: Partial<Record<PageRef, string>> = { privacy: PRIVACY.updated, terms: TERMS.updated, accessibility: ACCESSIBILITY.updated };

function lastModified(page: PageRef): string | undefined {
  const [name, key] = page.split('/');
  if (name === 'pest') return PESTS[key as PestKey].updated;
  if (name === 'area') return AREAS[key as AreaKey].updated;
  if (name === 'guide') return GUIDES[key as GuideKey].updated;
  return LEGAL_UPDATES[page];
}

export default function sitemap(): MetadataRoute.Sitemap {
  return ALL_PAGES.flatMap((page) => LANGUAGES.map((language) => ({
    url: urlTo(language, page),
    lastModified: lastModified(page),
    alternates: { languages: languageAlternates(page) },
  })));
}
