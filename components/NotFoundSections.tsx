'use client';

import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import type { Language } from '@/content/types';
import { LOCALES } from '@/lib/locales';

export default function NotFoundSections({ sections }: { sections: Record<Language, ReactNode> }) {
  const [order, setOrder] = useState<Language[]>(['fr', 'en']);

  useEffect(() => {
    if (!window.location.pathname.startsWith('/en/')) return;
    setOrder(['en', 'fr']);
    document.documentElement.lang = LOCALES.en;
  }, []);

  return order.map((language) => <section key={language} lang={LOCALES[language]}>{sections[language]}</section>);
}
