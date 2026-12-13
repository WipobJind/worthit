// ranking products by what the user cares about.
// products are only compared with products in the same category.
// everything is per 100 g, except protein per baht (whole pack protein / price).

import { per100g, Product } from './products';

export type PreferenceId = 'protein' | 'proteinPerBaht' | 'calories' | 'fat' | 'sugar' | 'sodium';
export type Choice = PreferenceId | 'custom';
export type Weights = Record<PreferenceId, number>;

type Preference = {
  label: string;
  better: 'higher' | 'lower';
  unit: string;
  decimals: number;
  value: (p: Product) => number | null;
};

export const PREFERENCES: Record<PreferenceId, Preference> = {
  protein: {
    label: 'High protein',
    better: 'higher',
    unit: 'g protein / 100 g',
    decimals: 1,
    value: (p) => per100g(p.proteinG, p),
  },
  proteinPerBaht: {
    label: 'Protein per baht',
    better: 'higher',
    unit: 'g protein / baht',
    decimals: 2,
    value: (p) => (p.proteinG !== null && p.priceBaht ? p.proteinG / p.priceBaht : null),
  },
  calories: {
    label: 'Low calories',
    better: 'lower',
    unit: 'kcal / 100 g',
    decimals: 0,
    value: (p) => per100g(p.kcal, p),
  },
  fat: {
    label: 'Low fat',
    better: 'lower',
    unit: 'g fat / 100 g',
    decimals: 1,
    value: (p) => per100g(p.fatG, p),
  },
  sugar: {
    label: 'Low sugar',
    better: 'lower',
    unit: 'g sugar / 100 g',
    decimals: 1,
    value: (p) => per100g(p.sugarG, p),
  },
  sodium: {
    label: 'Low sodium',
    better: 'lower',
    unit: 'mg sodium / 100 g',
    decimals: 0,
    value: (p) => per100g(p.sodiumMg, p),
  },
};

export const PREFERENCE_IDS = Object.keys(PREFERENCES) as PreferenceId[];

export const MAX_WEIGHT = 5;

export type RankedItem = {
  product: Product;
  rank: number; // 1 = best, same value = same rank
  value: number; // the measured value, or the 0-100 score for custom
};

export type Ranking = {
  items: RankedItem[];
  notRanked: Product[]; // missing a value we need
};

export function rankProducts(products: Product[], choice: Choice, weights: Weights): Ranking {
  return choice === 'custom' ? rankCustom(products, weights) : rankSingle(products, choice);
}

function rankSingle(products: Product[], id: PreferenceId): Ranking {
  const pref = PREFERENCES[id];
  const scored: Scored[] = [];
  const notRanked: Product[] = [];
  for (const product of products) {
    const value = pref.value(product);
    if (value === null || !Number.isFinite(value)) {
      notRanked.push(product);
    } else {
      scored.push({ product, value, goodness: pref.better === 'higher' ? value : -value });
    }
  }
  return { items: assignRanks(scored), notRanked };
}

// custom priorities: scale each chosen preference from 0 (worst) to 1 (best)
// among these products, then take the average using the user's weights.
function rankCustom(products: Product[], weights: Weights): Ranking {
  const chosen = PREFERENCE_IDS.filter((id) => weights[id] > 0);
  if (chosen.length === 0) return { items: [], notRanked: [] };

  const eligible: { product: Product; values: number[] }[] = [];
  const notRanked: Product[] = [];
  for (const product of products) {
    const values = chosen.map((id) => PREFERENCES[id].value(product));
    if (values.some((v) => v === null || !Number.isFinite(v))) {
      notRanked.push(product);
    } else {
      eligible.push({ product, values: values as number[] });
    }
  }

  const ranges = chosen.map((_, i) => {
    const all = eligible.map((e) => e.values[i]);
    return { min: Math.min(...all), max: Math.max(...all) };
  });
  const totalWeight = chosen.reduce((sum, id) => sum + weights[id], 0);

  const scored = eligible.map(({ product, values }) => {
    let sum = 0;
    chosen.forEach((id, i) => {
      const { min, max } = ranges[i];
      let scaled = 1; // everyone has the same value
      if (max > min) {
        scaled = PREFERENCES[id].better === 'higher' ? (values[i] - min) / (max - min) : (max - values[i]) / (max - min);
      }
      sum += weights[id] * scaled;
    });
    const score = (sum / totalWeight) * 100;
    return { product, value: score, goodness: score };
  });

  return { items: assignRanks(scored), notRanked };
}

type Scored = { product: Product; value: number; goodness: number };

function assignRanks(scored: Scored[]): RankedItem[] {
  const sorted = [...scored].sort(
    (a, b) => b.goodness - a.goodness || a.product.name.localeCompare(b.product.name),
  );
  return sorted.map((item) => ({
    product: item.product,
    value: item.value,
    rank: 1 + sorted.filter((other) => other.goodness > item.goodness + 1e-9).length,
  }));
}

export function formatRankValue(choice: Choice, value: number): string {
  if (choice === 'custom') return `score ${Math.round(value)}`;
  const pref = PREFERENCES[choice];
  return `${value.toFixed(pref.decimals)} ${pref.unit}`;
}
