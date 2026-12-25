import type { ReactNode } from 'react';
import type { PageRef } from '@/content/slugs';
import { COMMON_UI } from '@/content/translations';
import type { Block, Language, RichString, SiteLanguage, WithLanguage } from '@/content/types';
import { LINK_PATTERN, formatNumber, typeset } from '@/lib/format';
import { whatsappLink } from '@/lib/links';
import { LOCALES } from '@/lib/locales';
import Checklist from './Checklist';
import CopyButton from './CopyButton';
import LocalLink from './LocalLink';
import PrintButton from './PrintButton';

export function RichText({ language, text }: WithLanguage<SiteLanguage> & { text: RichString }) {
  return typeset(language, text)
    .split(/(\[[^\]]+\]\([^)]+\))/)
    .map((part, index) => {
      const [, label, target] = LINK_PATTERN.exec(part) ?? [];
      if (!label) return part;
      if (/^(https?|tel|mailto):/.test(target)) return <a key={index} href={target}>{label}</a>;
      if (target === 'whatsapp') return <a key={index} href={whatsappLink(COMMON_UI[language].whatsappMessages.photo)}>{label}</a>;
      return <LocalLink key={index} language={language} to={target as PageRef}>{label}</LocalLink>;
    });
}

export function RichList({ language, items, ordered }: WithLanguage<SiteLanguage> & { items: RichString[]; ordered?: boolean }) {
  const List = ordered ? 'ol' : 'ul';
  return (
    <List className={ordered ? 'steps' : 'bullets'}>
      {items.map((item) => <li key={item}><RichText language={language} text={item} /></li>)}
    </List>
  );
}

function DataTable({ caption, head, children }: { caption: string; head: string[]; children: ReactNode }) {
  return (
    <div className="table-scroll" tabIndex={0} role="region" aria-label={caption}>
      <table>
        <caption>{caption}</caption>
        <thead><tr>{head.map((cell) => <th key={cell} scope="col">{cell}</th>)}</tr></thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

function Letter({ language, text, writtenIn }: WithLanguage<SiteLanguage> & { text: string; writtenIn?: Language }) {
  const { copyText, copied, copyFailed, print } = COMMON_UI[language];
  return (
    <div className="letter">
      <div className="letter-text" lang={writtenIn && LOCALES[writtenIn]} dir={writtenIn && 'ltr'}>{typeset(writtenIn ?? language, text)}</div>
      <div className="actions">
        <CopyButton text={text} label={copyText} copied={copied} copyFailed={copyFailed} />
        <PrintButton label={print} />
      </div>
    </div>
  );
}

export function Blocks({ language, blocks }: WithLanguage<SiteLanguage> & { blocks: Block[] }) {
  return blocks.map((block, index) => {
    if (typeof block === 'string') return <p key={index}><RichText language={language} text={block} /></p>;
    if ('list' in block) return <RichList key={index} language={language} items={block.list} />;
    if ('steps' in block) return <RichList key={index} language={language} items={block.steps} ordered />;
    if ('letter' in block) return <Letter key={index} language={language} text={block.letter} writtenIn={block.writtenIn} />;
    if ('checklist' in block) {
      return (
        <div key={index}>
          <Checklist name={block.checklist[0]} items={block.checklist.map((item) => <RichText key={item} language={language} text={item} />)} />
          <PrintButton label={COMMON_UI[language].print} />
        </div>
      );
    }
    if ('bars' in block) {
      const { caption, head, rows } = block.bars;
      const largest = Math.max(...rows.map(([, amount]) => amount));
      return (
        <DataTable key={index} caption={caption} head={head}>
          {rows.map(([label, amount]) => (
            <tr key={label}>
              <th scope="row"><RichText language={language} text={label} /></th>
              <td className="bar-cell"><span className="bar" style={{ width: `${(amount / largest) * 100}%` }} />{formatNumber(language, amount)}</td>
            </tr>
          ))}
        </DataTable>
      );
    }
    const { caption, head, rows } = block.table;
    return (
      <DataTable key={index} caption={caption} head={head}>
        {rows.map(([rowHead, ...cells]) => (
          <tr key={rowHead}>
            <th scope="row"><RichText language={language} text={rowHead} /></th>
            {cells.map((cell, cellIndex) => <td key={cellIndex}><RichText language={language} text={cell} /></td>)}
          </tr>
        ))}
      </DataTable>
    );
  });
}
