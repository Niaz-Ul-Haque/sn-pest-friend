import assert from 'node:assert/strict';
import { test } from 'node:test';
import { calculateQuote, togglePackage, toggleService } from './quote.ts';
import type { QuoteRequest } from './quote.ts';

const request: QuoteRequest = { property: 'apartment', frequency: 'one-time', protection: 'none', packages: [], services: {} };
const total = (changes: Partial<QuoteRequest>) => calculateQuote({ ...request, ...changes })?.total;

test('returns nothing until a service is chosen', () => {
  assert.equal(calculateQuote(request), null);
});

test('prices bed bugs by property type', () => {
  assert.equal(total({ services: { 'bed-bugs': 'low' } }), 150);
  assert.equal(total({ property: 'townhouse', services: { 'bed-bugs': 'low' } }), 200);
  assert.equal(total({ property: 'detached-large', services: { 'bed-bugs': 'low' } }), 250);
});

test('applies the severity multiplier to a single service', () => {
  assert.equal(total({ services: { rats: 'high' } }), 180);
});

test('charges a package once instead of its services', () => {
  assert.equal(total({ packages: ['rodent-family'], services: { mice: 'medium', rats: 'medium' } }), 220);
});

test('ignores a protection plan left over from a recurring plan', () => {
  assert.equal(total({ protection: '1-year', services: { spiders: 'low' } }), 100);
  assert.equal(total({ frequency: 'seasonal', protection: '1-year', services: { spiders: 'low' } }), 128);
});

test('stacks severe, promo and plan discounts in order', () => {
  assert.equal(
    total({ frequency: 'monthly', promoCode: 'SILVER10', services: { rats: 'high', cockroaches: 'high' } }),
    195,
  );
});

test('ignores an unknown promo code', () => {
  assert.equal(total({ promoCode: 'NOPE', services: { spiders: 'low' } }), 100);
});

test('removing a package keeps services another package still needs', () => {
  const both = togglePackage(togglePackage({ packages: [], services: {} }, 'crawling-defense'), 'general-guard');
  const afterRemoval = togglePackage(both, 'crawling-defense');
  assert.deepEqual(afterRemoval.packages, ['general-guard']);
  assert.deepEqual(Object.keys(afterRemoval.services).sort(), ['ants', 'mice', 'spiders']);
});

test('selecting every service of a package switches to the package price', () => {
  const selection = toggleService(toggleService({ packages: [], services: {} }, 'mice'), 'rats');
  assert.deepEqual(selection.packages, ['rodent-family']);
  assert.deepEqual(toggleService(selection, 'rats').packages, []);
});
