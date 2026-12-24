import type { ReactNode } from 'react';
import RootDocument from '@/components/RootDocument';

export { viewport } from '@/components/RootDocument';

export default function EnglishLayout({ children }: { children: ReactNode }) {
  return <RootDocument language="en">{children}</RootDocument>;
}
