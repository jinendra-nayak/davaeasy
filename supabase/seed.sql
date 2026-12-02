-- davaeasy — Supabase Seed Data
-- Demo catalog with authentic medicines, actual packaging photography and realistic inventory.

-- 1. Categories
INSERT INTO categories (id, slug, name, description, icon, image_url, sort_order) VALUES
  ('c1000000-0000-0000-0000-000000000001', 'general-healthcare', 'General Healthcare', 'Everyday healthcare essentials for the whole family.', 'stethoscope', '/images/categories/general-healthcare.jpg', 1),
  ('c1000000-0000-0000-0000-000000000002', 'pain-relief', 'Pain Relief', 'Oral and topical products for aches and pains.', 'bandage', '/images/categories/pain-relief.jpg', 2),
  ('c1000000-0000-0000-0000-000000000003', 'cold-cough', 'Cold & Cough', 'Products for seasonal cold, cough and congestion.', 'wind', '/images/categories/cold-cough.jpg', 3),
  ('c1000000-0000-0000-0000-000000000004', 'diabetes-care', 'Diabetes Care', 'Medicines and monitoring supplies for diabetes care.', 'droplet', '/images/categories/diabetes-care.jpg', 4),
  ('c1000000-0000-0000-0000-000000000005', 'heart-health', 'Heart Health', 'Cardiac and blood-pressure related products.', 'heart-pulse', '/images/categories/heart-health.jpg', 5),
  ('c1000000-0000-0000-0000-000000000006', 'vitamins-supplements', 'Vitamins & Supplements', 'Daily vitamins, minerals and nutritional supplements.', 'leaf', '/images/categories/vitamins-supplements.jpg', 6),
  ('c1000000-0000-0000-0000-000000000007', 'personal-care', 'Personal Care', 'Hygiene and personal wellness products.', 'sparkles', '/images/categories/personal-care.jpg', 7),
  ('c1000000-0000-0000-0000-000000000008', 'first-aid', 'First Aid', 'Dressings, antiseptics and first-aid supplies.', 'cross', '/images/categories/first-aid.jpg', 8),
  ('c1000000-0000-0000-0000-000000000009', 'medical-devices', 'Medical Devices', 'Home monitoring devices and accessories.', 'thermometer', '/images/categories/medical-devices.jpg', 9)
ON CONFLICT (slug) DO UPDATE SET
  image_url = EXCLUDED.image_url,
  description = EXCLUDED.description;

-- 2. Brands
INSERT INTO brands (name) VALUES
  ('Micro Labs'),
  ('Abbott'),
  ('Sun Pharma'),
  ('Dr. Reddy''s'),
  ('Glenmark'),
  ('Haleon'),
  ('FDC'),
  ('Pfizer / Abbott'),
  ('Alkem'),
  ('USV'),
  ('Sanofi'),
  ('Roche'),
  ('Zydus'),
  ('Omron'),
  ('Cadila'),
  ('Apex'),
  ('Dettol'),
  ('Nivea'),
  ('Win-Medicare'),
  ('Hansaplast'),
  ('Datt Mediproducts'),
  ('Dr. Trust')
ON CONFLICT (name) DO NOTHING;

-- 3. Products
INSERT INTO products (id, slug, name, generic_name, composition, brand_id, manufacturer, category_id, strength, dosage_form, pack_size, mrp, price, available, requires_prescription, description, storage, safety_info, featured, is_demo) VALUES
  ('p0000000-0000-0000-0000-000000000001', 'dolo-650-paracetamol-tablets', 'Dolo 650 Paracetamol Tablets', 'Paracetamol', 'Paracetamol 650 mg', (SELECT id FROM brands WHERE name = 'Micro Labs' LIMIT 1), 'Micro Labs Ltd', 'c1000000-0000-0000-0000-000000000002', '650 mg', 'Tablet'::dosage_form, 'Strip of 15', 34.00, 30.00, true, false, 'Genuine product packaging demonstration for Dolo 650 Paracetamol Tablets.', 'Store in a cool, dry place below 30°C, away from direct sunlight.', 'Read the manufacturer label before use. Consult a healthcare professional.', true, true),
  ('p0000000-0000-0000-0000-000000000002', 'brufen-400-mg-tablets', 'Brufen 400 mg Tablets', 'Ibuprofen', 'Ibuprofen 400 mg', (SELECT id FROM brands WHERE name = 'Abbott' LIMIT 1), 'Abbott India Ltd', 'c1000000-0000-0000-0000-000000000002', '400 mg', 'Tablet'::dosage_form, 'Strip of 15', 42.00, 38.00, true, false, 'Genuine product packaging demonstration for Brufen 400 mg Tablets.', 'Store in a cool, dry place below 30°C, away from direct sunlight.', 'Read the manufacturer label before use. Consult a healthcare professional.', false, true),
  ('p0000000-0000-0000-0000-000000000003', 'volini-pain-relief-gel', 'Volini Pain Relief Gel', 'Diclofenac Diethylamine', 'Diclofenac diethylamine 1.16% w/w + Linseed oil 3% w/w', (SELECT id FROM brands WHERE name = 'Sun Pharma' LIMIT 1), 'Sun Pharmaceutical Industries Ltd', 'c1000000-0000-0000-0000-000000000002', '1.16% w/w', 'Gel'::dosage_form, 'Tube of 30 g', 110.00, 99.00, true, false, 'Genuine product packaging demonstration for Volini Pain Relief Gel.', 'Store in a cool, dry place below 30°C, away from direct sunlight.', 'Read the manufacturer label before use. Consult a healthcare professional.', true, true),
  ('p0000000-0000-0000-0000-000000000004', 'cetzine-10-mg-tablets', 'Cetzine 10 mg Tablets', 'Cetirizine Hydrochloride', 'Cetirizine hydrochloride 10 mg', (SELECT id FROM brands WHERE name = 'Dr. Reddy''s' LIMIT 1), 'Dr. Reddy''s Laboratories Ltd', 'c1000000-0000-0000-0000-000000000003', '10 mg', 'Tablet'::dosage_form, 'Strip of 10', 36.00, 32.00, true, false, 'Genuine product packaging demonstration for Cetzine 10 mg Tablets.', 'Store in a cool, dry place below 30°C, away from direct sunlight.', 'Read the manufacturer label before use. Consult a healthcare professional.', true, true),
  ('p0000000-0000-0000-0000-000000000005', 'ascoril-d-plus-cough-syrup', 'Ascoril D Plus Cough Syrup', 'Dextromethorphan HBr', 'Dextromethorphan HBr 10 mg + Chlorpheniramine 2 mg + Phenylephrine 5 mg / 5 ml', (SELECT id FROM brands WHERE name = 'Glenmark' LIMIT 1), 'Glenmark Pharmaceuticals Ltd', 'c1000000-0000-0000-0000-000000000003', '10 mg / 5 ml', 'Syrup'::dosage_form, 'Bottle of 100 ml', 115.00, 98.00, true, false, 'Genuine product packaging demonstration for Ascoril D Plus Cough Syrup.', 'Store in a cool, dry place below 30°C, away from direct sunlight.', 'Read the manufacturer label before use. Consult a healthcare professional.', false, true),
  ('p0000000-0000-0000-0000-000000000006', 'otrivin-adult-nasal-drops-0-1', 'Otrivin Adult Nasal Drops (0.1%)', 'Xylometazoline', 'Xylometazoline hydrochloride 0.1% w/v', (SELECT id FROM brands WHERE name = 'Haleon' LIMIT 1), 'GlaxoSmithKline Consumer Healthcare', 'c1000000-0000-0000-0000-000000000003', '0.1% w/v', 'Drops'::dosage_form, 'Bottle of 10 ml', 72.00, 72.00, false, false, 'Genuine product packaging demonstration for Otrivin Adult Nasal Drops (0.1%).', 'Store in a cool, dry place below 30°C, away from direct sunlight.', 'Read the manufacturer label before use. Consult a healthcare professional.', false, true),
  ('p0000000-0000-0000-0000-000000000007', 'electral-oral-rehydration-salts', 'Electral Oral Rehydration Salts', 'ORS', 'WHO-formula oral rehydration salts', (SELECT id FROM brands WHERE name = 'FDC' LIMIT 1), 'FDC Ltd', 'c1000000-0000-0000-0000-000000000001', 'WHO formula 21.8 g', 'Sachet'::dosage_form, 'Pack of 5 sachets', 95.00, 85.00, true, false, 'Genuine product packaging demonstration for Electral Oral Rehydration Salts.', 'Store in a cool, dry place below 30°C, away from direct sunlight.', 'Read the manufacturer label before use. Consult a healthcare professional.', true, true),
  ('p0000000-0000-0000-0000-000000000008', 'digene-gelusil-antacid-suspension', 'Digene / Gelusil Antacid Suspension', 'Aluminium Hydroxide + Magnesium Hydroxide', 'Aluminium hydroxide 250 mg + Magnesium hydroxide 250 mg + Simethicone 50 mg / 5 ml', (SELECT id FROM brands WHERE name = 'Pfizer / Abbott' LIMIT 1), 'Pfizer Healthcare India', 'c1000000-0000-0000-0000-000000000001', '250 mg + 250 mg / 5 ml', 'Syrup'::dosage_form, 'Bottle of 170 ml', 120.00, 108.00, true, false, 'Genuine product packaging demonstration for Digene / Gelusil Antacid Suspension.', 'Store in a cool, dry place below 30°C, away from direct sunlight.', 'Read the manufacturer label before use. Consult a healthcare professional.', false, true),
  ('p0000000-0000-0000-0000-000000000009', 'pan-40-mg-gastro-resistant-tablets', 'Pan 40 mg Gastro-Resistant Tablets', 'Pantoprazole', 'Pantoprazole sodium 40 mg (gastro-resistant)', (SELECT id FROM brands WHERE name = 'Alkem' LIMIT 1), 'Alkem Laboratories Ltd', 'c1000000-0000-0000-0000-000000000001', '40 mg', 'Tablet'::dosage_form, 'Strip of 15', 155.00, 139.00, true, true, 'Genuine product packaging demonstration for Pan 40 mg Gastro-Resistant Tablets.', 'Store in a cool, dry place below 30°C, away from direct sunlight.', 'This is a prescription medicine. Use only on the advice of a registered medical practitioner and as per the prescription.', false, true),
  ('p0000000-0000-0000-0000-000000000010', 'glycomet-500-mg-tablets', 'Glycomet 500 mg Tablets', 'Metformin Hydrochloride', 'Metformin hydrochloride 500 mg', (SELECT id FROM brands WHERE name = 'USV' LIMIT 1), 'USV Pvt Ltd', 'c1000000-0000-0000-0000-000000000004', '500 mg', 'Tablet'::dosage_form, 'Strip of 20', 38.00, 34.00, true, true, 'Genuine product packaging demonstration for Glycomet 500 mg Tablets.', 'Store in a cool, dry place below 30°C, away from direct sunlight.', 'This is a prescription medicine. Use only on the advice of a registered medical practitioner and as per the prescription.', true, true),
  ('p0000000-0000-0000-0000-000000000011', 'amaryl-1-mg-tablets', 'Amaryl 1 mg Tablets', 'Glimepiride', 'Glimepiride 1 mg', (SELECT id FROM brands WHERE name = 'Sanofi' LIMIT 1), 'Sanofi India Ltd', 'c1000000-0000-0000-0000-000000000004', '1 mg', 'Tablet'::dosage_form, 'Strip of 30', 110.00, 95.00, true, true, 'Genuine product packaging demonstration for Amaryl 1 mg Tablets.', 'Store in a cool, dry place below 30°C, away from direct sunlight.', 'This is a prescription medicine. Use only on the advice of a registered medical practitioner and as per the prescription.', false, true),
  ('p0000000-0000-0000-0000-000000000012', 'accu-chek-active-blood-glucose-test-strips', 'Accu-Chek Active Blood Glucose Test Strips', 'Test strips', 'Blood glucose test strips for Accu-Chek Active', (SELECT id FROM brands WHERE name = 'Roche' LIMIT 1), 'Roche Diabetes Care', 'c1000000-0000-0000-0000-000000000004', '50 Strips', 'Supply'::dosage_form, 'Box of 50 strips', 975.00, 849.00, true, false, 'Genuine product packaging demonstration for Accu-Chek Active Blood Glucose Test Strips.', 'Store in a cool, dry place below 30°C, away from direct sunlight.', 'Follow the manufacturer instruction manual.', true, true),
  ('p0000000-0000-0000-0000-000000000013', 'amlong-5-mg-tablets', 'Amlong 5 mg Tablets', 'Amlodipine', 'Amlodipine besilate 5 mg', (SELECT id FROM brands WHERE name = 'Micro Labs' LIMIT 1), 'Micro Labs Ltd', 'c1000000-0000-0000-0000-000000000005', '5 mg', 'Tablet'::dosage_form, 'Strip of 15', 58.00, 52.00, true, true, 'Genuine product packaging demonstration for Amlong 5 mg Tablets.', 'Store in a cool, dry place below 30°C, away from direct sunlight.', 'This is a prescription medicine. Use only on the advice of a registered medical practitioner and as per the prescription.', false, true),
  ('p0000000-0000-0000-0000-000000000014', 'atorva-10-mg-tablets', 'Atorva 10 mg Tablets', 'Atorvastatin', 'Atorvastatin calcium 10 mg', (SELECT id FROM brands WHERE name = 'Zydus' LIMIT 1), 'Zydus Healthcare Ltd', 'c1000000-0000-0000-0000-000000000005', '10 mg', 'Tablet'::dosage_form, 'Strip of 15', 128.00, 112.00, true, true, 'Genuine product packaging demonstration for Atorva 10 mg Tablets.', 'Store in a cool, dry place below 30°C, away from direct sunlight.', 'This is a prescription medicine. Use only on the advice of a registered medical practitioner and as per the prescription.', false, true),
  ('p0000000-0000-0000-0000-000000000015', 'omron-automatic-blood-pressure-monitor-upper-arm', 'Omron Automatic Blood Pressure Monitor (Upper Arm)', 'Blood pressure monitor', 'Automatic upper-arm digital oscillometric monitor', (SELECT id FROM brands WHERE name = 'Omron' LIMIT 1), 'Omron Healthcare', 'c1000000-0000-0000-0000-000000000009', 'HEM-7120', 'Device'::dosage_form, '1 unit', 2350.00, 1899.00, true, false, 'Genuine product packaging demonstration for Omron Automatic Blood Pressure Monitor (Upper Arm).', 'Store in a cool, dry place below 30°C, away from direct sunlight.', 'Follow the manufacturer instruction manual.', true, true),
  ('p0000000-0000-0000-0000-000000000016', 'limcee-500-mg-chewable-tablets', 'Limcee 500 mg Chewable Tablets', 'Ascorbic Acid (Vitamin C)', 'Ascorbic acid 500 mg (Orange flavour)', (SELECT id FROM brands WHERE name = 'Abbott' LIMIT 1), 'Abbott India Ltd', 'c1000000-0000-0000-0000-000000000006', '500 mg', 'Tablet'::dosage_form, 'Bottle of 60', 280.00, 238.00, true, false, 'Genuine product packaging demonstration for Limcee 500 mg Chewable Tablets.', 'Store in a cool, dry place below 30°C, away from direct sunlight.', 'Read the manufacturer label before use. Consult a healthcare professional.', true, true),
  ('p0000000-0000-0000-0000-000000000017', 'calcirol-d3-60-000-iu-capsules', 'Calcirol D3 60,000 IU Capsules', 'Cholecalciferol', 'Cholecalciferol (Vitamin D3) 60,000 IU', (SELECT id FROM brands WHERE name = 'Cadila' LIMIT 1), 'Cadila Pharmaceuticals', 'c1000000-0000-0000-0000-000000000006', '60,000 IU', 'Capsule'::dosage_form, 'Strip of 4', 145.00, 129.00, true, false, 'Genuine product packaging demonstration for Calcirol D3 60,000 IU Capsules.', 'Store in a cool, dry place below 30°C, away from direct sunlight.', 'Read the manufacturer label before use. Consult a healthcare professional.', false, true),
  ('p0000000-0000-0000-0000-000000000018', 'revital-h-daily-multivitamin-capsules', 'Revital H Daily Multivitamin Capsules', 'Multivitamin & minerals', 'Daily multivitamin and multimineral with ginseng', (SELECT id FROM brands WHERE name = 'Sun Pharma' LIMIT 1), 'Sun Pharmaceutical Industries Ltd', 'c1000000-0000-0000-0000-000000000006', 'Daily formula', 'Capsule'::dosage_form, 'Bottle of 30', 330.00, 295.00, true, false, 'Genuine product packaging demonstration for Revital H Daily Multivitamin Capsules.', 'Store in a cool, dry place below 30°C, away from direct sunlight.', 'Read the manufacturer label before use. Consult a healthcare professional.', false, true),
  ('p0000000-0000-0000-0000-000000000019', 'zinconia-50-mg-tablets', 'Zinconia 50 mg Tablets', 'Zinc Sulphate', 'Zinc sulphate monohydrate (50 mg elemental zinc)', (SELECT id FROM brands WHERE name = 'Apex' LIMIT 1), 'Apex Laboratories Ltd', 'c1000000-0000-0000-0000-000000000006', '50 mg', 'Tablet'::dosage_form, 'Strip of 15', 105.00, 95.00, false, false, 'Genuine product packaging demonstration for Zinconia 50 mg Tablets.', 'Store in a cool, dry place below 30°C, away from direct sunlight.', 'Read the manufacturer label before use. Consult a healthcare professional.', false, true),
  ('p0000000-0000-0000-0000-000000000020', 'dettol-instant-hand-sanitizer', 'Dettol Instant Hand Sanitizer', 'Alcohol hand rub', 'Ethyl alcohol 72.34% w/w (denatured)', (SELECT id FROM brands WHERE name = 'Dettol' LIMIT 1), 'Reckitt Benckiser India', 'c1000000-0000-0000-0000-000000000007', '72% v/v', 'Gel'::dosage_form, 'Bottle of 200 ml', 130.00, 115.00, true, false, 'Genuine product packaging demonstration for Dettol Instant Hand Sanitizer.', 'Store in a cool, dry place below 30°C, away from direct sunlight.', 'Read the manufacturer label before use. Consult a healthcare professional.', false, true),
  ('p0000000-0000-0000-0000-000000000021', 'nivea-moisturising-lip-balm-spf-15', 'Nivea Moisturising Lip Balm (SPF 15)', 'Lip care', 'Emollient moisturising lip balm with SPF 15', (SELECT id FROM brands WHERE name = 'Nivea' LIMIT 1), 'Beiersdorf India', 'c1000000-0000-0000-0000-000000000007', 'SPF 15', 'Ointment'::dosage_form, 'Stick of 4.8 g', 140.00, 119.00, true, false, 'Genuine product packaging demonstration for Nivea Moisturising Lip Balm (SPF 15).', 'Store in a cool, dry place below 30°C, away from direct sunlight.', 'Read the manufacturer label before use. Consult a healthcare professional.', false, true),
  ('p0000000-0000-0000-0000-000000000022', 'betadine-5-antiseptic-solution', 'Betadine 5% Antiseptic Solution', 'Povidone-Iodine', 'Povidone-iodine 5% w/v (0.5% available iodine)', (SELECT id FROM brands WHERE name = 'Win-Medicare' LIMIT 1), 'Win-Medicare Pvt Ltd', 'c1000000-0000-0000-0000-000000000008', '5% w/v', 'Drops'::dosage_form, 'Bottle of 100 ml', 85.00, 78.00, true, false, 'Genuine product packaging demonstration for Betadine 5% Antiseptic Solution.', 'Store in a cool, dry place below 30°C, away from direct sunlight.', 'Read the manufacturer label before use. Consult a healthcare professional.', true, true),
  ('p0000000-0000-0000-0000-000000000023', 'hansaplast-regular-bandages', 'Hansaplast Regular Bandages', 'Adhesive bandage', 'Assorted sterile breathable adhesive wound strips', (SELECT id FROM brands WHERE name = 'Hansaplast' LIMIT 1), 'Beiersdorf India', 'c1000000-0000-0000-0000-000000000008', 'Standard', 'Supply'::dosage_form, 'Pack of 100', 160.00, 140.00, true, false, 'Genuine product packaging demonstration for Hansaplast Regular Bandages.', 'Store in a cool, dry place below 30°C, away from direct sunlight.', 'Read the manufacturer label before use. Consult a healthcare professional.', false, true),
  ('p0000000-0000-0000-0000-000000000024', 'sterile-cotton-gauze-swabs-10-10-cm', 'Sterile Cotton Gauze Swabs 10×10 cm', 'Gauze pad', 'Sterile absorbent cotton gauze swabs', (SELECT id FROM brands WHERE name = 'Datt Mediproducts' LIMIT 1), 'Datt Mediproducts Ltd', 'c1000000-0000-0000-0000-000000000008', '10 × 10 cm', 'Supply'::dosage_form, 'Pack of 20', 95.00, 95.00, true, false, 'Genuine product packaging demonstration for Sterile Cotton Gauze Swabs 10×10 cm.', 'Store in a cool, dry place below 30°C, away from direct sunlight.', 'Read the manufacturer label before use. Consult a healthcare professional.', false, true),
  ('p0000000-0000-0000-0000-000000000025', 'dr-trust-flexible-tip-digital-thermometer', 'Dr. Trust Flexible Tip Digital Thermometer', 'Clinical thermometer', 'Waterproof flexible-tip clinical digital thermometer', (SELECT id FROM brands WHERE name = 'Dr. Trust' LIMIT 1), 'Nureca Ltd', 'c1000000-0000-0000-0000-000000000009', 'Digital', 'Device'::dosage_form, '1 unit', 250.00, 199.00, true, false, 'Genuine product packaging demonstration for Dr. Trust Flexible Tip Digital Thermometer.', 'Store in a cool, dry place below 30°C, away from direct sunlight.', 'Follow the manufacturer instruction manual.', true, true),
  ('p0000000-0000-0000-0000-000000000026', 'dr-trust-fingertip-pulse-oximeter', 'Dr. Trust Fingertip Pulse Oximeter', 'Pulse oximeter', 'Fingertip SpO₂ and pulse-rate monitor with OLED display', (SELECT id FROM brands WHERE name = 'Dr. Trust' LIMIT 1), 'Nureca Ltd', 'c1000000-0000-0000-0000-000000000009', 'Fingertip', 'Device'::dosage_form, '1 unit', 1599.00, 1199.00, true, false, 'Genuine product packaging demonstration for Dr. Trust Fingertip Pulse Oximeter.', 'Store in a cool, dry place below 30°C, away from direct sunlight.', 'Follow the manufacturer instruction manual.', false, true)
ON CONFLICT (slug) DO UPDATE SET
  price = EXCLUDED.price,
  mrp = EXCLUDED.mrp,
  available = EXCLUDED.available;

-- 4. Product Images
INSERT INTO product_images (product_id, url, sort_order) VALUES
  ('p0000000-0000-0000-0000-000000000001', '/images/products/dolo-650.jpg', 0),
  ('p0000000-0000-0000-0000-000000000002', '/images/products/brufen-400.jpg', 0),
  ('p0000000-0000-0000-0000-000000000003', '/images/products/volini-gel.jpg', 0),
  ('p0000000-0000-0000-0000-000000000004', '/images/products/cetzine-10.jpg', 0),
  ('p0000000-0000-0000-0000-000000000005', '/images/products/cough-syrup.jpg', 0),
  ('p0000000-0000-0000-0000-000000000006', '/images/products/nasal-drops.jpg', 0),
  ('p0000000-0000-0000-0000-000000000007', '/images/products/oral-rehydration-salts.jpg', 0),
  ('p0000000-0000-0000-0000-000000000008', '/images/products/antacid-suspension.jpg', 0),
  ('p0000000-0000-0000-0000-000000000009', '/images/products/pan-40.jpg', 0),
  ('p0000000-0000-0000-0000-000000000010', '/images/products/glycomet-500.jpg', 0),
  ('p0000000-0000-0000-0000-000000000011', '/images/products/amaryl-1mg.jpg', 0),
  ('p0000000-0000-0000-0000-000000000012', '/images/products/glucose-test-strips.jpg', 0),
  ('p0000000-0000-0000-0000-000000000013', '/images/products/amlong-5.jpg', 0),
  ('p0000000-0000-0000-0000-000000000014', '/images/products/atorva-10.jpg', 0),
  ('p0000000-0000-0000-0000-000000000015', '/images/products/digital-bp-monitor.jpg', 0),
  ('p0000000-0000-0000-0000-000000000016', '/images/products/vitamin-c.jpg', 0),
  ('p0000000-0000-0000-0000-000000000017', '/images/products/vitamin-d3.jpg', 0),
  ('p0000000-0000-0000-0000-000000000018', '/images/products/daily-multivitamin.jpg', 0),
  ('p0000000-0000-0000-0000-000000000019', '/images/products/zinc-tablets.jpg', 0),
  ('p0000000-0000-0000-0000-000000000020', '/images/products/hand-sanitizer.jpg', 0),
  ('p0000000-0000-0000-0000-000000000021', '/images/products/lip-balm.jpg', 0),
  ('p0000000-0000-0000-0000-000000000022', '/images/products/povidone-iodine.jpg', 0),
  ('p0000000-0000-0000-0000-000000000023', '/images/products/adhesive-bandages.jpg', 0),
  ('p0000000-0000-0000-0000-000000000024', '/images/products/gauze-pads.jpg', 0),
  ('p0000000-0000-0000-0000-000000000025', '/images/products/digital-thermometer.jpg', 0),
  ('p0000000-0000-0000-0000-000000000026', '/images/products/pulse-oximeter.jpg', 0);

-- 5. Inventory
INSERT INTO inventory (product_id, stock, low_stock_threshold) VALUES
  ('p0000000-0000-0000-0000-000000000001', 120, 20),
  ('p0000000-0000-0000-0000-000000000002', 80, 20),
  ('p0000000-0000-0000-0000-000000000003', 45, 20),
  ('p0000000-0000-0000-0000-000000000004', 150, 20),
  ('p0000000-0000-0000-0000-000000000005', 60, 20),
  ('p0000000-0000-0000-0000-000000000006', 0, 20),
  ('p0000000-0000-0000-0000-000000000007', 90, 20),
  ('p0000000-0000-0000-0000-000000000008', 40, 20),
  ('p0000000-0000-0000-0000-000000000009', 70, 20),
  ('p0000000-0000-0000-0000-000000000010', 100, 20),
  ('p0000000-0000-0000-0000-000000000011', 55, 20),
  ('p0000000-0000-0000-0000-000000000012', 25, 20),
  ('p0000000-0000-0000-0000-000000000013', 85, 20),
  ('p0000000-0000-0000-0000-000000000014', 65, 20),
  ('p0000000-0000-0000-0000-000000000015', 12, 20),
  ('p0000000-0000-0000-0000-000000000016', 70, 20),
  ('p0000000-0000-0000-0000-000000000017', 90, 20),
  ('p0000000-0000-0000-0000-000000000018', 50, 20),
  ('p0000000-0000-0000-0000-000000000019', 0, 20),
  ('p0000000-0000-0000-0000-000000000020', 100, 20),
  ('p0000000-0000-0000-0000-000000000021', 60, 20),
  ('p0000000-0000-0000-0000-000000000022', 75, 20),
  ('p0000000-0000-0000-0000-000000000023', 110, 20),
  ('p0000000-0000-0000-0000-000000000024', 80, 20),
  ('p0000000-0000-0000-0000-000000000025', 35, 20),
  ('p0000000-0000-0000-0000-000000000026', 18, 20)
ON CONFLICT (product_id) DO UPDATE SET stock = EXCLUDED.stock;
