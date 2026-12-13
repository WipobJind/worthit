# Drafts (not checked yet)

Data found online on 30 Nov 2026. Nothing here is verified. Don't copy a row into `products.csv` until someone has checked it against the package or the source.

## online-drafts.csv

43 CP / 7-Eleven products that are still missing something. 14 non-CP or newer meals (Creator, Meat Zero, Vg4love, Reo's Deli, Alfredo, BKP, Sipso, Jade Dragon) were added from ALL Online on 6 Dec 2026; most only show the front summary box (no protein or carbs). The 10 complete ones (barcode, picture, price, all nutrition) were moved to `products.csv` on 30 Nov 2026. ข้าวหมูย่างเกลือ was moved on 5 Dec 2026 without a price.

Same columns as `products.csv` plus two extra:

- `still_needed` - what is missing (barcode, price, protein...)
- `notes` - anything odd we found

`source` says where each value came from. "agree" means two sources gave the same numbers.

Prices are from ALL Online, checked again on 5 Dec 2026. Some are on sale online, so check the shelf price.

Category is a guess from how the product is stored. Chilled (2-6C) = `ready-to-eat`, frozen (-18C) = `frozen`. Check the package.

## open-food-facts-cp.csv

Every Thai CP / 7-Eleven product we found on Open Food Facts (about 300). Use it in the store: scan a product, look up the barcode here, and you get the name and rough nutrition to check against the label.

The numbers here were typed by volunteers. In our checks some were wrong or from an old recipe, so always use the label.

Open Food Facts data is under the ODbL licence. If we copy their data into our database we have to credit them and share our database the same way. Safer: use it to find products, then enter the numbers from the package ourselves.

## Moving a row into products.csv

1. Check the values against the package (or the photo/page in `source`).
2. Fill in the missing ones.
3. Copy the row without the `still_needed` and `notes` columns.
4. Run `node scripts/check-products.mjs`.
