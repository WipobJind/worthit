// makes the app's data from data/products.csv and the pictures in app/assets/products
// usage: node scripts/build-app-data.mjs
// run it again after changing products.csv or adding a picture
//
// writes:
//   app/src/data/products.json  - the products (the copy built into the app)
//   app/src/productImages.ts    - barcode -> picture
//   supabase/products.sql       - the same products for the Supabase database

import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { parseCsv } from './csv.mjs';

const path = (p) => fileURLToPath(new URL(p, import.meta.url));

// products

const records = parseCsv(readFileSync(path('../data/products.csv'), 'utf8').replace(/^﻿/, ''));
const header = records[0].values.map((v) => v.trim());

const number = (value) => (value === '' || value === undefined ? null : Number(value));

const products = [];
const problems = [];
for (const { line, values } of records.slice(1)) {
  const row = Object.fromEntries(header.map((name, i) => [name, (values[i] ?? '').trim()]));
  if (!/^\d+$/.test(row.barcode) || !row.product_name) {
    problems.push(`line ${line}: skipped, no barcode or name`);
    continue;
  }
  products.push({
    barcode: row.barcode,
    name: row.product_name,
    category: row.category || null,
    weightG: number(row.net_weight_g),
    priceBaht: number(row.price_baht),
    kcal: number(row.calories_kcal),
    proteinG: number(row.protein_g),
    fatG: number(row.fat_g),
    carbsG: number(row.carbohydrate_g),
    sugarG: number(row.sugar_g),
    sodiumMg: number(row.sodium_mg),
    source: row.source || null,
  });
  if (!row.category) problems.push(`line ${line}: no category, it won't be ranked`);
  if (!row.price_baht) problems.push(`line ${line}: no price, it won't be in "protein per baht"`);
}

mkdirSync(path('../app/src/data/'), { recursive: true });
writeFileSync(path('../app/src/data/products.json'), JSON.stringify(products, null, 2) + '\n');
console.log(`${products.length} products`);

// pictures, only files named by barcode (e.g. 8858684526871.jpg)

const files = readdirSync(path('../app/assets/products/')).filter((n) => n.endsWith('.jpg')).sort();
const barcodes = files.filter((n) => /^\d+\.jpg$/.test(n)).map((n) => n.slice(0, -4));

// metro needs a fixed path in each require(), so every picture gets its own line
const lines = barcodes.map((code) => `  '${code}': require('../assets/products/${code}.jpg'),`);

writeFileSync(
  path('../app/src/productImages.ts'),
  `// made by scripts/build-app-data.mjs, don't edit by hand

import type { ImageSourcePropType } from 'react-native';

const images: Record<string, ImageSourcePropType> = {
${lines.join('\n')}
};

// front picture for a barcode, or undefined if we don't have one
export function getProductImage(barcode: string): ImageSourcePropType | undefined {
  return images[barcode];
}
`,
);
console.log(`${barcodes.length} pictures`);

// sql for supabase: run it in the SQL editor, it replaces every product with the ones in the csv

const sqlText = (value) => (value === null ? 'null' : `'${String(value).replace(/'/g, "''")}'`);
const sqlNumber = (value) => (Number.isFinite(value) ? String(value) : 'null');

const sqlRows = products.map((p) =>
  [
    sqlText(p.barcode),
    sqlText(p.name),
    sqlText(p.category),
    sqlNumber(p.weightG),
    sqlNumber(p.priceBaht),
    sqlNumber(p.kcal),
    sqlNumber(p.proteinG),
    sqlNumber(p.fatG),
    sqlNumber(p.carbsG),
    sqlNumber(p.sugarG),
    sqlNumber(p.sodiumMg),
    sqlText(p.source),
  ].join(', '),
);

const sql = `-- made by scripts/build-app-data.mjs from data/products.csv, don't edit by hand.
-- run it in the Supabase SQL editor (after schema.sql). it replaces every product.

begin;

delete from public.products;
${
  sqlRows.length === 0
    ? ''
    : `
insert into public.products
  (barcode, product_name, category, net_weight_g, price_baht, calories_kcal, protein_g, fat_g, carbohydrate_g, sugar_g, sodium_mg, source)
values
${sqlRows.map((r) => `  (${r})`).join(',\n')};
`
}
commit;
`;

mkdirSync(path('../supabase/'), { recursive: true });
writeFileSync(path('../supabase/products.sql'), sql);
console.log(`supabase/products.sql written`);

const noPicture = products.filter((p) => !barcodes.includes(p.barcode));
if (noPicture.length > 0) problems.push(`no picture for: ${noPicture.map((p) => p.barcode).join(', ')}`);

for (const p of problems) console.log(`note: ${p}`);
