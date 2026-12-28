import assert from 'node:assert/strict';
import { test } from 'node:test';
import { BUSINESS_TYPES, HOME_SIZES, PACKAGES, PRICES, calculateQuote, isQuoteRequest, keysOf, serviceFor, toggleService } from './quote.ts';
import type { QuoteRequest, ServiceId, Severity } from './quote.ts';

const request: QuoteRequest = { property: 'one-bedroom', frequency: 'one-time', protection: 'none', services: {} };
const total = (changes: Partial<QuoteRequest>) => calculateQuote({ ...request, ...changes })?.total;

test('returns nothing until a service is chosen', () => {
  assert.equal(calculateQuote(request), null);
});

test("gives the owner's price for each pest", () => {
  const ownerPrices: Partial<Record<ServiceId, number>> = {
    mice: 200, cockroaches: 225, ants: 200, 'carpenter-ants': 200, wasps: 250, spiders: 200, silverfish: 150, 'fruit-flies': 200,
  };
  for (const property of HOME_SIZES) {
    for (const id of keysOf(ownerPrices)) assert.equal(total({ property, services: { [id]: 'low' } }), ownerPrices[id], id);
  }
});

test('prices bed bugs by the size of the home', () => {
  const byHome = HOME_SIZES.map((property) => total({ property, services: { 'bed-bugs': 'low' } }));
  assert.deepEqual(byHome, [475, 575, 675, 750]);
});

test('a business never pays less than a home', () => {
  for (const business of BUSINESS_TYPES) {
    for (const home of HOME_SIZES) {
      for (const id of keysOf(PRICES[home])) assert.ok(PRICES[business][id] >= PRICES[home][id], `${business} ${id}`);
    }
  }
});

test('applies the severity multiplier to a single service', () => {
  assert.equal(total({ services: { rats: 'high' } }), 450);
});

const seen = (severity: Severity, ...ids: ServiceId[]) => Object.fromEntries(ids.map((id) => [id, severity]));

test('applies a package as soon as all its pests are chosen', () => {
  assert.equal(total({ services: seen('medium', 'mice', 'rats') }), 460);
  assert.equal(total({ services: seen('high', 'mice', 'rats') }), 460);
});

test('uses the cheapest packages when they overlap', () => {
  assert.equal(total({ services: seen('medium', 'ants', 'spiders', 'cockroaches', 'mice', 'rats') }), 975);
  assert.equal(total({ services: seen('medium', 'ants', 'spiders', 'cockroaches', 'mice') }), 695);
});

test('a package never costs more than its pests one by one', () => {
  for (const prices of Object.values(PRICES)) {
    for (const id of keysOf(PACKAGES)) assert.ok(prices[id] <= PACKAGES[id].reduce((sum, service) => sum + prices[service], 0));
  }
});

test('ignores a protection plan left over from a recurring plan', () => {
  assert.equal(total({ protection: '1-year', services: { spiders: 'low' } }), 200);
  assert.equal(total({ frequency: 'seasonal', protection: '1-year', services: { spiders: 'low' } }), 280);
});

test('stacks severe, promo and plan discounts in order', () => {
  assert.equal(
    total({ frequency: 'monthly', promoCode: 'SILVER10', services: { rats: 'high', cockroaches: 'high' } }),
    465,
  );
});

test('takes 20% off with the larger promo code', () => {
  assert.equal(total({ promoCode: 'SAVE20', services: { spiders: 'low' } }), 160);
});

test('ignores an unknown promo code', () => {
  assert.equal(total({ promoCode: 'NOPE', services: { spiders: 'low' } }), 200);
  assert.equal(total({ promoCode: 'toString', services: { spiders: 'low' } }), 200);
});

test('ticking a pest twice removes it', () => {
  const once = toggleService({}, 'mice');
  assert.deepEqual(once, { mice: 'low' });
  assert.deepEqual(toggleService(once, 'mice'), {});
});

test('restores only choices the calculator still knows', () => {
  const saved = { property: 'one-bedroom', frequency: 'one-time', protection: 'none', services: { mice: 'low' } } as const;
  assert.ok(isQuoteRequest(saved));
  assert.ok(isQuoteRequest({ ...saved, promoCode: 'NOPE' }));
  const changes = [
    { property: 'castle' }, { property: 'apartment' }, { property: 'toString' },
    { frequency: 'hourly' }, { frequency: ['one-time'] },
    { protection: undefined }, { protection: 'constructor' },
    { promoCode: 10 }, { size: 10 }, { phone: 5145550100 }, { availability: ['lundi'] },
    { services: undefined }, { services: { mice: 'low', dragons: 'low' } }, { services: { mice: 'toString', rats: 'low' } },
  ];
  for (const change of changes) assert.ok(!isQuoteRequest({ ...saved, ...change } as never), JSON.stringify(change));
  assert.ok(!isQuoteRequest({}));
  assert.ok(!isQuoteRequest(null));
});

test('a pest without its own line opens the calculator on the closest service', () => {
  assert.equal(serviceFor('field-mice'), 'mice');
  assert.equal(serviceFor('pharaoh-ants'), 'ants');
  assert.equal(serviceFor('termites'), undefined);
  assert.equal(serviceFor('toString'), undefined);
});
