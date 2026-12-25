'use client';

import { useId, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { searchTest } from '@/lib/search';

interface FilterableListProps {
  label: string;
  results: string;
  none: ReactNode;
  children: ReactNode;
}

export default function FilterableList({ label, results, none, children }: FilterableListProps) {
  const id = useId();
  const list = useRef<HTMLDivElement>(null);
  const [found, setFound] = useState<number>();

  function filter(query: string) {
    const matches = searchTest(query);
    const items = [...list.current!.querySelectorAll<HTMLElement>('.card-grid > li, .pest-grid > li')];
    for (const item of items) item.hidden = matches ? !matches(`${item.textContent} ${item.dataset.search ?? ''}`) : false;
    for (const group of list.current!.querySelectorAll('section')) group.hidden = !group.querySelector('li:not([hidden])');
    setFound(matches ? items.filter((item) => !item.hidden).length : undefined);
  }

  return (
    <>
      <div className="filter">
        <label htmlFor={id}>{label}</label>
        <input id={id} type="search" autoComplete="off" onChange={(event) => filter(event.target.value)} />
        <div role="status">
          {found !== undefined && <p>{results} {found}</p>}
          {found === 0 && <p>{none}</p>}
        </div>
      </div>
      <div ref={list}>{children}</div>
    </>
  );
}
