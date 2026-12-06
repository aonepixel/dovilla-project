export type Language = "en" | "ar";

export type ProductCategory =
  | "all"
  | "gift-boxes"
  | "swiss-squares"
  | "pralines"
  | "hospitality";

export interface Product {
  id: string;
  name: { en: string; ar: string };
  subtitle: { en: string; ar: string };
  category: Exclude<ProductCategory, "all">;
  priceKwd: number;
  weight: string;
  pieces: string;
  image: string;
  variants: { en: string; ar: string }[];
  badge?: { en: string; ar: string };
  description: { en: string; ar: string };
}

export const BRAND = {
  nameEn: "DOVILLA",
  nameAr: "دوفيلا",
  legalEn: "Dovilla Sweets & Pastries Co.",
  legalAr: "شركة دوفيلا للحلويات والمعجنات",
  license: "1493 / 2026",
  phoneDisplay: "+965 9559 5657",
  whatsappNumber: "96595595657",
  instagram: "https://www.instagram.com/dovilla.sweet/",
  addressEn: "Tunis Street, Block 3, Ali Fahad Charity Bldg, Hawalli, Kuwait",
  addressAr: "شارع تونس، قطعة 3، مبنى علي فهد الخيري، حولي، الكويت",
};

export const PRODUCTS: Product[] = [
  {
    id: "olive-signature-box",
    name: {
      en: "The Olive Signature Gift Box",
      ar: "صندوق دوفيلا الزيتوني الفاخر",
    },
    subtitle: {
      en: "Assorted Swiss truffles & hazelnut bonbons",
      ar: "تشكيلة ترافل سويسري وبونبون بالبندق",
    },
    category: "gift-boxes",
    priceKwd: 18.5,
    weight: "650 g",
    pieces: "36 pcs",
    image: "/images/product-olive-box.jpg",
    badge: { en: "Bestseller", ar: "الأكثر مبيعاً" },
    variants: [
      { en: "Classic Assortment", ar: "تشكيلة كلاسيكية" },
      { en: "Dark Cacao 70%", ar: "كاكاو داكن ٧٠٪" },
      { en: "Roasted Hazelnut", ar: "بندق محمص" },
    ],
    description: {
      en: "Presented in Dovilla's signature olive-green hinged carry box with gold detailing. Crafted for Kuwaiti gifting, Eid, and private gatherings.",
      ar: "يُقدّم في صندوق دوفيلا الزيتوني الفاخر بلمسات ذهبية. مثالي للإهداء والزيارات والمناسبات الخاصة في الكويت.",
    },
  },
  {
    id: "swiss-foil-squares",
    name: {
      en: "Swiss Foil-Wrapped Squares",
      ar: "مربعات الكاكاو السويسري المغلفة",
    },
    subtitle: {
      en: "Single-origin milk & dark tasting squares",
      ar: "قطع شوكولاتة سويسرية بالحليب والداكنة",
    },
    category: "swiss-squares",
    priceKwd: 14.0,
    weight: "500 g",
    pieces: "48 pcs",
    image: "/images/product-foil-squares.jpg",
    badge: { en: "Customisable", ar: "قابل للتخصيص" },
    variants: [
      { en: "Mixed Foil Palette", ar: "ألوان فويل متنوعة" },
      { en: "Gold & Espresso", ar: "ذهبي وإسبريسو" },
      { en: "Olive & Ivory", ar: "زيتوني وعاجي" },
    ],
    description: {
      en: "Silky Swiss couverture squares individually sealed in matte black, brushed gold, sage, and ivory foil for effortless diwaniya serving.",
      ar: "مربعات شوكولاتة سويسرية فاخرة مغلفة بشكل فردي بألوان الأسود والذهبي والزيتوني والعاجي لتقديم أنيق في الديوانية.",
    },
  },
  {
    id: "wafer-hazelnut-pralines",
    name: {
      en: "Crisp Wafer & Praline Cubes",
      ar: "مكعبات الويفر المقرمش والبرالين",
    },
    subtitle: {
      en: "Feuilletine crunch & velvety gianduja core",
      ar: "ويفر مقرمش بحشوة الجياندوجا الكريمية",
    },
    category: "pralines",
    priceKwd: 16.5,
    weight: "550 g",
    pieces: "32 pcs",
    image: "/images/product-wafer-pralines.jpg",
    variants: [
      { en: "Milk Gianduja", ar: "جياندوجا بالحليب" },
      { en: "Salted Caramel Wafer", ar: "ويفر بالكراميل المملح" },
    ],
    description: {
      en: "Delicate milk chocolate shells encasing roasted Piedmont-style hazelnut cream and golden wafer layers.",
      ar: "شوكولاتة بالحليب محشوة بكريمة البندق المحمص وطبقات الويفر الذهبي المقرمش.",
    },
  },
  {
    id: "marbled-artisan-bonbons",
    name: {
      en: "Atelier Marbled Bonbons",
      ar: "بونبون الأتيليه الرخامي",
    },
    subtitle: {
      en: "Hand-painted emerald, bronze & cacao shells",
      ar: "قطع مطلية يدوياً بألوان الزمرد والبرونز",
    },
    category: "pralines",
    priceKwd: 21.0,
    weight: "480 g",
    pieces: "24 pcs",
    image: "/images/product-marbled-bonbons.jpg",
    badge: { en: "Limited", ar: "إصدار خاص" },
    variants: [
      { en: "Pistachio & Cardamom", ar: "فستق وهيل" },
      { en: "Espresso Ganache", ar: "غناش الإسبريسو" },
    ],
    description: {
      en: "Small-batch bonbons finished by hand with cocoa butter luster, pairing classic Swiss couverture with subtle Gulf aromatics.",
      ar: "بونبون محضّر بكميات محدودة ومطلي يدوياً بلمعة زبدة الكاكاو، يجمع بين الشوكولاتة السويسرية ونكهات الضيافة الخليجية.",
    },
  },
  {
    id: "corporate-sleeved-bars",
    name: {
      en: "Bespoke Branded Swiss Bars",
      ar: "ألواح الشوكولاتة المخصصة للشركات",
    },
    subtitle: {
      en: "Minimalist sleeved bars for brands & events",
      ar: "أغلفة أنيقة تحمل شعار شركتك أو مناسبتك",
    },
    category: "swiss-squares",
    priceKwd: 24.0,
    weight: "900 g",
    pieces: "24 bars",
    image: "/images/product-custom-bars.jpg",
    variants: [
      { en: "Cream & Gold Sleeve", ar: "غلاف عاجي وذهبي" },
      { en: "Olive & Espresso", ar: "غلاف زيتوني وبني" },
    ],
    description: {
      en: "Designed for corporate launches, boutiques, salons, and VIP receptions across Kuwait. Add your logo or monogram in minutes.",
      ar: "مصممة لافتتاحات الشركات، المعارض، الصالونات، واستقبالات كبار الشخصيات في الكويت مع طباعة الشعار.",
    },
  },
  {
    id: "majlis-hospitality-platter",
    name: {
      en: "Grand Majlis Hospitality Platter",
      ar: "صينية الضيافة الملكية للمجالس",
    },
    subtitle: {
      en: "Brass-rimmed glass tray, ready to serve",
      ar: "صينية زجاجية بإطار نحاسي جاهزة للتقديم",
    },
    category: "hospitality",
    priceKwd: 38.0,
    weight: "1.4 kg",
    pieces: "72 pcs",
    image: "/images/product-majlis-platter.jpg",
    badge: { en: "Majlis Ready", ar: "جاهز للضيافة" },
    variants: [
      { en: "Full Grand Assortment", ar: "تشكيلة ملكية كاملة" },
      { en: "Nut-Free Selection", ar: "تشكيلة خالية من المكسرات" },
    ],
    description: {
      en: "An elevated glass and brushed-brass hospitality tray filled with medallions, foil squares, and truffles—delivered chilled to your door.",
      ar: "صينية تقديم فاخرة من الزجاج والنحاس مملوءة بأفخر القطع والميداليات والترافل، تصلك مبردة وجاهزة للضيافة.",
    },
  },
];

export const WHOLESALE_TIERS = [
  { kg: 12, pricePerKg: 9.5, label: { en: "Starter Batch", ar: "باقة البداية" } },
  { kg: 25, pricePerKg: 8.75, label: { en: "Boutique Café", ar: "المقاهي والمشاريع" } },
  { kg: 50, pricePerKg: 8.0, label: { en: "Hospitality", ar: "شركات الضيافة" } },
  { kg: 100, pricePerKg: 7.25, label: { en: "Grand Enterprise", ar: "العقود الكبرى" } },
];

export const KUWAIT_AREAS = [
  { id: "hawalli", name: { en: "Hawalli & Salmiya", ar: "حولي والسالمية" }, eta: "90 mins" },
  { id: "asimah", name: { en: "Kuwait City (Al Asimah)", ar: "مدينة الكويت (العاصمة)" }, eta: "2 hrs" },
  { id: "mubarak", name: { en: "Mubarak Al-Kabeer", ar: "مبارك الكبير" }, eta: "2–3 hrs" },
  { id: "farwaniya", name: { en: "Farwaniya", ar: "الفروانية" }, eta: "2–3 hrs" },
  { id: "ahmadi", name: { en: "Ahmadi & Fahaheel", ar: "الأحمدي والفحيحيل" }, eta: "3–4 hrs" },
  { id: "jahra", name: { en: "Al Jahra", ar: "الجهراء" }, eta: "3–4 hrs" },
];

export function formatKwd(amount: number): string {
  return `KD ${amount.toFixed(3)}`;
}
