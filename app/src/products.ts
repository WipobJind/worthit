// product data for the app.
// for now it comes from data/products.csv (scripts/build-app-data.mjs makes data/products.json).
// when we move to Supabase, only this file should need to change.

import data from './data/products.json';
import { barcodeVariants } from './barcode';

export type Category = 'frozen' | 'ready-to-eat' | 'drink';

// nutrition is for the whole pack
export type Product = {
  barcode: string;
  name: string;
  category: Category | null;
  weightG: number | null;
  priceBaht: number | null;
  kcal: number | null;
  proteinG: number | null;
  fatG: number | null;
  carbsG: number | null;
  sugarG: number | null;
  sodiumMg: number | null;
  source: string | null;
};

export const CATEGORY_LABELS: Record<Category, string> = {
  'ready-to-eat': 'Ready-to-eat',
  frozen: 'Frozen',
  drink: 'Drink',
};

export const products = data as Product[];

const byBarcode = new Map(products.map((p) => [p.barcode, p]));

export function findProduct(code: string): Product | undefined {
  for (const variant of barcodeVariants(code)) {
    const product = byBarcode.get(variant);
    if (product) return product;
  }
  return undefined;
}

export function productsInCategory(category: Category): Product[] {
  return products.filter((p) => p.category === category);
}

// whole-pack value -> value per 100 g
export function per100g(value: number | null, product: Product): number | null {
  if (value === null || !product.weightG) return null;
  return (value / product.weightG) * 100;
}
