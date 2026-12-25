import type { Viewport } from 'next';
import type { ReactNode } from 'react';
import '@/app/globals.css';
import type { Language } from '@/content/types';
import { fontVariables } from '@/lib/fonts';
import { LOCALES } from '@/lib/locales';

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#056838' };

export default function RootDocument({ language, children }: { language: Language; children: ReactNode }) {
  return (
    <html lang={LOCALES[language]} className={fontVariables} data-scroll-behavior="smooth">
      <body id="top">{children}</body>
    </html>
  );
}
