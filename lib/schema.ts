import { ADDRESS, BUSINESS_NAME, EMAIL, FOUNDING_YEAR, GOOGLE_PROFILE, OPENING_HOURS, PHONE_E164 } from '@/constants/contact';
import { AREA_NAMES } from '@/content/names';
import type { PageRef } from '@/content/slugs';
import type { SiteLanguage } from '@/content/types';
import { LOCALES, coreLanguage } from './locales';
import { SITE_URL, urlTo } from './routes';

export type SchemaNode = Record<string, unknown>;

const BUSINESS_ID = `${SITE_URL}/#business`;
const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
const WEEKEND = ['Saturday', 'Sunday'];

export function businessSchema(language: SiteLanguage): SchemaNode {
  return {
    '@type': 'LocalBusiness',
    '@id': BUSINESS_ID,
    name: BUSINESS_NAME,
    alternateName: ['SilverNest Pest Control', 'SN Pestcontrol'],
    url: `${SITE_URL}/`,
    telephone: PHONE_E164,
    email: EMAIL,
    logo: `${SITE_URL}/images/logo.png`,
    image: `${SITE_URL}/images/og-${coreLanguage(language)}.jpg`,
    foundingDate: FOUNDING_YEAR,
    currenciesAccepted: 'CAD',
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: ADDRESS.street,
      addressLocality: ADDRESS.city,
      addressRegion: ADDRESS.province,
      postalCode: ADDRESS.postalCode,
      addressCountry: 'CA',
    },
    geo: { '@type': 'GeoCoordinates', latitude: ADDRESS.latitude, longitude: ADDRESS.longitude },
    hasMap: GOOGLE_PROFILE.url,
    sameAs: [GOOGLE_PROFILE.url],
    openingHoursSpecification: [
      { '@type': 'OpeningHoursSpecification', dayOfWeek: WEEKDAYS, ...OPENING_HOURS.weekdays },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: WEEKEND, ...OPENING_HOURS.weekend },
    ],
    areaServed: Object.values(AREA_NAMES).map((name) => ({ '@type': 'Place', name: name[coreLanguage(language)] })),
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: PHONE_E164,
      contactType: 'customer service',
      availableLanguage: ['fr', 'en'],
    },
  };
}

export function websiteSchema(): SchemaNode {
  return {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: BUSINESS_NAME,
    alternateName: 'SilverNest Pest Control',
    inLanguage: Object.values(LOCALES),
    publisher: { '@id': BUSINESS_ID },
  };
}

export interface Crumb {
  label: string;
  page: PageRef;
}

export function breadcrumbSchema(language: SiteLanguage, crumbs: Crumb[]): SchemaNode {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map(({ label, page }, index) => ({
      '@type': 'ListItem', position: index + 1, name: label, item: urlTo(language, page),
    })),
  };
}

interface ServiceDetails {
  name: string;
  description: string;
  areaServed?: string;
  priceFrom?: number;
}

export function serviceSchema(language: SiteLanguage, page: PageRef, { name, description, areaServed, priceFrom }: ServiceDetails): SchemaNode {
  return {
    '@type': 'Service',
    '@id': `${urlTo(language, page)}#service`,
    name,
    description,
    url: urlTo(language, page),
    provider: { '@id': BUSINESS_ID },
    areaServed: areaServed ?? 'Montréal',
    ...(priceFrom && {
      offers: {
        '@type': 'Offer',
        priceCurrency: 'CAD',
        priceSpecification: { '@type': 'PriceSpecification', priceCurrency: 'CAD', minPrice: priceFrom, valueAddedTaxIncluded: true },
      },
    }),
  };
}

interface ArticleDetails {
  headline: string;
  description: string;
  image: string;
  published: string;
  updated: string;
}

export function articleSchema(language: SiteLanguage, page: PageRef, { headline, description, image, published, updated }: ArticleDetails): SchemaNode {
  const business = { '@type': 'Organization', '@id': BUSINESS_ID, name: BUSINESS_NAME, url: `${SITE_URL}/` };
  return {
    '@type': 'Article',
    headline,
    description,
    image: SITE_URL + image,
    datePublished: published,
    dateModified: updated,
    inLanguage: LOCALES[language],
    mainEntityOfPage: urlTo(language, page),
    author: business,
    publisher: business,
  };
}
