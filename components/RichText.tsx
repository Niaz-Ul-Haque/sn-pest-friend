import type { PageRef } from '@/content/slugs';
import type { Block, RichString, WithLanguage } from '@/content/types';
import { UI } from '@/content/ui';
import { LINK_PATTERN, typeset } from '@/lib/format';
import { whatsappLink } from '@/lib/links';
import LocalLink from './LocalLink';

export function RichText({ language, text }: WithLanguage & { text: RichString }) {
  return typeset(language, text)
    .split(/(\[[^\]]+\]\([^)]+\))/)
    .map((part, index) => {
      const [, label, target] = LINK_PATTERN.exec(part) ?? [];
      if (!label) return part;
      if (/^(https?|tel|mailto):/.test(target)) return <a key={index} href={target}>{label}</a>;
      if (target === 'whatsapp') return <a key={index} href={whatsappLink(UI[language].whatsappMessage)}>{label}</a>;
      return <LocalLink key={index} language={language} to={target as PageRef}>{label}</LocalLink>;
    });
}

export function RichList({ language, items, ordered }: WithLanguage & { items: RichString[]; ordered?: boolean }) {
  const List = ordered ? 'ol' : 'ul';
  return (
    <List className={ordered ? 'steps' : 'bullets'}>
      {items.map((item) => <li key={item}><RichText language={language} text={item} /></li>)}
    </List>
  );
}

export function Blocks({ language, blocks }: WithLanguage & { blocks: Block[] }) {
  return blocks.map((block, index) => {
    if (typeof block === 'string') return <p key={index}><RichText language={language} text={block} /></p>;
    if ('list' in block) return <RichList key={index} language={language} items={block.list} />;
    if ('steps' in block) return <RichList key={index} language={language} items={block.steps} ordered />;
    const { caption, head, rows } = block.table;
    return (
      <div key={index} className="table-scroll" tabIndex={0} role="region" aria-label={caption}>
        <table>
          <caption>{caption}</caption>
          <thead><tr>{head.map((cell) => <th key={cell} scope="col">{cell}</th>)}</tr></thead>
          <tbody>
            {rows.map(([rowHead, ...cells]) => (
              <tr key={rowHead}>
                <th scope="row"><RichText language={language} text={rowHead} /></th>
                {cells.map((cell, cellIndex) => <td key={cellIndex}><RichText language={language} text={cell} /></td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  });
}
