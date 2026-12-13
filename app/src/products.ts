// product data for the app.
// the app starts with the copy built into it (data/products.json, made from data/products.csv),
// then loads the latest list from Supabase. if there's no internet, or no Supabase keys in .env,
// it keeps using the built-in copy.
// this is the only file that talks to Supabase.

import { useSyncExternalStore } from 'react';
import builtIn from './data/products.json';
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

// where the list on screen came from
export type DataSource = 'built-in' | 'supabase';

let products = builtIn as Product[];
let byBarcode = indexByBarcode(products);
let dataSource: DataSource = 'built-in';
const listeners = new Set<() => void>();

function indexByBarcode(list: Product[]) {
  return new Map(list.map((p) => [p.barcode, p]));
}

function setProducts(list: Product[], from: DataSource) {
  products = list;
  byBarcode = indexByBarcode(list);
  dataSource = from;
  listeners.forEach((listener) => listener());
}

export function findProduct(code: string): Product | undefined {
  for (const variant of barcodeVariants(code)) {
    const product = byBarcode.get(variant);
    if (product) return product;
  }
  return undefined;
}

export function allProducts(): Product[] {
  return products;
}

export function productsInCategory(category: Category): Product[] {
  return products.filter((p) => p.category === category);
}

// whole-pack value -> value per 100 g
export function per100g(value: number | null, product: Product): number | null {
  if (value === null || !product.weightG) return null;
  return (value / product.weightG) * 100;
}

// screens that show products call this, so they redraw when the list from Supabase arrives
function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useProducts(): { products: Product[]; source: DataSource } {
  const list = useSyncExternalStore(subscribe, () => products);
  return { products: list, source: dataSource };
}

// ---- Supabase ----

const SUPABASE_URL = process.env.EXPO_PUBLIC_SUPABASE_URL?.replace(/\/+$/, '');
const SUPABASE_KEY = process.env.EXPO_PUBLIC_SUPABASE_KEY;

// a row of the products table, same names as the csv columns
type Row = {
  barcode: string;
  product_name: string;
  category: string | null;
  net_weight_g: number | string | null;
  price_baht: number | string | null;
  calories_kcal: number | string | null;
  protein_g: number | string | null;
  fat_g: number | string | null;
  carbohydrate_g: number | string | null;
  sugar_g: number | string | null;
  sodium_mg: number | string | null;
  source: string | null;
};

function toNumber(value: number | string | null): number | null {
  if (value === null || value === '') return null;
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}

function fromRow(row: Row): Product {
  return {
    barcode: String(row.barcode),
    name: row.product_name,
    category: row.category && row.category in CATEGORY_LABELS ? (row.category as Category) : null,
    weightG: toNumber(row.net_weight_g),
    priceBaht: toNumber(row.price_baht),
    kcal: toNumber(row.calories_kcal),
    proteinG: toNumber(row.protein_g),
    fatG: toNumber(row.fat_g),
    carbsG: toNumber(row.carbohydrate_g),
    sugarG: toNumber(row.sugar_g),
    sodiumMg: toNumber(row.sodium_mg),
    source: row.source,
  };
}

function supabaseHeaders(): Record<string, string> {
  const headers: Record<string, string> = { apikey: SUPABASE_KEY ?? '' };
  // the older "anon" keys (they start with eyJ) also have to be sent like this
  if (SUPABASE_KEY?.startsWith('eyJ')) headers.Authorization = `Bearer ${SUPABASE_KEY}`;
  return headers;
}

// loads the latest products from Supabase. the app calls this once when it starts.
// returns true if the list was updated.
export async function loadProducts(): Promise<boolean> {
  if (!SUPABASE_URL || !SUPABASE_KEY) return false;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10000);
  try {
    const response = await fetch(`${SUPABASE_URL}/rest/v1/products?select=*&order=barcode`, {
      headers: supabaseHeaders(),
      signal: controller.signal,
    });
    if (!response.ok) throw new Error(`Supabase answered ${response.status}`);
    const rows = (await response.json()) as Row[];
    // an empty table is probably a mistake, keep what we have
    if (!Array.isArray(rows) || rows.length === 0) return false;
    setProducts(rows.map(fromRow), 'supabase');
    return true;
  } catch (error) {
    console.warn('Could not load products from Supabase, using the built-in copy.', error);
    return false;
  } finally {
    clearTimeout(timer);
  }
}

// picture in Supabase Storage (bucket product-images, named by barcode).
// used for products that don't have a picture built into the app.
export function onlineImageUrl(barcode: string): string | null {
  if (!SUPABASE_URL) return null;
  return `${SUPABASE_URL}/storage/v1/object/public/product-images/${barcode}.jpg`;
}
