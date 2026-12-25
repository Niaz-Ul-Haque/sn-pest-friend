'use client';

import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';

interface ChecklistProps {
  name: string;
  items: ReactNode[];
}

const storageKey = (name: string) => `checklist:${window.location.pathname}:${name}`;

function savedTicks(name: string): number[] {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey(name)) ?? '[]');
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

export default function Checklist({ name, items }: ChecklistProps) {
  const [ticked, setTicked] = useState<number[]>([]);
  useEffect(() => setTicked(savedTicks(name)), [name]);

  function toggle(index: number) {
    const changed = ticked.includes(index) ? ticked.filter((other) => other !== index) : [...ticked, index];
    setTicked(changed);
    try {
      localStorage.setItem(storageKey(name), JSON.stringify(changed));
    } catch {
      // Browsers that block storage only lose the ticks when the page closes.
    }
  }

  return (
    <ul className="checklist">
      {items.map((item, index) => (
        <li key={index}>
          <label>
            <input type="checkbox" checked={ticked.includes(index)} onChange={() => toggle(index)} />
            <span>{item}</span>
          </label>
        </li>
      ))}
    </ul>
  );
}
