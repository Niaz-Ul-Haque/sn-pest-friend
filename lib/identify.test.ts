import assert from 'node:assert/strict';
import { test } from 'node:test';
import { matches } from './identify.ts';
import type { Answers, Traits } from './identify.ts';

const crawler: Traits = { kinds: ['crawls'], colours: ['brown', 'red'], sizeMm: [4, 7], rooms: ['bedroom'] };
const flyer: Traits = { ...crawler, kinds: ['flies'] };

test('keeps every pest while nothing is answered', () => {
  assert.ok(matches(crawler, {}));
});

test('every answer has to fit', () => {
  const fitting: Answers = { kind: 'crawls', colour: 'red', size: 'medium', room: 'bedroom' };
  assert.ok(matches(crawler, fitting));
  for (const misfit of [{ kind: 'flies' }, { colour: 'black' }, { size: 'large' }, { room: 'kitchen' }] satisfies Answers[]) {
    assert.ok(!matches(crawler, { ...fitting, ...misfit }), JSON.stringify(misfit));
  }
});

test('a pest that walks and flies fits both answers', () => {
  const both: Traits = { ...crawler, kinds: ['crawls', 'flies'] };
  for (const kind of ['crawls', 'flies'] as const) assert.ok(matches(both, { kind }), kind);
});

test('a size range fits every class it overlaps', () => {
  const wide: Traits = { ...flyer, sizeMm: [2, 12] };
  for (const size of ['small', 'medium', 'large'] as const) assert.ok(matches(wide, { size }), size);
});

test('a young crawling pest can be half the adult size', () => {
  assert.ok(matches(crawler, { size: 'small' }));
  assert.ok(!matches(flyer, { size: 'small' }));
});
