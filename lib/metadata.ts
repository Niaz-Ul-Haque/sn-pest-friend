import type { Metadata } from 'next';
import type { Language, PageMeta } from '@/content/types';
import type { PageRef } from '@/content/slugs';
import { BUSINESS_NAME } from '@/constants/contact';
import { PEST_PHOTOS } from '@/content/photos';
import { LOCALES } from './locales';
import { photoOf } from './photos';
import { SITE_URL, otherLanguage, urlTo } from './routes';

export function languageAlternates(page: PageRef) {
  return { [LOCALES.fr]: urlTo('fr', page), [LOCALES.en]: urlTo('en', page), 'x-default': urlTo('fr', page) };
}

export function buildMetadata(language: Language, page: PageRef, { title, description }: PageMeta, type: 'website' | 'article' = 'website'): Metadata {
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
      locale: LOCALES[language].replace('-', '_'),
      alternateLocale: LOCALES[otherLanguage(language)].replace('-', '_'),
      images: [{ url: `/images/${photo ? `og/${photo}` : `og-${language}`}.jpg`, width: 1200, height: 630, alt: photo ? PEST_PHOTOS[photo].alt[language] : BUSINESS_NAME }],
    },
    twitter: { card: 'summary_large_image' },
  };
}
