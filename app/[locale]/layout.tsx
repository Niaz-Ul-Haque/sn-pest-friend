import type { ReactNode } from 'react';
import RootDocument from '@/components/RootDocument';
import type { AddedLanguage } from '@/content/types';
import { ADDED_LANGUAGES } from '@/lib/locales';

export { viewport } from '@/components/RootDocument';

export const dynamicParams = false;
export const generateStaticParams = () => ADDED_LANGUAGES.map((locale) => ({ locale }));

export default async function AddedLanguageLayout({ params, children }: { params: Promise<{ locale: string }>; children: ReactNode }) {
  return <RootDocument language={(await params).locale as AddedLanguage}>{children}</RootDocument>;
}
