-- made by scripts/build-app-data.mjs from data/products.csv, don't edit by hand.
-- run it in the Supabase SQL editor (after schema.sql). it replaces every product.

begin;

delete from public.products;

insert into public.products
  (barcode, product_name, category, net_weight_g, price_baht, calories_kcal, protein_g, fat_g, carbohydrate_g, sugar_g, sodium_mg, source)
values
  ('8850329101290', 'Meiji High Protein Active Strawberry', 'drink', 350, 52, 190, 32, 2, 10, 6, 95, 'nutrition: package photo; price: 7-Eleven shelf tag in a Lemon8 post Oct 2025, Tops also 52'),
  ('9415007060185', 'Anlene Protein Plus Lactose Free Mixed Berry', 'drink', 340, 49, 180, 32, 2.5, 7, 4, 270, 'nutrition: package photo; price: Wongnai 7-Eleven protein drinks list 2026, 49 at 7-Eleven'),
  ('8859488111140', 'HooRay Protein Shake Lactose Free Strawberry', 'drink', 340, 49, 260, 33, 3.5, 23, 6, 160, 'nutrition: package photo; price: Tops, Big C and Lotus''s 49 (supermarket, not 7-Eleven)'),
  ('8859473101422', 'Sunshine Dairy High Protein Lactose Free Milk Strawberry', 'drink', 340, 45, 250, 33, 5, 16, 7, 120, 'nutrition: package photo; price: ALL Online pack of 3 for 135 baht, divided by 3 (5 Dec 2026)'),
  ('8859622222053', 'Yendrink Protein Blend Olympus Taro Milk Tea', 'drink', 300, 42, 200, 27, 4, 15, 14, 490, 'nutrition: package photo; price: Lemon8 review in a 7-Eleven Jul 2026 (Yendrink x Nose Tea)'),
  ('8858684526871', 'ข้าวหมูกระเทียมไข่ดาว (ตรา อีซี่โก)', 'ready-to-eat', 250, 49, 390, 22, 10, 56, 3, 520, 'ALL Online label photo + Open Food Facts (both agree); name, weight, price: ALL Online item 367920'),
  ('8858684527977', 'แกงเขียวหวานอกไก่และข้าวหอมมะลิ (ตรา เชฟแคร์ส)', 'ready-to-eat', 275, 49, 350, 19, 6, 56, 6, 900, 'Open Food Facts label photo; barcode also on ALL Online photo; name, weight, price: ALL Online item 334743'),
  ('8858684527229', 'ไก่ทิกก้ามาซาล่าและข้าวหุงขมิ้น (ตรา เชฟแคร์ส)', 'ready-to-eat', 290, 69, 480, 26, 11, 70, 11, 1370, 'barcode: ALL Online photo; nutrition: Open Food Facts (typed, has label photo); name, weight, price: ALL Online item 325208'),
  ('8859098701779', 'โดซิรัก ข้าวหมูเกาหลี (ตรา อีซี่โก บาย แฮปปี้เชฟ)', 'ready-to-eat', 300, 65, 440, 20, 6, 76, 8, 1040, 'ALL Online summary box + Open Food Facts (agree); name, weight, price: ALL Online item 350269'),
  ('8859098701601', 'รามยอนซุปสไตล์เกาหลี (ตรา แฮปปี้เชฟ)', 'ready-to-eat', 355, 59, 420, 19, 16, 49, 7, 2160, 'ALL Online summary box + Open Food Facts (agree); name, weight, price: ALL Online item 356048'),
  ('8859098701656', 'รามยอนชิคเก้นสไปซี่ครีมมี่ (ตรา แฮปปี้เชฟ)', 'ready-to-eat', 210, 49, 380, 15, 14, 49, 11, 890, 'ALL Online summary box + Open Food Facts (agree); name, weight, price: ALL Online item 325207'),
  ('8858684518470', 'สุกี้ไก่ขลุกขลิก (ตรา อีซี่ ช้อยส์)', 'ready-to-eat', 250, 49, 270, 13, 9, 33, 8, 1220, 'Open Food Facts label photo (checked); barcode also on ALL Online photo; name, weight, price: ALL Online item 355384'),
  ('8858684519071', 'ข้าวพะแนงอกไก่และทอดมัน (ตรา อีซี่ ช้อยส์)', 'ready-to-eat', 275, 49, 420, 16, 12, 63, 6, 870, 'Open Food Facts label photo (checked); barcode also on ALL Online photo; name, weight, price: ALL Online item 366567'),
  ('8858684507320', 'สปาเก็ตตี้หอยลายผัดพริกเผา (ตรา อีซี่โก)', 'ready-to-eat', 210, 55, 340, 13, 9, 52, 11, 1220, 'Open Food Facts label photo (2026) + ALL Online front box (agree); name, weight, price: ALL Online item 328204 (normal price, on sale online for 45)'),
  ('8858684511839', 'ข้าวแกงกะหรี่ญี่ปุ่นหมูคูโรบูตะ (ตรา ซีพี)', 'frozen', 290, 65, 410, 13, 13, 61, 3, 780, 'Open Food Facts label photo (2022); name, weight, price: ALL Online item 547383'),
  ('8850653797190', 'ข้าวกล้องต้มไก่ทรงเครื่อง (ตรา ซีพี บาลานซ์)', 'frozen', 300, 67, 150, 9, 2, 23, 0, 710, 'Open Food Facts label photo (checked); 150 kcal also on ALL Online front; name, weight, price: ALL Online item 492799'),
  ('8851351385153', 'ข้าวไก่กระเทียม อิ่มคุ้ม (ตรา อีซี่โก)', 'ready-to-eat', 320, 39, 570, 24, 10, 98, 5, 840, 'Open Food Facts label photo (2026); price: 7-Eleven shelf photo in a Lemon8 post Feb 2025'),
  ('8850653180121', 'ข้าวไก่ย่างถ่าน (ตรา อีซี่โก)', 'ready-to-eat', 205, null, 320, 15, 4.5, 54, 9, 630, 'Open Food Facts label photo (2026); no price yet (not found online), check in store'),
  ('8851351387935', 'ข้าวหอมมันปูกะเพราอกไก่ (ตรา อีซี่โก)', 'ready-to-eat', 270, 59, 460, 28, 9, 66, 4, 690, 'Open Food Facts label photo (2026); newest photos (Sep 2026) incl. front box agree; an older 2025 version said 420 kcal; price: 7-Eleven Thailand TikTok Jan 2025 and Lemon8 Feb 2024'),
  ('8858684508211', 'ข้าวปลาราดพริก (ตรา อีซี่ ช้อยส์)', 'ready-to-eat', 230, 47, 370, 21, 5, 60, 7, 630, 'Open Food Facts label photo (2026); front box agrees; price: 7-Eleven shelf photo in a Lemon8 post Feb 2025'),
  ('8851351380813', 'ผัดซีอิ๊วหมู (ตรา อีซี่โก)', 'ready-to-eat', 250, 45, 520, 12, 22, 68, 15, 1380, 'Open Food Facts label photo (2026); front box and 250 g on pack agree; price: Lemon8 Feb and Sep 2025, Pantip Nov 2024'),
  ('8851351386983', 'ข้าวซอยไก่ (ตรา อีซี่โก)', 'ready-to-eat', 415, 59, 440, 25, 15, 51, 6, 1680, 'Open Food Facts label photo (2025); price: Lemon8 Aug 2025, Pantip Apr 2025'),
  ('8851351388291', 'ข้าวหน้าปูอัดไข่หวานใส่กุ้ง ไข่กุ้ง และซอสสไปซี่มายองเนส (ตรา อีซี่โก)', 'ready-to-eat', 200, 45, 370, 8, 9, 64, 8, 560, 'Open Food Facts label photo (2025); price: shelf tag in a Lemon8 post May 2025'),
  ('8851351393356', 'ข้าวปลาซาบะย่างซีอิ้ว (ตรา อีซี่โก)', 'ready-to-eat', 215, 59, 450, 14, 18, 57, 4, 490, 'Open Food Facts label photo (2025); front box agrees; price: Lemon8 review Jan 2025'),
  ('8851351382374', 'ข้าวหมูย่างเกลือ (ตรา อีซี่โก)', 'ready-to-eat', 250, 65, 540, 14, 20, 78, 1, 640, 'Open Food Facts label photo (2025); 250 g printed on box; price: Pantip Sep 2024, 7-Eleven shelf photo in a Lemon8 post Feb 2025'),
  ('8851351388734', 'ข้าวเหนียวหมูทอดสไตล์ชาววัง (ตรา อีซี่โก)', 'ready-to-eat', 125, 32, 260, 11, 5, 42, 2, 300, 'Open Food Facts label photo (2025); price: Lemon8 reviews Mar and May 2024 (old, check in store)'),
  ('8858684522088', 'ต้มเลือดหมู (ตรา อีซี่โก)', 'ready-to-eat', 320, 45, 180, 18, 9, 6, 2, 1200, 'Open Food Facts label photo (2025); 320 g printed on cup; price: Pantip review Aug 2025'),
  ('8851351385863', 'บะหมี่เกี๊ยวหมูแดง (ตรา อีซี่โก)', 'ready-to-eat', 265, 47, 430, 20, 11, 61, 13, 1270, 'Open Food Facts label photo (2025); label says 1 box = 265 g; a 2024 box was 260 g with less sodium; price: Lemon8 Nov 2024, Feb and Mar 2025'),
  ('8851351394360', 'เกี๊ยวน้ำหมู (ตรา อีซี่โก)', 'ready-to-eat', 190, null, 170, 9, 5, 22, 5, 1360, 'Open Food Facts label photo (2025); newer photo (Nov 2025) agrees; no price yet (not found online), check in store'),
  ('8850269481872', 'ข้าวต้มหมู (ตรา อีซี่โก)', 'ready-to-eat', 350, 39, 180, 10, 1.5, 31, 3, 920, 'Open Food Facts label photo (2024); price: ALL Online Jul-Sep 2025 (page gone now), TrueID review'),
  ('8851351386587', 'ยำวุ้นเส้นทะเล (ตรา อีซี่โก)', 'ready-to-eat', 320, 59, 270, 11, 1.5, 52, 15, 1890, 'Open Food Facts label photo (2024); price: Pantip Nov 2024, Lemon8 Aug and Dec 2024'),
  ('8851351381155', 'ข้าวกล้องหอมมะลิ (ตรา อีซี่โก)', 'ready-to-eat', 150, null, 270, 5, 3, 55, 0, 10, 'Open Food Facts label photo (2026); no price yet (not found online), check in store'),
  ('8851351387720', 'ข้าวญี่ปุ่นผสมข้าวบาร์เลย์ (ตรา อีซี่โก)', 'ready-to-eat', 175, null, 310, 4, 2, 68, 0, 15, 'Open Food Facts label photo (2024); front box agrees; no price yet (not found online), check in store'),
  ('8851351014091', 'ขนมจีบหมูไข่เค็ม (ตรา อีซี่โก)', 'ready-to-eat', 104, null, 250, 13, 14, 18, 3, 620, 'Open Food Facts label photo (2026); front box agrees; no price yet (not found online), check in store'),
  ('8850051017463', 'จัมโบ้บิ๊กเปาไส้หมูสับไข่เค็ม (ตรา อีซี่เทส)', 'ready-to-eat', 120, null, 310, 10, 12, 41, 7, 410, 'Open Food Facts label photo (2024); front box agrees; no price yet (not found online), check in store'),
  ('8858867828402', 'เบอร์ริโต้ซุปเปอร์ชีส (ตรา อีซี่โก)', 'ready-to-eat', 53, null, 150, 6, 7, 16, 3, 290, 'Open Food Facts label photo (2025); front box agrees; no price yet (not found online), check in store'),
  ('8858867828983', 'เบอร์ริโต้ฮาวายเอี้ยน (ตรา อีซี่โก)', 'ready-to-eat', 56, 25, 120, 5, 1.5, 22, 5, 280, 'Open Food Facts label photo (2025); front box agrees; price: Lemon8 review Sep 2025'),
  ('8851351133389', 'เบอร์เกอร์หมูซอสสไตล์อิตาเลียน (ตรา อีซี่โก)', 'ready-to-eat', 109, null, 280, 11, 13, 30, 7, 620, 'Open Food Facts label photo (2025); front box agrees; no price yet (not found online), check in store'),
  ('8858867822202', 'แซนวิชไส้ทาร์ตไข่ (ตรา อีซี่โก)', 'ready-to-eat', 115, 35, 460, 8, 30, 39, 12, 290, 'Open Food Facts label photo (2025); price: Lemon8 reviews Jun and Sep 2024 (same 115 g pack)'),
  ('8858684516957', 'โบโลน่าพริกสด สูตรลดโซเดียม (ตรา ซีพี)', 'ready-to-eat', 120, 36, 260, 14, 18, 8, 1, 620, 'Open Food Facts label photo (2024); label per 60 g x 2; sugar less than 1 g per 60 g, entered as 1; price: CP Fresh Mart Shop 36; 7-Eleven normal price for CP bologna 36-38 (Jun 2025)'),
  ('8850653196573', 'อกไก่นุ่ม (ตรา ซีพี ดีไลท์)', 'frozen', 340, 149, 360, 76, 4, 4, 0, 1760, 'Open Food Facts label photo (2025); label per piece (85 g) x 4 pieces; front box agrees; price: Tops 149 (supermarket, not 7-Eleven)'),
  ('8850653795066', 'นักเก็ตไก่ คลาสสิค (ตรา ซีพี)', 'frozen', 450, 169, 900, 58.5, 45, 63, 13.5, 2160, 'Open Food Facts label photo (2024); label per 100 g x 4.5; price: Lotus''s and Big C 169 (supermarket, not 7-Eleven)'),
  ('8850653192346', 'ข้าวผัดไก่เกาหลี (ตรา อีซี่โก)', 'ready-to-eat', 250, 45, 460, 19, 17, 57, 8, 890, 'ALL Online package photo (nutrition table and barcode); name, weight, price: ALL Online item 328382 (out of stock online 6 Dec 2026; review posts Oct 2026 say 47 in store)'),
  ('8850653239256', 'หมูฮ้อง แช่แข็ง (ตรา ซีพี)', 'frozen', 230, 149, 690, 25.3, 48.3, 39.1, 27.6, 1817, 'nutrition: CP brand site product 1528 (per 100 g, x2.3); barcode: Tops SKU; name, weight, price: ALL Online item 373045 (normal 149, on sale 139 on 6 Dec 2026)');

commit;
