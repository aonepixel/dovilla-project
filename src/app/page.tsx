"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  ShoppingBag,
  Eye,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  ShieldCheck,
  ThermometerSnowflake,
  Award,
} from "lucide-react";
import {
  PRODUCTS,
  ProductCategory,
  formatKwd,
} from "@/data/dovilla";
import { useStore } from "@/context/StoreContext";
import { SiteShell } from "@/components/SiteShell";
import { HeroSlider } from "@/components/HeroSlider";
import { LaderachTemplate } from "@/components/LaderachTemplate";
import { CustomBrandingStudio } from "@/components/CustomBrandingStudio";
import { WholesaleSection } from "@/components/WholesaleSection";
import { DigitalAdvantageSection } from "@/components/DigitalAdvantageSection";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const CATEGORIES: { id: ProductCategory; en: string; ar: string }[] = [
  { id: "all", en: "Best Sellers", ar: "الأكثر مبيعاً" },
  { id: "gift-boxes", en: "Gift Boxes", ar: "صناديق الهدايا" },
  { id: "swiss-squares", en: "Swiss Squares", ar: "مربعات سويسرية" },
  { id: "pralines", en: "Pralines", ar: "برالين" },
  { id: "hospitality", en: "Majlis", ar: "المجالس" },
];

const EDITORIAL_CARDS = [
  {
    tag: { en: "Gift Boxes", ar: "صناديق الهدايا" },
    title: { en: "Signature Olive Editions", ar: "الإصدار الزيتوني الفاخر" },
    image: "/images/product-olive-box.jpg",
    href: "/collections",
  },
  {
    tag: { en: "Custom Foil", ar: "تغليف مخصص" },
    title: { en: "Corporate & Event Suites", ar: "أجنحة الشركات والمناسبات" },
    image: "/images/product-custom-bars.jpg",
    href: "/corporate",
  },
  {
    tag: { en: "Hospitality", ar: "ضيافة المجالس" },
    title: { en: "Grand Majlis Platters", ar: "صواني الضيافة الملكية" },
    image: "/images/product-majlis-platter.jpg",
    href: "/wholesale",
  },
];

const OCCASIONS = [
  {
    title: { en: "Eid & Ramadan Gifting", ar: "هدايا العيد ورمضان" },
    desc: {
      en: "Curated olive-green gift boxes and tiered brass platters designed for family visits across Kuwait.",
      ar: "صناديق زيتونية وصواني نحاسية مصممة خصيصاً لزيارات الأهل والأعياد في الكويت.",
    },
  },
  {
    title: { en: "Diwaniya & Majlis", ar: "الديوانية والمجالس" },
    desc: {
      en: "Individually foil-sealed Swiss chocolate squares for effortless, hygienic hospitality serving.",
      ar: "مربعات شوكولاتة سويسرية مغلفة بشكل فردي لتقديم أنيق وصحي في الديوانية.",
    },
  },
  {
    title: { en: "Weddings & Receptions", ar: "الأفراح والاستقبالات" },
    desc: {
      en: "Bespoke monogrammed sleeves in ivory, brushed gold, or olive to match your event palette.",
      ar: "أغلفة مخصصة بالأسماء والألوان التي تناسب طابع حفلات الاستقبال والزفاف.",
    },
  },
  {
    title: { en: "Corporate & Salons", ar: "الشركات والصالونات" },
    desc: {
      en: "Custom-logo chocolates produced in 48 hours for client lounges, exhibitions, and VIP gifting.",
      ar: "شوكولاتة بشعار شركتك تجهز خلال ٤٨ ساعة للمعارض والصالونات وكبار الشخصيات.",
    },
  },
];

const CLIENT_NOTES = [
  {
    quote: {
      en: "Our guests in Salmiya immediately asked where the olive-box pralines came from. Moving from Instagram DMs to a proper storefront makes re-ordering effortless.",
      ar: "ضيوفنا في السالمية سألوا فوراً عن مصدر الصندوق الزيتوني. وجود متجر إلكتروني يسهل إعادة الطلب بشكل كبير.",
    },
    author: { en: "Al-Mansoor Hospitality", ar: "شركة المنصور للضيافة" },
    location: { en: "Kuwait City", ar: "مدينة الكويت" },
  },
  {
    quote: {
      en: "Dovilla produced 500 custom-wrapped Swiss squares for our clinic opening in Hawalli within two days. Unmatched finish and crisp hazelnut praline.",
      ar: "أنتجت دوفيلا ٥٠٠ قطعة مغلفة بشعارنا لافتتاح عيادتنا في حولي خلال يومين فقط بجودة سويسرية استثنائية.",
    },
    author: { en: "Derma Care Boutique", ar: "بوتيك ديرما كير" },
    location: { en: "Hawalli, Kuwait", ar: "حولي، الكويت" },
  },
];

function HomeContent() {
  const { lang, addToCart, addCustomSample, setActiveProduct } = useStore();
  const [category, setCategory] = useState<ProductCategory>("all");
  const [scrollProgress, setScrollProgress] = useState(35);

  const pageRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const sections = gsap.utils.toArray<HTMLElement>(".gsap-reveal");
      sections.forEach((section) => {
        gsap.fromTo(
          section,
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 85%",
              once: true,
            },
          }
        );
      });

      gsap.fromTo(
        ".editorial-card",
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".editorial-grid",
            start: "top 82%",
            once: true,
          },
        }
      );
    },
    { scope: pageRef }
  );

  useGSAP(
    () => {
      gsap.fromTo(
        ".product-slide-card",
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.4,
          stagger: 0.05,
          ease: "power2.out",
        }
      );
    },
    { dependencies: [category], scope: pageRef }
  );

  const scrollCarousel = (direction: "prev" | "next") => {
    const el = carouselRef.current;
    if (!el) return;
    const step = 320;
    const sign = lang === "ar" ? -1 : 1;
    el.scrollBy({
      left: (direction === "next" ? step : -step) * sign,
      behavior: "smooth",
    });
  };

  const handleCarouselScroll = () => {
    const el = carouselRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) {
      setScrollProgress(100);
      return;
    }
    const pct = Math.min(
      100,
      Math.max(25, (Math.abs(el.scrollLeft) / maxScroll) * 75 + 25)
    );
    setScrollProgress(pct);
  };

  const filteredProducts =
    category === "all"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === category);

  return (
    <div ref={pageRef}>
      {/* 1. Full-Bleed Split Hero Slider */}
      <HeroSlider lang={lang} />

      {/* 2. Horizontal Product Carousel with Explicit Add to Cart Buttons */}
      <section
        id="collections"
        className="gsap-reveal mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8"
      >
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-primary mb-1.5">
              {lang === "en" ? "CURATED CREATIONS" : "تشكيلة دوفيلا"}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-foreground">
              {lang === "en" ? "Find your creation" : "اختر تحفتك"}
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  category === cat.id
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border text-muted-foreground hover:text-foreground hover:border-foreground/30"
                }`}
              >
                {cat[lang]}
              </button>
            ))}
          </div>
        </div>

        <div
          ref={carouselRef}
          onScroll={handleCarouselScroll}
          className="mt-8 flex gap-5 overflow-x-auto pb-2 snap-x snap-mandatory no-scrollbar"
        >
          {filteredProducts.map((product) => (
            <article
              key={product.id}
              className="product-slide-card group relative flex w-[280px] sm:w-[305px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative aspect-[4/4] overflow-hidden bg-surface image-frame">
                <Image
                  src={product.image}
                  alt={product.name[lang]}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="305px"
                />
                {product.badge && (
                  <span className="absolute start-3 top-3 rounded-full bg-primary px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-primary-foreground">
                    {product.badge[lang]}
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => setActiveProduct(product)}
                  className="absolute end-3 top-3 rounded-full bg-background/90 backdrop-blur-xs border border-border p-2 text-foreground opacity-90 hover:opacity-100 transition-opacity"
                  aria-label={`Quick view ${product.name[lang]}`}
                >
                  <Eye className="h-3.5 w-3.5" strokeWidth={1.5} />
                </button>
              </div>

              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <p className="text-[11px] text-muted-foreground tabular-nums">
                    {product.weight} · {product.pieces}
                  </p>
                  <h3 className="mt-1 font-serif text-lg font-semibold text-foreground leading-snug">
                    {product.name[lang]}
                  </h3>
                  <p className="mt-1 text-xs text-muted-foreground line-clamp-1">
                    {product.subtitle[lang]}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 border-t border-border/70 pt-3">
                  <span className="text-sm font-semibold text-foreground tabular-nums">
                    {formatKwd(product.priceKwd)}
                  </span>
                  <button
                    type="button"
                    onClick={() => addToCart(product)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3.5 py-1.5 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90 active:scale-[0.98]"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.75} />
                    <span>{lang === "en" ? "Add to Cart" : "أضف للسلة"}</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="h-[2px] w-36 sm:w-48 overflow-hidden rounded-full bg-border">
              <div
                className="h-full bg-foreground transition-all duration-300"
                style={{ width: `${scrollProgress}%` }}
              />
            </div>
            <Link
              href="/collections"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-foreground hover:text-primary transition-colors"
            >
              <span>{lang === "en" ? "View all" : "عرض الكل"}</span>
              <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" strokeWidth={1.5} />
            </Link>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollCarousel("prev")}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-foreground hover:bg-surface transition-colors"
              aria-label="Scroll products left"
            >
              <ChevronLeft className="h-4 w-4 rtl:rotate-180" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              onClick={() => scrollCarousel("next")}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-foreground hover:bg-surface transition-colors"
              aria-label="Scroll products right"
            >
              <ChevronRight className="h-4 w-4 rtl:rotate-180" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </section>

      {/* 3. Swiss Heritage & Quality Craftsmanship (Open Editorial — No Background Boxes) */}
      <section className="gsap-reveal border-t border-border py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6 relative aspect-[4/3] overflow-hidden rounded-2xl image-frame">
              <Image
                src="/images/product-wafer-pralines.jpg"
                alt="Dovilla Swiss Couverture & Hazelnut Pralines"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>

            <div className="lg:col-span-6 space-y-6">
              <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-primary">
                {lang === "en" ? "THE DOVILLA STANDARD" : "معيار دوفيلا"}
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight text-foreground leading-[1.1]">
                {lang === "en"
                  ? "Swiss Couverture, Tempered Daily in Hawalli."
                  : "كاكاو سويسري فاخر، يُحضّر يومياً في حولي."}
              </h2>
              <p className="text-base text-muted-foreground leading-relaxed">
                {lang === "en"
                  ? "Every Dovilla creation begins with pure European cocoa butter, roasted Piedmont-grade hazelnuts, and crisp feuilletine wafer—never compound substitutes. Produced in our licensed Kuwait facility under strict climate control."
                  : "تبدأ كل قطعة من دوفيلا بزبدة الكاكاو الأوروبية النقية والبندق المحمص والويفر المقرمش—بدون أي بدائل صناعية، وفي مصنعنا المرخص في الكويت."}
              </p>

              <div className="grid grid-cols-3 gap-6 border-t border-border pt-6">
                <div>
                  <div className="flex items-center gap-1.5 text-primary mb-1">
                    <Award className="h-4 w-4" strokeWidth={1.5} />
                    <span className="text-xs font-medium">
                      {lang === "en" ? "Origin" : "المصدر"}
                    </span>
                  </div>
                  <p className="font-serif text-2xl font-semibold text-foreground tabular-nums">
                    70%
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {lang === "en" ? "Swiss Couverture" : "شوكولاتة سويسرية"}
                  </p>
                </div>
                <div>
                  <div className="flex items-center gap-1.5 text-primary mb-1">
                    <ShieldCheck className="h-4 w-4" strokeWidth={1.5} />
                    <span className="text-xs font-medium">
                      {lang === "en" ? "Licensed" : "الترخيص"}
                    </span>
                  </div>
                  <p className="font-serif text-2xl font-semibold text-foreground tabular-nums">
                    1493
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {lang === "en" ? "Kuwait 2026 Lic." : "ترخيص ٢٠٢٦"}
                  </p>
                </div>
                <div>
                  <div className="flex items-center gap-1.5 text-primary mb-1">
                    <ThermometerSnowflake className="h-4 w-4" strokeWidth={1.5} />
                    <span className="text-xs font-medium">
                      {lang === "en" ? "Chilled" : "التبريد"}
                    </span>
                  </div>
                  <p className="font-serif text-2xl font-semibold text-foreground tabular-nums">
                    18°C
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {lang === "en" ? "Fleet Delivery" : "توصيل مبرد"}
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  href="/craft"
                  className="inline-flex items-center gap-2 text-sm font-medium text-foreground underline underline-offset-4 hover:text-primary transition-colors"
                >
                  <span>
                    {lang === "en"
                      ? "Read about our Swiss craft & hygiene standards"
                      : "اقرأ المزيد عن معايير الجودة والحرفية"}
                  </span>
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" strokeWidth={1.5} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Centered Editorial Statement + 3 Tall Category Cards */}
      <section className="gsap-reveal border-t border-border py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center space-y-3">
            <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-primary">
              {lang === "en" ? "SWISS FORMULATIONS" : "صناعة سويسرية"}
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium tracking-tight text-foreground">
              {lang === "en"
                ? "Crafted in Hawalli, Delivered Chilled"
                : "صُنع في حولي، ويصل مبرداً"}
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              {lang === "en"
                ? "Single-origin Swiss couverture paired with Gulf hospitality traditions—from intimate family gifting to 100 kg corporate and café contracts."
                : "شوكولاتة سويسرية فاخرة ممزوجة بأصالة الضيافة الكويتية—من الهدايا العائلية إلى عقود الشركات والمقاهي."}
            </p>
          </div>

          <div className="editorial-grid mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
            {EDITORIAL_CARDS.map((card) => (
              <Link
                key={card.title.en}
                href={card.href}
                className="editorial-card group relative aspect-[4/5] overflow-hidden rounded-2xl image-frame"
              >
                <Image
                  src={card.image}
                  alt={card.title[lang]}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                <span className="absolute start-4 top-4 rounded-full bg-background/90 backdrop-blur-xs px-3 py-1 text-[11px] font-medium text-foreground">
                  {card.tag[lang]}
                </span>
                <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-2">
                  <h3 className="font-serif text-2xl font-semibold text-white">
                    {card.title[lang]}
                  </h3>
                  <ArrowRight
                    className="h-5 w-5 shrink-0 text-white/90 transition-transform group-hover:translate-x-1 rtl:rotate-180"
                    strokeWidth={1.5}
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Kuwait Occasions & Gifting Concierge (Clean Hairlines, No Boxes) */}
      <section className="gsap-reveal border-t border-border py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl space-y-2">
              <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-primary">
                {lang === "en" ? "GIFTING CONCIERGE" : "مناسبات الكويت"}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-foreground">
                {lang === "en"
                  ? "Designed for Every Kuwaiti Gathering"
                  : "مصممة لكل مناسبة كويتية"}
              </h2>
            </div>
            <Link
              href="/corporate"
              className="text-xs font-medium text-foreground underline underline-offset-4 hover:text-primary transition-colors"
            >
              {lang === "en" ? "Explore Corporate & Events" : "تصفح خدمات الشركات"}
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {OCCASIONS.map((item, idx) => (
              <div key={item.title.en} className="border-t border-border pt-5 space-y-2.5">
                <span className="text-xs font-medium text-muted-foreground tabular-nums">
                  0{idx + 1}
                </span>
                <h3 className="font-serif text-xl font-semibold text-foreground">
                  {item.title[lang]}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.desc[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Custom Corporate & Event Branding Studio */}
      <div className="gsap-reveal">
        <CustomBrandingStudio
          lang={lang}
          onAddCustomSample={addCustomSample}
        />
      </div>

      {/* 7. B2B Wholesale Calculator (12kg - 100kg) */}
      <div className="gsap-reveal">
        <WholesaleSection lang={lang} />
      </div>

      {/* 8. Client & Hospitality Endorsements (No Star Icons, No Card Boxes) */}
      <section className="gsap-reveal border-t border-border py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-primary mb-8">
            {lang === "en" ? "TRUSTED ACROSS KUWAIT" : "ثقة عملائنا في الكويت"}
          </p>
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
            {CLIENT_NOTES.map((note) => (
              <blockquote
                key={note.author.en}
                className="border-s-2 border-primary ps-6 space-y-4"
              >
                <p className="font-serif text-xl sm:text-2xl font-normal text-foreground leading-relaxed">
                  “{note.quote[lang]}”
                </p>
                <footer className="text-xs text-muted-foreground">
                  <span className="font-semibold text-foreground">
                    {note.author[lang]}
                  </span>{" "}
                  · {note.location[lang]}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Digital Flagship Advantage */}
      <div className="gsap-reveal">
        <DigitalAdvantageSection lang={lang} />
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <SiteShell>
      <HomeSwitcher />
    </SiteShell>
  );
}

function HomeSwitcher() {
  const { brandTheme } = useStore();
  return brandTheme === "laderach" ? <LaderachTemplate /> : <HomeContent />;
}
