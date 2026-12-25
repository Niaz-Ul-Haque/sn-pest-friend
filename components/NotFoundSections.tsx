'use client';

import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import type { Language } from '@/content/types';
import { LOCALES } from '@/lib/locales';

export default function NotFoundSections({ headings, sections }: { headings: Record<Language, string>; sections: Record<Language, ReactNode> }) {
  const [order, setOrder] = useState<Language[]>(['fr', 'en']);

  useEffect(() => {
    if (!window.location.pathname.startsWith('/en/')) return;
    setOrder(['en', 'fr']);
    document.documentElement.lang = LOCALES.en;
  }, []);

  return order.map((language, index) => {
    const Heading = index ? 'h2' : 'h1';
    return (
      <section key={language} lang={LOCALES[language]}>
        <Heading>{headings[language]}</Heading>
        {sections[language]}
      </section>
    );
  });
}
