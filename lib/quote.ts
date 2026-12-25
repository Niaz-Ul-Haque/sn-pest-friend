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

export const keysOf = <Key extends string>(record: Record<Key, unknown>) => Object.keys(record) as Key[];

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

export const SECOND_BED_BUG_TREATMENT = 75;

export const PACKAGES: Record<PackageId, ServiceId[]> = {
  'rodent-family': ['mice', 'rats'],
  'crawling-defense': ['ants', 'spiders', 'cockroaches'],
  'general-guard': ['ants', 'spiders', 'mice'],
};

export const SEVERITY_MULTIPLIERS: Record<Severity, number> = { low: 1, medium: 1.2, high: 1.5, 'no-idea': 1.25 };
export const PROTECTION_PRICES: Record<ProtectionPlan, number> = { none: 0, '4-month': 40, '6-month': 50, '1-year': 60 };
export const FREQUENCY_DISCOUNTS: Record<Frequency, number> = { 'one-time': 0, seasonal: 0.2, monthly: 0.3 };
export const PROMO_DISCOUNTS: Record<string, number> = { SILVER10: 0.1, SAVE20: 0.2 };
export const MULTIPLE_SEVERE_DISCOUNT = 50;

export interface QuoteRequest {
  property: PropertyType;
  frequency: Frequency;
  protection: ProtectionPlan;
  packages: PackageId[];
  services: Partial<Record<ServiceId, Severity>>;
  promoCode?: string;
}

export type QuoteLine =
  | { kind: 'package'; id: PackageId; amount: number }
  | { kind: 'service'; id: ServiceId; severity: Severity; amount: number }
  | { kind: 'protection'; id: ProtectionPlan; amount: number }
  | { kind: 'severe'; amount: number }
  | { kind: 'promo'; code: string; amount: number }
  | { kind: 'frequency'; id: Frequency; amount: number };

export function calculateQuote(request: QuoteRequest): { lines: QuoteLine[]; total: number } | null {
  const prices = PRICES[request.property];
  const packagedServices = new Set(request.packages.flatMap((id) => PACKAGES[id]));
  const services = Object.entries(request.services) as [ServiceId, Severity][];
  if (!request.packages.length && !services.length) return null;

  const lines: QuoteLine[] = [
    ...request.packages.map((id) => ({ kind: 'package' as const, id, amount: prices[id] })),
    ...services
      .filter(([id]) => !packagedServices.has(id))
      .map(([id, severity]) => ({
        kind: 'service' as const, id, severity, amount: Math.round(prices[id] * SEVERITY_MULTIPLIERS[severity]),
      })),
  ];
  const subtotal = () => lines.reduce((sum, line) => sum + line.amount, 0);

  if (request.frequency !== 'one-time' && request.protection !== 'none') {
    lines.push({ kind: 'protection', id: request.protection, amount: PROTECTION_PRICES[request.protection] });
  }
  if (services.filter(([, severity]) => severity === 'high').length >= 2) {
    lines.push({ kind: 'severe', amount: -MULTIPLE_SEVERE_DISCOUNT });
  }
  const promoDiscount = PROMO_DISCOUNTS[request.promoCode ?? ''];
  if (request.promoCode && promoDiscount) {
    lines.push({ kind: 'promo', code: request.promoCode, amount: -Math.round(subtotal() * promoDiscount) });
  }
  const frequencyDiscount = FREQUENCY_DISCOUNTS[request.frequency];
  if (frequencyDiscount) {
    lines.push({ kind: 'frequency', id: request.frequency, amount: -Math.round(subtotal() * frequencyDiscount) });
  }
  return { lines, total: subtotal() };
}

type Selection = Pick<QuoteRequest, 'packages' | 'services'>;

function completedPackages(services: Selection['services']): PackageId[] {
  return (Object.keys(PACKAGES) as PackageId[]).filter((id) => PACKAGES[id].every((service) => services[service]));
}

export function togglePackage({ packages, services }: Selection, id: PackageId): Selection {
  if (packages.includes(id)) {
    const remaining = packages.filter((other) => other !== id);
    const stillPackaged = new Set(remaining.flatMap((other) => PACKAGES[other]));
    const kept = Object.entries(services).filter(
      ([service]) => !PACKAGES[id].includes(service as ServiceId) || stillPackaged.has(service as ServiceId),
    );
    return { packages: remaining, services: Object.fromEntries(kept) };
  }
  const added = Object.fromEntries(PACKAGES[id].map((service) => [service, services[service] ?? 'medium']));
  return { packages: [...packages, id], services: { ...services, ...added } };
}

export function toggleService({ packages, services }: Selection, id: ServiceId): Selection {
  if (services[id]) {
    const { [id]: _removed, ...kept } = services;
    return { packages: packages.filter((packageId) => !PACKAGES[packageId].includes(id)), services: kept };
  }
  const next = { ...services, [id]: 'medium' as const };
  return { packages: [...new Set([...packages, ...completedPackages(next)])], services: next };
}
