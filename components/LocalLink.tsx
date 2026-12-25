import type { ReactNode } from 'react';
import type { PageRef } from '@/content/slugs';
import type { SiteLanguage } from '@/content/types';
import { LOCALES } from '@/lib/locales';
import { languagesOf, pathTo } from '@/lib/routes';

interface LocalLinkProps {
  language: SiteLanguage;
  to: PageRef;
  hash?: string;
  className?: string;
  children: ReactNode;
}

export default function LocalLink({ language, to, hash, className, children }: LocalLinkProps) {
  const hrefLang = languagesOf(to).includes(language) ? undefined : LOCALES.en;
  return <a href={pathTo(language, to) + (hash ? `#${hash}` : '')} className={className} hrefLang={hrefLang}>{children}</a>;
}
