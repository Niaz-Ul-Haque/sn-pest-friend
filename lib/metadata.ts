import type { Metadata } from 'next';
import type { PageMeta, SiteLanguage } from '@/content/types';
import type { PageRef } from '@/content/slugs';
import { BUSINESS_NAME } from '@/constants/contact';
import { PEST_PHOTOS } from '@/content/photos';
import { LOCALES, coreLanguage } from './locales';
import { photoOf } from './photos';
import { SITE_URL, languagesOf, urlTo } from './routes';

const OPEN_GRAPH_LOCALES: Record<SiteLanguage, string> = { fr: 'fr_CA', en: 'en_CA', es: 'es_LA', ar: 'ar_AR', zh: 'zh_CN' };

export function languageAlternates(page: PageRef) {
  return { ...Object.fromEntries(languagesOf(page).map((language) => [LOCALES[language], urlTo(language, page)])), 'x-default': urlTo('fr', page) };
}

export function buildMetadata(language: SiteLanguage, page: PageRef, { title, description, imageAlt }: PageMeta & { imageAlt?: string }, type: 'website' | 'article' = 'website'): Metadata {
  const url = urlTo(language, page);
  const photo = photoOf(page);
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    robots: { 'max-image-preview': 'large' },
    alternates: { canonical: url, languages: languageAlternates(page) },
    openGraph: {
      type,
      url,
      title,
      description,
      siteName: BUSINESS_NAME,
      locale: OPEN_GRAPH_LOCALES[language],
      alternateLocale: languagesOf(page).filter((other) => other !== language).map((other) => OPEN_GRAPH_LOCALES[other]),
      images: [{ url: `/images/${photo ? `og/${photo}` : `og-${coreLanguage(language)}`}.jpg`, width: 1200, height: 630, alt: imageAlt ?? (photo ? PEST_PHOTOS[photo].alt[coreLanguage(language)] : BUSINESS_NAME) }],
    },
    twitter: { card: 'summary_large_image' },
  };
}
