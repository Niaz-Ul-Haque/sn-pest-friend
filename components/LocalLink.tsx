import Link from 'next/link';
import type { ReactNode } from 'react';
import type { PageRef } from '@/content/slugs';
import type { Language } from '@/content/types';
import { pathTo } from '@/lib/routes';

interface LocalLinkProps {
  language: Language;
  to: PageRef;
  className?: string;
  children: ReactNode;
}

export default function LocalLink({ language, to, className, children }: LocalLinkProps) {
  return (
    <Link href={pathTo(language, to)} className={className} prefetch={false}>
      {children}
    </Link>
  );
}
