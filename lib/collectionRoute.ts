import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import type { PageRef } from '@/content/slugs';
import type { Language, Localized, PageMeta } from '@/content/types';
import { buildMetadata } from './metadata';
import { keyFromSlug } from './routes';

interface SlugProps {
  params: Promise<{ slug: string }>;
}

interface Collection<Key extends string> {
  slugs: Record<Key, Localized>;
  pageRef: (key: Key) => PageRef;
  meta: (language: Language, key: Key) => PageMeta;
  render: (language: Language, key: Key) => ReactNode;
  type?: 'website' | 'article';
}

export function collectionRoute<Key extends string>({ slugs, pageRef, meta, render, type }: Collection<Key>) {
  return (language: Language) => {
    const keyOf = async ({ params }: SlugProps) => keyFromSlug(slugs, language, (await params).slug);
    return {
      generateStaticParams: () => (Object.values(slugs) as Localized[]).map((slug) => ({ slug: slug[language] })),
      generateMetadata: async (props: SlugProps): Promise<Metadata> => {
        const key = await keyOf(props);
        return buildMetadata(language, pageRef(key), meta(language, key), type);
      },
      Page: async (props: SlugProps) => render(language, await keyOf(props)),
    };
  };
}
