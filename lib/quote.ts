export const SERVICE_IDS = [
  'bed-bugs', 'mice', 'rats', 'cockroaches', 'ants', 'carpenter-ants', 'wasps',
  'spiders', 'fleas', 'silverfish', 'centipedes', 'earwigs', 'fruit-flies',
] as const;
export type ServiceId = (typeof SERVICE_IDS)[number];
export type PackageId = 'rodent-family' | 'crawling-defense' | 'general-guard';
export type PropertyType = 'apartment' | 'townhouse' | 'detached-small' | 'detached-large' | 'commercial';
export type Severity = 'low' | 'medium' | 'high' | 'no-idea';
export type Frequency = 'one-time' | 'seasonal' | 'monthly';
export type ProtectionPlan = 'none' | '4-month' | '6-month' | '1-year';

const RESIDENTIAL_PRICES: Record<ServiceId | PackageId, number> = {
  mice: 120, rats: 120, ants: 120, spiders: 100, cockroaches: 120, wasps: 150, 'bed-bugs': 150,
  fleas: 120, silverfish: 100, earwigs: 100, centipedes: 100, 'carpenter-ants': 120, 'fruit-flies': 100,
  'rodent-family': 220, 'crawling-defense': 280, 'general-guard': 240,
};

export const keysOf = <Key extends string>(record: Partial<Record<Key, unknown>>) => Object.keys(record) as Key[];

export const PRICES: Record<PropertyType, Record<ServiceId | PackageId, number>> = {
  apartment: RESIDENTIAL_PRICES,
  townhouse: { ...RESIDENTIAL_PRICES, 'bed-bugs': 200 },
  'detached-small': { ...RESIDENTIAL_PRICES, 'bed-bugs': 250 },
  'detached-large': { ...RESIDENTIAL_PRICES, 'bed-bugs': 250 },
  commercial: {
    mice: 80, rats: 80, ants: 69, spiders: 69, cockroaches: 80, wasps: 100, 'bed-bugs': 100,
    fleas: 80, silverfish: 69, earwigs: 69, centipedes: 69, 'carpenter-ants': 80, 'fruit-flies': 69,
    'rodent-family': 150, 'crawling-defense': 180, 'general-guard': 160,
  },
};

const BILLED_AS: Record<string, ServiceId> = { 'field-mice': 'mice', 'pharaoh-ants': 'ants', 'pavement-ants': 'ants' };

export function serviceFor(pest: string): ServiceId | undefined {
  const service = BILLED_AS[pest] ?? pest;
  return SERVICE_IDS.find((id) => id === service);
}

export function startingPrice(pest: string): number | undefined {
  const service = serviceFor(pest);
  return service && PRICES.apartment[service];
}

export const SECOND_BED_BUG_TREATMENT = 75;

export const PACKAGES: Record<PackageId, ServiceId[]> = {
  'rodent-family': ['mice', 'rats'],
  'crawling-defense': ['ants', 'spiders', 'cockroaches'],
  'general-guard': ['ants', 'spiders', 'mice'],
};

export const SEVERITY_MULTIPLIERS: Record<Severity, number> = { low: 1, medium: 1.2, high: 1.5, 'no-idea': 1.25 };
export const PROTECTION_PRICES: Record<ProtectionPlan, number> = { none: 0, '4-month': 40, '6-month': 50, '1-year': 60 };
export const FREQUENCY_DISCOUNTS: Record<Frequency, number> = { 'one-time': 0, seasonal: 0.2, monthly: 0.3 };
export const PROMO_DISCOUNTS = new Map([['SILVER10', 0.1], ['SAVE20', 0.2]]);
export const MULTIPLE_SEVERE_DISCOUNT = 50;

export interface QuoteRequest {
  property: PropertyType;
  frequency: Frequency;
  protection: ProtectionPlan;
  services: Partial<Record<ServiceId, Severity>>;
  promoCode?: string;
  place?: string;
  availability?: string;
}

export function isQuoteRequest(saved: Partial<QuoteRequest> | null): saved is QuoteRequest {
  return !!saved?.services
    && keysOf(PRICES).includes(saved.property!)
    && keysOf(FREQUENCY_DISCOUNTS).includes(saved.frequency!)
    && keysOf(PROTECTION_PRICES).includes(saved.protection!)
    && [saved.promoCode, saved.place, saved.availability].every((entry) => ['undefined', 'string'].includes(typeof entry))
    && Object.entries(saved.services).every(([id, severity]) => SERVICE_IDS.includes(id as ServiceId) && keysOf(SEVERITY_MULTIPLIERS).includes(severity));
}

export type QuoteLine =
  | { kind: 'package'; id: PackageId; amount: number }
  | { kind: 'service'; id: ServiceId; severity: Severity; amount: number }
  | { kind: 'protection'; id: ProtectionPlan; amount: number }
  | { kind: 'severe'; amount: number }
  | { kind: 'promo'; code: string; amount: number }
  | { kind: 'frequency'; id: Frequency; amount: number };

const sumOf = (lines: QuoteLine[]) => lines.reduce((sum, line) => sum + line.amount, 0);

function treatmentLines({ property, services }: QuoteRequest, packages: PackageId[]): QuoteLine[] {
  const prices = PRICES[property];
  const packagedServices = new Set(packages.flatMap((id) => PACKAGES[id]));
  const separate = (Object.entries(services) as [ServiceId, Severity][]).filter(([id]) => !packagedServices.has(id));
  const lines: QuoteLine[] = [
    ...packages.map((id) => ({ kind: 'package' as const, id, amount: prices[id] })),
    ...separate.map(([id, severity]) => ({
      kind: 'service' as const, id, severity, amount: Math.round(prices[id] * SEVERITY_MULTIPLIERS[severity]),
    })),
  ];
  if (separate.filter(([, severity]) => severity === 'high').length >= 2) {
    lines.push({ kind: 'severe', amount: -MULTIPLE_SEVERE_DISCOUNT });
  }
  return lines;
}

function cheapestTreatment(request: QuoteRequest): QuoteLine[] {
  const completePackages = keysOf(PACKAGES).filter((id) => PACKAGES[id].every((service) => request.services[service]));
  const combinations = completePackages.reduce<PackageId[][]>(
    (smaller, id) => [...smaller, ...smaller.map((combination) => [...combination, id])],
    [[]],
  );
  return combinations
    .map((packages) => treatmentLines(request, packages))
    .reduce((cheapest, option) => (sumOf(option) < sumOf(cheapest) ? option : cheapest));
}

export function calculateQuote(request: QuoteRequest): { lines: QuoteLine[]; total: number } | null {
  if (!keysOf(request.services).length) return null;
  const lines = cheapestTreatment(request);

  if (request.frequency !== 'one-time' && request.protection !== 'none') {
    lines.push({ kind: 'protection', id: request.protection, amount: PROTECTION_PRICES[request.protection] });
  }
  const promoDiscount = PROMO_DISCOUNTS.get(request.promoCode ?? '');
  if (request.promoCode && promoDiscount) {
    lines.push({ kind: 'promo', code: request.promoCode, amount: -Math.round(sumOf(lines) * promoDiscount) });
  }
  const frequencyDiscount = FREQUENCY_DISCOUNTS[request.frequency];
  if (frequencyDiscount) {
    lines.push({ kind: 'frequency', id: request.frequency, amount: -Math.round(sumOf(lines) * frequencyDiscount) });
  }
  return { lines, total: sumOf(lines) };
}

export function toggleService(services: QuoteRequest['services'], id: ServiceId): QuoteRequest['services'] {
  const { [id]: selected, ...others } = services;
  return selected ? others : { ...others, [id]: 'low' };
}
