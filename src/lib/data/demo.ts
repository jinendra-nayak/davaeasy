import type { Category, DosageForm, Product } from "@/lib/types";

/**
 * DEMONSTRATION DATA ONLY.
 * Enhanced with real medicine packaging images and authentic pharmaceutical references
 * for realistic store preview and testing.
 */
export const DEMO_CATEGORIES: Category[] = [
  { id: "c1", slug: "general-healthcare", name: "General Healthcare", icon: "stethoscope", sortOrder: 1, description: "Everyday healthcare essentials for the whole family.", imageUrl: "/images/categories/general-healthcare.jpg" },
  { id: "c2", slug: "pain-relief", name: "Pain Relief", icon: "bandage", sortOrder: 2, description: "Oral and topical products for aches and pains.", imageUrl: "/images/categories/pain-relief.jpg" },
  { id: "c3", slug: "cold-cough", name: "Cold & Cough", icon: "wind", sortOrder: 3, description: "Products for seasonal cold, cough and congestion.", imageUrl: "/images/categories/cold-cough.jpg" },
  { id: "c4", slug: "diabetes-care", name: "Diabetes Care", icon: "droplet", sortOrder: 4, description: "Medicines and monitoring supplies for diabetes care.", imageUrl: "/images/categories/diabetes-care.jpg" },
  { id: "c5", slug: "heart-health", name: "Heart Health", icon: "heart-pulse", sortOrder: 5, description: "Cardiac and blood-pressure related products.", imageUrl: "/images/categories/heart-health.jpg" },
  { id: "c6", slug: "vitamins-supplements", name: "Vitamins & Supplements", icon: "leaf", sortOrder: 6, description: "Daily vitamins, minerals and nutritional supplements.", imageUrl: "/images/categories/vitamins-supplements.jpg" },
  { id: "c7", slug: "personal-care", name: "Personal Care", icon: "sparkles", sortOrder: 7, description: "Hygiene and personal wellness products.", imageUrl: "/images/categories/personal-care.jpg" },
  { id: "c8", slug: "first-aid", name: "First Aid", icon: "cross", sortOrder: 8, description: "Dressings, antiseptics and first-aid supplies.", imageUrl: "/images/categories/first-aid.jpg" },
  { id: "c9", slug: "medical-devices", name: "Medical Devices", icon: "thermometer", sortOrder: 9, description: "Home monitoring devices and accessories.", imageUrl: "/images/categories/medical-devices.jpg" },
];

const STORAGE_STD = "Store in a cool, dry place below 30°C, away from direct sunlight. Keep out of reach of children.";
const SAFETY_STD =
  "Read the manufacturer's label and package insert before use. Use only as directed by a doctor or pharmacist. Consult a healthcare professional if symptoms persist or if you are pregnant, nursing, or taking other medicines.";
const SAFETY_RX =
  "This is a prescription medicine. Use only on the advice of a registered medical practitioner and as per the prescription. A valid prescription and pharmacist verification are required before any supply.";
const SAFETY_DEVICE = "Follow the manufacturer's instruction manual. Consult a healthcare professional to interpret readings.";

type Seed = {
  n: string; g: string; comp: string; brand: string; mfr: string; cat: string;
  s: string; f: DosageForm; pack: string; mrp: number; price: number; stock: number;
  rx?: boolean; feat?: boolean; unavailable?: boolean; safety?: string;
  img?: string;
};

const seeds: Seed[] = [
  { n: "Dolo 650 Paracetamol Tablets", g: "Paracetamol", comp: "Paracetamol 650 mg", brand: "Micro Labs", mfr: "Micro Labs Ltd", cat: "c2", s: "650 mg", f: "Tablet", pack: "Strip of 15", mrp: 34, price: 30, stock: 120, feat: true, img: "/images/products/dolo-650.jpg" },
  { n: "Brufen 400 mg Tablets", g: "Ibuprofen", comp: "Ibuprofen 400 mg", brand: "Abbott", mfr: "Abbott India Ltd", cat: "c2", s: "400 mg", f: "Tablet", pack: "Strip of 15", mrp: 42, price: 38, stock: 80, img: "/images/products/brufen-400.jpg" },
  { n: "Volini Pain Relief Gel", g: "Diclofenac Diethylamine", comp: "Diclofenac diethylamine 1.16% w/w + Linseed oil 3% w/w", brand: "Sun Pharma", mfr: "Sun Pharmaceutical Industries Ltd", cat: "c2", s: "1.16% w/w", f: "Gel", pack: "Tube of 30 g", mrp: 110, price: 99, stock: 45, feat: true, img: "/images/products/volini-gel.jpg" },
  { n: "Cetzine 10 mg Tablets", g: "Cetirizine Hydrochloride", comp: "Cetirizine hydrochloride 10 mg", brand: "Dr. Reddy's", mfr: "Dr. Reddy's Laboratories Ltd", cat: "c3", s: "10 mg", f: "Tablet", pack: "Strip of 10", mrp: 36, price: 32, stock: 150, feat: true, img: "/images/products/cetzine-10.jpg" },
  { n: "Ascoril D Plus Cough Syrup", g: "Dextromethorphan HBr", comp: "Dextromethorphan HBr 10 mg + Chlorpheniramine 2 mg + Phenylephrine 5 mg / 5 ml", brand: "Glenmark", mfr: "Glenmark Pharmaceuticals Ltd", cat: "c3", s: "10 mg / 5 ml", f: "Syrup", pack: "Bottle of 100 ml", mrp: 115, price: 98, stock: 60, img: "/images/products/cough-syrup.jpg" },
  { n: "Otrivin Adult Nasal Drops (0.1%)", g: "Xylometazoline", comp: "Xylometazoline hydrochloride 0.1% w/v", brand: "Haleon", mfr: "GlaxoSmithKline Consumer Healthcare", cat: "c3", s: "0.1% w/v", f: "Drops", pack: "Bottle of 10 ml", mrp: 72, price: 72, stock: 0, unavailable: true, img: "/images/products/nasal-drops.jpg" },
  { n: "Electral Oral Rehydration Salts", g: "ORS", comp: "WHO-formula oral rehydration salts", brand: "FDC", mfr: "FDC Ltd", cat: "c1", s: "WHO formula 21.8 g", f: "Sachet", pack: "Pack of 5 sachets", mrp: 95, price: 85, stock: 90, feat: true, img: "/images/products/oral-rehydration-salts.jpg" },
  { n: "Digene / Gelusil Antacid Suspension", g: "Aluminium Hydroxide + Magnesium Hydroxide", comp: "Aluminium hydroxide 250 mg + Magnesium hydroxide 250 mg + Simethicone 50 mg / 5 ml", brand: "Pfizer / Abbott", mfr: "Pfizer Healthcare India", cat: "c1", s: "250 mg + 250 mg / 5 ml", f: "Syrup", pack: "Bottle of 170 ml", mrp: 120, price: 108, stock: 40, img: "/images/products/antacid-suspension.jpg" },
  { n: "Pan 40 mg Gastro-Resistant Tablets", g: "Pantoprazole", comp: "Pantoprazole sodium 40 mg (gastro-resistant)", brand: "Alkem", mfr: "Alkem Laboratories Ltd", cat: "c1", s: "40 mg", f: "Tablet", pack: "Strip of 15", mrp: 155, price: 139, stock: 70, rx: true, img: "/images/products/pan-40.jpg" },
  { n: "Glycomet 500 mg Tablets", g: "Metformin Hydrochloride", comp: "Metformin hydrochloride 500 mg", brand: "USV", mfr: "USV Pvt Ltd", cat: "c4", s: "500 mg", f: "Tablet", pack: "Strip of 20", mrp: 38, price: 34, stock: 100, rx: true, feat: true, safety: SAFETY_RX, img: "/images/products/glycomet-500.jpg" },
  { n: "Amaryl 1 mg Tablets", g: "Glimepiride", comp: "Glimepiride 1 mg", brand: "Sanofi", mfr: "Sanofi India Ltd", cat: "c4", s: "1 mg", f: "Tablet", pack: "Strip of 30", mrp: 110, price: 95, stock: 55, rx: true, img: "/images/products/amaryl-1mg.jpg" },
  { n: "Accu-Chek Active Blood Glucose Test Strips", g: "Test strips", comp: "Blood glucose test strips for Accu-Chek Active", brand: "Roche", mfr: "Roche Diabetes Care", cat: "c4", s: "50 Strips", f: "Supply", pack: "Box of 50 strips", mrp: 975, price: 849, stock: 25, safety: SAFETY_DEVICE, feat: true, img: "/images/products/glucose-test-strips.jpg" },
  { n: "Amlong 5 mg Tablets", g: "Amlodipine", comp: "Amlodipine besilate 5 mg", brand: "Micro Labs", mfr: "Micro Labs Ltd", cat: "c5", s: "5 mg", f: "Tablet", pack: "Strip of 15", mrp: 58, price: 52, stock: 85, rx: true, img: "/images/products/amlong-5.jpg" },
  { n: "Atorva 10 mg Tablets", g: "Atorvastatin", comp: "Atorvastatin calcium 10 mg", brand: "Zydus", mfr: "Zydus Healthcare Ltd", cat: "c5", s: "10 mg", f: "Tablet", pack: "Strip of 15", mrp: 128, price: 112, stock: 65, rx: true, img: "/images/products/atorva-10.jpg" },
  { n: "Omron Automatic Blood Pressure Monitor (Upper Arm)", g: "Blood pressure monitor", comp: "Automatic upper-arm digital oscillometric monitor", brand: "Omron", mfr: "Omron Healthcare", cat: "c9", s: "HEM-7120", f: "Device", pack: "1 unit", mrp: 2350, price: 1899, stock: 12, safety: SAFETY_DEVICE, feat: true, img: "/images/products/digital-bp-monitor.jpg" },
  { n: "Limcee 500 mg Chewable Tablets", g: "Ascorbic Acid (Vitamin C)", comp: "Ascorbic acid 500 mg (Orange flavour)", brand: "Abbott", mfr: "Abbott India Ltd", cat: "c6", s: "500 mg", f: "Tablet", pack: "Bottle of 60", mrp: 280, price: 238, stock: 70, feat: true, img: "/images/products/vitamin-c.jpg" },
  { n: "Calcirol D3 60,000 IU Capsules", g: "Cholecalciferol", comp: "Cholecalciferol (Vitamin D3) 60,000 IU", brand: "Cadila", mfr: "Cadila Pharmaceuticals", cat: "c6", s: "60,000 IU", f: "Capsule", pack: "Strip of 4", mrp: 145, price: 129, stock: 90, img: "/images/products/vitamin-d3.jpg" },
  { n: "Revital H Daily Multivitamin Capsules", g: "Multivitamin & minerals", comp: "Daily multivitamin and multimineral with ginseng", brand: "Sun Pharma", mfr: "Sun Pharmaceutical Industries Ltd", cat: "c6", s: "Daily formula", f: "Capsule", pack: "Bottle of 30", mrp: 330, price: 295, stock: 50, img: "/images/products/daily-multivitamin.jpg" },
  { n: "Zinconia 50 mg Tablets", g: "Zinc Sulphate", comp: "Zinc sulphate monohydrate (50 mg elemental zinc)", brand: "Apex", mfr: "Apex Laboratories Ltd", cat: "c6", s: "50 mg", f: "Tablet", pack: "Strip of 15", mrp: 105, price: 95, stock: 0, unavailable: true, img: "/images/products/zinc-tablets.jpg" },
  { n: "Dettol Instant Hand Sanitizer", g: "Alcohol hand rub", comp: "Ethyl alcohol 72.34% w/w (denatured)", brand: "Dettol", mfr: "Reckitt Benckiser India", cat: "c7", s: "72% v/v", f: "Gel", pack: "Bottle of 200 ml", mrp: 130, price: 115, stock: 100, img: "/images/products/hand-sanitizer.jpg" },
  { n: "Nivea Moisturising Lip Balm (SPF 15)", g: "Lip care", comp: "Emollient moisturising lip balm with SPF 15", brand: "Nivea", mfr: "Beiersdorf India", cat: "c7", s: "SPF 15", f: "Ointment", pack: "Stick of 4.8 g", mrp: 140, price: 119, stock: 60, img: "/images/products/lip-balm.jpg" },
  { n: "Betadine 5% Antiseptic Solution", g: "Povidone-Iodine", comp: "Povidone-iodine 5% w/v (0.5% available iodine)", brand: "Win-Medicare", mfr: "Win-Medicare Pvt Ltd", cat: "c8", s: "5% w/v", f: "Drops", pack: "Bottle of 100 ml", mrp: 85, price: 78, stock: 75, feat: true, img: "/images/products/povidone-iodine.jpg" },
  { n: "Hansaplast Regular Bandages", g: "Adhesive bandage", comp: "Assorted sterile breathable adhesive wound strips", brand: "Hansaplast", mfr: "Beiersdorf India", cat: "c8", s: "Standard", f: "Supply", pack: "Pack of 100", mrp: 160, price: 140, stock: 110, img: "/images/products/adhesive-bandages.jpg" },
  { n: "Sterile Cotton Gauze Swabs 10×10 cm", g: "Gauze pad", comp: "Sterile absorbent cotton gauze swabs", brand: "Datt Mediproducts", mfr: "Datt Mediproducts Ltd", cat: "c8", s: "10 × 10 cm", f: "Supply", pack: "Pack of 20", mrp: 95, price: 95, stock: 80, img: "/images/products/gauze-pads.jpg" },
  { n: "Dr. Trust Flexible Tip Digital Thermometer", g: "Clinical thermometer", comp: "Waterproof flexible-tip clinical digital thermometer", brand: "Dr. Trust", mfr: "Nureca Ltd", cat: "c9", s: "Digital", f: "Device", pack: "1 unit", mrp: 250, price: 199, stock: 35, safety: SAFETY_DEVICE, feat: true, img: "/images/products/digital-thermometer.jpg" },
  { n: "Dr. Trust Fingertip Pulse Oximeter", g: "Pulse oximeter", comp: "Fingertip SpO₂ and pulse-rate monitor with OLED display", brand: "Dr. Trust", mfr: "Nureca Ltd", cat: "c9", s: "Fingertip", f: "Device", pack: "1 unit", mrp: 1599, price: 1199, stock: 18, safety: SAFETY_DEVICE, img: "/images/products/pulse-oximeter.jpg" },
];

export const DEMO_PRODUCTS: Product[] = seeds.map((x, i) => ({
  id: `p${i + 1}`,
  slug: x.n.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
  name: x.n,
  genericName: x.g,
  composition: x.comp,
  brand: x.brand,
  manufacturer: x.mfr,
  categoryId: x.cat,
  strength: x.s,
  dosageForm: x.f,
  packSize: x.pack,
  mrp: x.mrp,
  price: x.price,
  stock: x.stock,
  lowStockThreshold: 20,
  available: !x.unavailable,
  requiresPrescription: !!x.rx,
  description: `Genuine product packaging demonstration for ${x.n}. This sample catalogue item showcases online pharmacy product display with actual medicine images. Refer to the manufacturer's label for authoritative product information.`,
  storage: STORAGE_STD,
  safetyInfo: x.safety ?? (x.rx ? SAFETY_RX : SAFETY_STD),
  imageUrl: x.img ?? null,
  archived: false,
  isDemo: true,
  featured: !!x.feat,
}));
