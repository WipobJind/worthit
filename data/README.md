# Product data

One row per product in `products.csv`.

Don't open it in Excel, Numbers or Google Sheets, they change the barcode into a number like 8.85E+12. Edit it in VS Code.

Run these before you commit:

```
node scripts/check-products.mjs
node scripts/build-app-data.mjs
```

## Columns

- barcode - all the digits under the barcode
- product_name - name on the package, Thai is ok
- category - `meal` (frozen or ready-to-eat food) or `drink`. Meals are compared only with meals, drinks only with drinks. For drinks put the ml in net_weight_g (close enough, milk is about 1 g per ml)
- net_weight_g - weight of the whole pack
- price_baht - shelf price. If ALL Online shows a sale, use the normal (crossed-out) price. Last checked on ALL Online 5 Dec 2026. If it's not on ALL Online we took it from review posts (Lemon8, Pantip) or a supermarket site, and `source` says which and how old. Check those in store when you can. Leave it empty if we don't have it yet, the product still shows but isn't in "protein per baht"
- calories_kcal, protein_g, fat_g, carbohydrate_g, sugar_g, sodium_mg - numbers only, for the **whole pack**. If the label is per serving, multiply it out (e.g. label per 100 g, pack is 200 g, so x2). Leave empty if it's not on the label
- source - where you got it, e.g. `package photo` or `ALL Online`. Can leave empty, but it helps if someone asks where a number came from

If a value has a comma in it, put it in quotes.

## Photos

For products checked in store, put photos in `data/photos` named by barcode, e.g. `8850000000003_front.jpg`, `8850000000003_label.jpg`, `8850000000003_barcode.jpg`, `8850000000003_price.jpg`.

## Images

Front pictures for the app are in `app/assets/products`, named by barcode, e.g. `8858684526871.jpg`. 600 x 600 JPEG, white background.

## Updating the app

The app doesn't read `products.csv` directly. After changing the csv or adding/renaming a picture, run:

```
node scripts/build-app-data.mjs
```

It makes `app/src/data/products.json` (the products), `app/src/productImages.ts` (barcode -> picture) and `supabase/products.sql`. Run `products.sql` in the Supabase SQL Editor so phones get the new data (see `supabase/README.md`), and commit all of them so the others get it too.

If we don't have the barcode yet the file is named `allonline-<item number>.jpg`. The app skips these. Rename it to the barcode when we get it.

Most pictures come from ALL Online, Lotus's or Open Food Facts (people's phone photos, cropped to the package), so they're not ours. Fine for testing, but replace them with our own photos before real users.

## Checking

The check script catches typos (wrong barcode check digit, duplicates, sugar more than carbs, sodium in grams instead of mg, calories that don't add up).
