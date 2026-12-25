'use client';

import { useId, useRef, useState } from 'react';
import type { ReactNode } from 'react';

interface FilterableListProps {
  label: string;
  results: string;
  children: ReactNode;
}

const withoutAccents = (text: string) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replaceAll('œ', 'oe');

export default function FilterableList({ label, results, children }: FilterableListProps) {
  const id = useId();
  const list = useRef<HTMLDivElement>(null);
  const [found, setFound] = useState<number>();

  function filter(query: string) {
    const words = withoutAccents(query).split(/\s+/).filter(Boolean);
    const items = [...list.current!.querySelectorAll<HTMLElement>('.card-grid > li, .pest-grid > li')];
    for (const item of items) item.hidden = !words.every((word) => withoutAccents(item.textContent!).includes(word));
    for (const group of list.current!.querySelectorAll('section')) group.hidden = !group.querySelector('li:not([hidden])');
    setFound(words.length ? items.filter((item) => !item.hidden).length : undefined);
  }

  return (
    <>
      <div className="filter">
        <label htmlFor={id}>{label}</label>
        <input id={id} type="search" autoComplete="off" onChange={(event) => filter(event.target.value)} />
        <p role="status">{found !== undefined && `${results} ${found}`}</p>
      </div>
      <div ref={list}>{children}</div>
    </>
  );
}
