// checks data/products.csv for mistakes
// usage: node scripts/check-products.mjs [file.csv]

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { parseCsv } from './csv.mjs';

const COLUMNS = [
  'barcode',
  'product_name',
  'category',
  'net_weight_g',
  'price_baht',
  'calories_kcal',
  'protein_g',
  'fat_g',
  'carbohydrate_g',
  'sugar_g',
  'sodium_mg',
  'source',
];
const CATEGORIES = ['frozen', 'ready-to-eat', 'drink'];
const NUTRIENTS = ['calories_kcal', 'protein_g', 'fat_g', 'carbohydrate_g', 'sugar_g', 'sodium_mg'];

const file = process.argv[2] ?? fileURLToPath(new URL('../data/products.csv', import.meta.url));
let text = readFileSync(file, 'utf8');

const errors = [];
const warnings = [];

// excel adds this at the start of the file
if (text.charCodeAt(0) === 0xfeff) {
  warnings.push('file looks like it was saved from Excel, check the barcodes');
  text = text.slice(1);
}

const records = parseCsv(text);
if (records.length === 0) {
  fail('file is empty');
}

const header = records[0].values.map((v) => v.trim());
if (header.join(',') !== COLUMNS.join(',')) {
  fail(`header row is wrong, it should be:\n${COLUMNS.join(',')}`);
}

const seenBarcodes = new Map();
let productCount = 0;

for (const { line, values } of records.slice(1)) {
  const err = (msg) => errors.push(`line ${line}: ${msg}`);
  const warn = (msg) => warnings.push(`line ${line}: ${msg}`);

  if (values.length !== COLUMNS.length) {
    err(`has ${values.length} columns, should be ${COLUMNS.length} (a comma in a name needs quotes)`);
    continue;
  }
  productCount++;
  const row = Object.fromEntries(COLUMNS.map((c, i) => [c, values[i].trim()]));

  // barcode
  const barcode = row.barcode;
  if (/e\+/i.test(barcode) || barcode.includes('.')) {
    err(`barcode ${barcode} got changed to a number (Excel?), type it again`);
  } else if (!/^\d+$/.test(barcode)) {
    err(`barcode ${barcode} should be digits only`);
  } else if (![8, 12, 13].includes(barcode.length)) {
    err(`barcode ${barcode} has ${barcode.length} digits, should be 13 (or 8 / 12)`);
  } else if (!hasValidCheckDigit(barcode)) {
    // 8 digit could be UPC-E which has a different check
    if (barcode.length === 8) warn(`barcode ${barcode} check digit looks wrong (ok if it's UPC-E)`);
    else err(`barcode ${barcode} check digit is wrong, probably a typo`);
  }
  if (seenBarcodes.has(barcode)) {
    err(`barcode ${barcode} is already on line ${seenBarcodes.get(barcode)}`);
  } else {
    seenBarcodes.set(barcode, line);
  }

  if (!row.product_name) err('product_name is empty');

  if (!CATEGORIES.includes(row.category)) {
    err(`category should be ${CATEGORIES.join(', ')}, got "${row.category}"`);
  }

  const netWeight = positiveNumber(row, 'net_weight_g', err);
  // no price yet is ok (check it in store), the product just isn't in "protein per baht"
  if (row.price_baht === '') warn('price_baht is empty, check it in store');
  else positiveNumber(row, 'price_baht', err);

  const n = {};
  for (const name of NUTRIENTS) {
    if (row[name] === '') {
      warn(`${name} is empty`);
    } else if (!isNumber(row[name])) {
      err(`${name} should be a number only, got "${row[name]}"`);
    } else {
      n[name] = Number(row[name]);
    }
  }

  // nutrition is always for the whole pack
  const grams = netWeight;

  // numbers that can't be right
  const p = n.protein_g;
  const f = n.fat_g;
  const c = n.carbohydrate_g;
  if (grams !== null && (p ?? 0) + (f ?? 0) + (c ?? 0) > grams) {
    err(`protein + fat + carbs is more than ${grams} g`);
  }
  if (grams !== null && n.sodium_mg !== undefined && n.sodium_mg / 1000 > grams) {
    err('sodium is too high, it should be in mg');
  }
  if (n.sugar_g !== undefined && c !== undefined && n.sugar_g > c) {
    err('sugar is more than carbohydrate');
  }
  if (p !== undefined && f !== undefined && c !== undefined && n.calories_kcal >= 50) {
    const estimate = 4 * p + 4 * c + 9 * f;
    if (Math.abs(estimate - n.calories_kcal) / n.calories_kcal > 0.3) {
      warn(`calories ${n.calories_kcal} but protein/fat/carbs give about ${Math.round(estimate)}, check for typo`);
    }
  }

}

for (const e of errors) console.log(`ERROR   ${e}`);
for (const w of warnings) console.log(`WARNING ${w}`);
console.log(`\n${productCount} products. ${errors.length} errors, ${warnings.length} warnings.`);
process.exit(errors.length ? 1 : 0);

function fail(message) {
  console.log(`ERROR   ${message}`);
  process.exit(1);
}

function isNumber(value) {
  return /^\d+(\.\d+)?$/.test(value);
}

function positiveNumber(row, name, err) {
  const value = row[name];
  if (value === '') {
    err(`${name} is empty`);
    return null;
  }
  if (!isNumber(value) || Number(value) <= 0) {
    err(`${name} should be a number more than 0, got "${value}"`);
    return null;
  }
  return Number(value);
}

// same as app/src/barcode.ts
function hasValidCheckDigit(code) {
  const digits = code.split('').map(Number);
  const checkDigit = digits.pop();
  let sum = 0;
  digits.reverse().forEach((digit, i) => {
    sum += i % 2 === 0 ? digit * 3 : digit;
  });
  return (10 - (sum % 10)) % 10 === checkDigit;
}
