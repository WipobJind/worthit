// makes the app's data from data/products.csv and the pictures in app/assets/products
// usage: node scripts/build-app-data.mjs
// run it again after changing products.csv or adding a picture
//
// writes:
//   app/src/data/products.json  - the products
//   app/src/productImages.ts    - barcode -> picture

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

const noPicture = products.filter((p) => !barcodes.includes(p.barcode));
if (noPicture.length > 0) problems.push(`no picture for: ${noPicture.map((p) => p.barcode).join(', ')}`);

for (const p of problems) console.log(`note: ${p}`);
