import type { ReactNode } from 'react';
import RootDocument from '@/components/RootDocument';

export { viewport } from '@/components/RootDocument';

export default function FrenchLayout({ children }: { children: ReactNode }) {
  return <RootDocument language="fr">{children}</RootDocument>;
}
