# Supabase

The app reads products from Supabase, so we can change prices and add products without making a new app version.

`data/products.csv` is still the master copy. Don't edit products in the Supabase dashboard, they get replaced the next time someone runs `products.sql`.

If the app can't reach Supabase (no internet, or no `.env`), it uses the copy built into the app, so it always works.

## Files

- `schema.sql` - makes the `products` table (same columns as the csv), lets the app read it but not change it, and makes the `product-images` bucket for pictures. Run once.
- `products.sql` - every product from `products.csv`. Made by `node scripts/build-app-data.mjs`, don't edit it by hand.

## Setting it up (once)

1. Make a free account at supabase.com and create a new project (region: Singapore is closest).
2. Open **SQL Editor**, paste all of `schema.sql`, press **Run**.
3. New query, paste all of `products.sql`, press **Run**. Check in **Table Editor** that `products` has every row.
4. Get the project URL and the **Publishable key** (Project Settings -> API Keys; the old "anon" key works too). Never use the secret / service_role key in the app.
5. In the `app` folder, copy `.env.example` to `.env` and fill in both values.
6. Restart Expo with `npx expo start --clear`. Open **All products**: it should say "Products from the online database".

Teammates need the same `.env` file (send it in the group chat, it's not on GitHub). Without it the app still works with the built-in copy.

## Changing products

1. Edit `data/products.csv`
2. `node scripts/check-products.mjs`
3. `node scripts/build-app-data.mjs`
4. Run the new `supabase/products.sql` in the SQL Editor
5. Commit

Phones get the new data next time the app opens.

## Pictures

Pictures of the products we have now are built into the app. For a product added later, upload its front picture to the **product-images** bucket (Storage), named by barcode like `8858684526871.jpg` (600 x 600). The app shows it without a new app version.
