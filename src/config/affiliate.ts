import {CategoryId, IngredientId, RemedyModule} from '../types/remedy';

export const AMAZON_AFFILIATE_TAG = 'bastelar-21';
export const AMAZON_ES_ORIGIN = 'https://www.amazon.es';

export const AMAZON_AFFILIATE_LINK_PROPS = {
  target: '_blank' as const,
  rel: 'sponsored nofollow noopener' as const,
};

/**
 * Forces any Amazon URL (or search fallback) onto https://www.amazon.es
 * and guarantees the affiliate parameter tag=bastelar-21 is always present.
 */
export function enforceAmazonEsAffiliateUrl(rawUrl: string): string {
  try {
    const trimmed = rawUrl.trim();
    const parsed =
      trimmed.startsWith('http://') || trimmed.startsWith('https://')
        ? new URL(trimmed)
        : new URL(
            trimmed.startsWith('/') ? trimmed : `/s?k=${encodeURIComponent(trimmed)}`,
            AMAZON_ES_ORIGIN,
          );

    parsed.protocol = 'https:';
    parsed.hostname = 'www.amazon.es';
    parsed.port = '';
    parsed.searchParams.set('tag', AMAZON_AFFILIATE_TAG);

    return parsed.toString();
  } catch {
    const fallback = new URL('/s', AMAZON_ES_ORIGIN);
    fallback.searchParams.set('tag', AMAZON_AFFILIATE_TAG);
    return fallback.toString();
  }
}

/**
 * Builds a canonical Amazon España search URL using amazon.es-compatible
 * search keywords and enforces AMAZON_AFFILIATE_TAG.
 */
export function buildAmazonEsSearchUrl(searchQuery: string): string {
  const url = new URL('/s', AMAZON_ES_ORIGIN);
  url.searchParams.set('k', searchQuery.trim());
  url.searchParams.set('tag', AMAZON_AFFILIATE_TAG);
  return enforceAmazonEsAffiliateUrl(url.toString());
}

export type AffiliateProductId =
  | 'electricKettle'
  | 'aromaDiffuser'
  | 'heatingPad'
  | 'airFryer'
  | 'steamCleaner';

export interface AffiliateProductSpec {
  id: AffiliateProductId;
  searchQuery: string;
  href: string;
  imageSrc: string;
  approxPrice: string;
  relatedIngredients: IngredientId[];
  relatedCategories: CategoryId[];
}

export const AFFILIATE_PRODUCT_CATALOG: Record<AffiliateProductId, AffiliateProductSpec> = {
  electricKettle: {
    id: 'electricKettle',
    searchQuery: 'hervidor agua electrico acero inoxidable 1.7l',
    href: buildAmazonEsSearchUrl('hervidor agua electrico acero inoxidable 1.7l'),
    imageSrc: '/src/assets/images/electric_kettle_stainless_1796119612164.jpg',
    approxPrice: '~24,99 €',
    relatedIngredients: ['ginger', 'chamomile', 'honey', 'lemon', 'citric_acid'],
    relatedCategories: ['throat_breathing', 'kitchen_limescale', 'digestion_sleep'],
  },
  aromaDiffuser: {
    id: 'aromaDiffuser',
    searchQuery: 'difusor aceites esenciales humidificador ultrasonico',
    href: buildAmazonEsSearchUrl('difusor aceites esenciales humidificador ultrasonico'),
    imageSrc: '/src/assets/images/ultrasonic_aroma_diffuser_1796119612892.jpg',
    approxPrice: '~22,95 €',
    relatedIngredients: ['chamomile', 'lemon', 'ice_water'],
    relatedCategories: ['throat_breathing', 'pest_freshening', 'digestion_sleep'],
  },
  heatingPad: {
    id: 'heatingPad',
    searchQuery: 'almohadilla termica electrica espalda cervical',
    href: buildAmazonEsSearchUrl('almohadilla termica electrica espalda cervical'),
    imageSrc: '/src/assets/images/electric_heating_pad_1796119612961.jpg',
    approxPrice: '~29,90 €',
    relatedIngredients: ['salt', 'oats', 'aloe_vera'],
    relatedCategories: ['digestion_sleep', 'skin_bites'],
  },
  airFryer: {
    id: 'airFryer',
    searchQuery: 'freidora de aire sin aceite 5.5 litros',
    href: buildAmazonEsSearchUrl('freidora de aire sin aceite 5.5 litros'),
    imageSrc: '/src/assets/images/digital_air_fryer_1796119614262.jpg',
    approxPrice: '~59,99 €',
    relatedIngredients: ['baking_soda', 'white_vinegar', 'lemon'],
    relatedCategories: ['kitchen_limescale', 'digestion_sleep'],
  },
  steamCleaner: {
    id: 'steamCleaner',
    searchQuery: 'limpiador a vapor de mano multiusos',
    href: buildAmazonEsSearchUrl('limpiador a vapor de mano multiusos'),
    imageSrc: '/src/assets/images/handheld_steam_cleaner_1796119613790.jpg',
    approxPrice: '~34,95 €',
    relatedIngredients: ['white_vinegar', 'baking_soda', 'citric_acid'],
    relatedCategories: ['stains_laundry', 'kitchen_limescale', 'pest_freshening'],
  },
};

const PRODUCT_PRIORITY_ORDER: AffiliateProductId[] = [
  'electricKettle',
  'aromaDiffuser',
  'heatingPad',
  'steamCleaner',
  'airFryer',
];

/**
 * Selects top-converting Amazon.es products aligned with the active remedy
 * while maintaining broad everyday bestseller appeal.
 */
export function getContextualAffiliateProductIds(
  remedy: RemedyModule,
  limit = 2,
): AffiliateProductId[] {
  const scored = PRODUCT_PRIORITY_ORDER.map((id, idx) => {
    const spec = AFFILIATE_PRODUCT_CATALOG[id];
    let score = 0;

    for (const ing of remedy.ingredients) {
      if (spec.relatedIngredients.includes(ing)) {
        score += 3;
      }
    }
    if (spec.relatedCategories.includes(remedy.category)) {
      score += 2;
    }
    if (
      remedy.scope === 'wellness' &&
      (id === 'electricKettle' || id === 'aromaDiffuser' || id === 'heatingPad')
    ) {
      score += 1;
    }
    if (
      remedy.scope === 'household' &&
      (id === 'steamCleaner' || id === 'airFryer' || id === 'electricKettle')
    ) {
      score += 1;
    }

    return {id, score, idx};
  });

  scored.sort((a, b) => {
    if (b.score !== a.score) {
      return b.score - a.score;
    }
    return a.idx - b.idx;
  });

  return scored.slice(0, limit).map((item) => item.id);
}
