export type VerificationStatus = '已核验' | '部分核验' | '待核验';

export interface AirportPlan {
  planName: string;
  price: string;
  trafficQuota: string;
  trafficCycle: string;
  billingMethod: string;
  recommended?: boolean;
}

export interface AirportBrand {
  slug: string;
  name: string;
  shortSummary: string;
  officialWebsite: string;
  registerUrl: string;
  promoCode?: string;
  featuredPlanNote?: string;
  rankingReason: string;
  reviewPath?: string;
  displayOrder: number;
  plans: AirportPlan[];
  lineTypes: string[];
  protocols: string[];
  supportedClients: string[];
  ipTypes: string[];
  features: string[];
  suitableFor: string[];
  pros: string[];
  cons: string[];
  officialSources: string[];
  verificationStatus: VerificationStatus;
  lastVerifiedDate: string;
  updatedAt: string;
  featuredInRecommend: boolean;
  allowPurchaseCta: boolean;
  notes?: string;
}

const EXCLUDED_BRAND_NAMES = new Set([
  'quanta net',
  'peakroute',
  'orbit link',
  'lumen cloud',
]);

const airportModules = import.meta.glob<{ default: AirportBrand }>(
  '../data/airports/*.json',
  { eager: true }
);

function isExcluded(brand: AirportBrand): boolean {
  const normalizedName = brand.name.trim().toLowerCase();
  const normalizedSlug = brand.slug.trim().toLowerCase();
  return (
    EXCLUDED_BRAND_NAMES.has(normalizedName) ||
    EXCLUDED_BRAND_NAMES.has(normalizedSlug)
  );
}

export function getAllAirports(): AirportBrand[] {
  const list: AirportBrand[] = [];
  for (const mod of Object.values(airportModules)) {
    const item = mod.default;
    if (!item || !item.slug || !item.name) continue;
    if (isExcluded(item)) continue;
    list.push(item);
  }
  return list.sort((a, b) => {
    if (a.displayOrder !== b.displayOrder) {
      return a.displayOrder - b.displayOrder;
    }
    return a.name.localeCompare(b.name, 'zh-CN');
  });
}

export function getRecommendedAirports(): AirportBrand[] {
  return getAllAirports().filter((item) => item.featuredInRecommend);
}

export function getAirportBySlug(slug: string): AirportBrand | undefined {
  return getAllAirports().find((item) => item.slug === slug);
}

export function getUniqueAirportFacets() {
  const airports = getAllAirports();
  const lineTypes = new Set<string>();
  const protocols = new Set<string>();
  const clients = new Set<string>();
  const ipTypes = new Set<string>();

  for (const a of airports) {
    a.lineTypes.forEach((v) => lineTypes.add(v));
    a.protocols.forEach((v) => protocols.add(v));
    a.supportedClients.forEach((v) => clients.add(v));
    a.ipTypes.forEach((v) => ipTypes.add(v));
  }

  return {
    lineTypes: Array.from(lineTypes),
    protocols: Array.from(protocols),
    clients: Array.from(clients),
    ipTypes: Array.from(ipTypes),
  };
}

export function canShowPurchaseCta(brand: AirportBrand): boolean {
  return (
    brand.allowPurchaseCta &&
    Boolean(brand.registerUrl) &&
    brand.registerUrl !== '待核验' &&
    brand.registerUrl.startsWith('http')
  );
}
