# WorthIt

App for CP frozen and ready-to-eat products at 7-Eleven. Scan the barcode to see nutrition and price, and see how it ranks against other CP products (protein, calories, sugar, etc).

AU CS/IT Senior Project.

## Setup

You need Node.js and the Expo Go app on your phone.

```
git clone https://github.com/WipobJind/worthit.git
cd worthit/app
npm install
npx expo start
```

Scan the QR code with Expo Go (Android) or the camera app (iPhone). Phone and laptop need to be on the same wifi. If it doesn't connect try `npx expo start --tunnel`.

After pulling, run `npm install` again if package.json changed.

For the online database, put the `.env` file (from the group chat) in the `app` folder. Without it the app uses the product list built into it. See `supabase/README.md`.

## Using the app

- Scan a barcode, or tap **Type barcode** if the camera can't read it.
- Tap **All products** to open any product without having the package.
- On a product, pick what matters to you (high protein, low sugar...) to see how it ranks against similar products. **Custom priorities** lets you mix them.

## Changing the data

Edit `data/products.csv` (see `data/README.md`), then:

```
node scripts/check-products.mjs
node scripts/build-app-data.mjs
```

The second one updates the data inside the app and writes `supabase/products.sql`. Run that file in the Supabase SQL Editor so phones get the new data, then commit everything it changed.

## Database

Supabase, set up with the files in `supabase/`. The app only reads from it (`app/src/products.ts`). How to set it up and update it: `supabase/README.md`.

## Folders

- `app` - the mobile app. Screens are in `app/src/app`, ranking is in `app/src/ranking.ts`
- `data` - products.csv, package photos and drafts
- `scripts` - check the csv and build the app data
- `supabase` - database setup and the product data for it
- `docs` - test notes
