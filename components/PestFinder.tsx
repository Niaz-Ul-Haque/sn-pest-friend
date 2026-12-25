'use client';

import { useRef, useState } from 'react';
import type { ReactNode } from 'react';
import type { FinderText } from '@/content/pages/indexes';
import type { PestKey } from '@/content/slugs';
import { PEST_TRAITS } from '@/content/traits';
import { matches } from '@/lib/identify';
import type { Answers } from '@/lib/identify';
import { keysOf } from '@/lib/quote';
import Choices from './Choices';

interface PestFinderProps {
  text: FinderText;
  results: string;
  none: ReactNode;
  children: ReactNode;
}

export default function PestFinder({ text, results, none, children }: PestFinderProps) {
  const list = useRef<HTMLDivElement>(null);
  const [answers, setAnswers] = useState<Answers>({});
  const [found, setFound] = useState<number>();

  function choose(chosen: Answers) {
    const items = [...list.current!.querySelectorAll<HTMLElement>('[data-pest]')];
    for (const item of items) item.hidden = !matches(PEST_TRAITS[item.dataset.pest as PestKey], chosen);
    setAnswers(chosen);
    setFound(items.filter((item) => !item.hidden).length);
  }

  return (
    <>
      <form className="finder" autoComplete="off">
        {keysOf(text.options).map((question) => {
          const labels: Record<string, string> = { '': text.any, ...text.options[question] };
          return (
            <Choices<string>
              key={question}
              name={question}
              legend={text.legends[question]}
              hint={text.hints[question]}
              labels={labels}
              values={Object.keys(labels)}
              selected={answers[question] ?? ''}
              onSelect={(value) => choose({ ...answers, [question]: value })}
            />
          );
        })}
        <button type="button" className="btn btn-secondary" onClick={() => choose({})}>{text.reset}</button>
      </form>
      <div role="status" className="finder-status">
        {found !== undefined && <p>{results} {found}</p>}
        {found === 0 && <p>{none}</p>}
      </div>
      <div ref={list}>{children}</div>
    </>
  );
}
