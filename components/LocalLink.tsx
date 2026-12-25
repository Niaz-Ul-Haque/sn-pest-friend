import type { ReactNode } from 'react';
import type { PageRef } from '@/content/slugs';
import type { Language } from '@/content/types';
import { pathTo } from '@/lib/routes';

interface LocalLinkProps {
  language: Language;
  to: PageRef;
  hash?: string;
  className?: string;
  children: ReactNode;
}

export default function LocalLink({ language, to, hash, className, children }: LocalLinkProps) {
  return <a href={pathTo(language, to) + (hash ? `#${hash}` : '')} className={className}>{children}</a>;
}
