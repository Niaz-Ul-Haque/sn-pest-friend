import assert from 'node:assert/strict';
import { globSync, readFileSync } from 'node:fs';
import { basename } from 'node:path';
import { test } from 'node:test';
import { pathToFileURL } from 'node:url';
import type { Guide } from '../content/types.ts';

test('each downloadable CSV holds the figures of its charts, in order', async () => {
  let chartsChecked = 0;
  for (const file of globSync('content/guides/*.ts').filter((name) => basename(name) !== 'index.ts')) {
    const { default: guide }: { default: Guide } = await import(pathToFileURL(file).href);
    if (!guide.dataset) continue;
    const rows = readFileSync(`public/data/${basename(file, '.ts')}.csv`, 'utf8').trim().split(/\r?\n/).slice(1);
    const values = `,${rows.map((row) => row.slice(row.lastIndexOf(',') + 1)).join()},`;
    for (const block of Object.values(guide.text).flatMap(({ sections }) => sections.flatMap(({ blocks }) => blocks))) {
      if (typeof block === 'string' || !('bars' in block)) continue;
      assert.ok(values.includes(`,${block.bars.rows.map(([, amount]) => amount).join()},`), `${file}: ${block.bars.caption}`);
      chartsChecked += 1;
    }
  }
  assert.ok(chartsChecked > 0);
});
