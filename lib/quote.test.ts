import assert from 'node:assert/strict';
import { test } from 'node:test';
import { PACKAGES, PRICES, calculateQuote, isQuoteRequest, keysOf, serviceFor, startingPrice, toggleService } from './quote.ts';
import type { QuoteRequest, ServiceId, Severity } from './quote.ts';

const request: QuoteRequest = { property: 'apartment', frequency: 'one-time', protection: 'none', services: {} };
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

const seen = (severity: Severity, ...ids: ServiceId[]) => Object.fromEntries(ids.map((id) => [id, severity]));

test('applies a package as soon as all its pests are chosen', () => {
  assert.equal(total({ services: seen('medium', 'mice', 'rats') }), 220);
  assert.equal(total({ services: seen('high', 'mice', 'rats') }), 220);
});

test('uses the cheapest packages when they overlap', () => {
  assert.equal(total({ services: seen('medium', 'ants', 'spiders', 'cockroaches', 'mice', 'rats') }), 500);
  assert.equal(total({ services: seen('medium', 'ants', 'spiders', 'cockroaches', 'mice') }), 384);
});

test('a package never costs more than its pests one by one', () => {
  for (const prices of Object.values(PRICES)) {
    for (const id of keysOf(PACKAGES)) assert.ok(prices[id] <= PACKAGES[id].reduce((sum, service) => sum + prices[service], 0));
  }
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

test('takes 20% off with the larger promo code', () => {
  assert.equal(total({ promoCode: 'SAVE20', services: { spiders: 'low' } }), 80);
});

test('ignores an unknown promo code', () => {
  assert.equal(total({ promoCode: 'NOPE', services: { spiders: 'low' } }), 100);
  assert.equal(total({ promoCode: 'toString', services: { spiders: 'low' } }), 100);
});

test('ticking a pest twice removes it', () => {
  const once = toggleService({}, 'mice');
  assert.deepEqual(once, { mice: 'low' });
  assert.deepEqual(toggleService(once, 'mice'), {});
});

test('restores only choices the calculator still knows', () => {
  const saved = { property: 'apartment', frequency: 'one-time', protection: 'none', services: { mice: 'low' } } as const;
  assert.ok(isQuoteRequest(saved));
  assert.ok(isQuoteRequest({ ...saved, promoCode: 'NOPE' }));
  const changes = [
    { property: 'castle' }, { property: 'toString' },
    { frequency: 'hourly' }, { frequency: ['one-time'] },
    { protection: undefined }, { protection: 'constructor' },
    { promoCode: 10 }, { place: 10 }, { availability: ['lundi'] },
    { services: undefined }, { services: { mice: 'low', dragons: 'low' } }, { services: { mice: 'toString', rats: 'low' } },
  ];
  for (const change of changes) assert.ok(!isQuoteRequest({ ...saved, ...change } as never), JSON.stringify(change));
  assert.ok(!isQuoteRequest({}));
  assert.ok(!isQuoteRequest(null));
});

test('a pest without its own price uses the service it is billed as', () => {
  assert.equal(startingPrice('field-mice'), PRICES.apartment.mice);
  assert.equal(startingPrice('pharaoh-ants'), PRICES.apartment.ants);
  assert.equal(startingPrice('termites'), undefined);
  assert.equal(serviceFor('field-mice'), 'mice');
  assert.equal(serviceFor('toString'), undefined);
});
