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
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  ThermometerSnowflake,
  Award,
} from "lucide-react";
import { PRODUCTS, ProductCategory, formatKwd } from "@/data/dovilla";
import { useStore } from "@/context/StoreContext";
import { CustomBrandingStudio } from "@/components/CustomBrandingStudio";
import { WholesaleSection } from "@/components/WholesaleSection";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const LADERACH_HERO_SLIDES = [
  {
    eyebrow: { en: "FRESH FROM THE ATELIER", ar: "طازجة من الأتيليه" },
    title: {
      en: "Pure Swiss Chocolate. Crafted for Kuwait.",
      ar: "شوكولاتة سويسرية نقية. صُنعت للكويت.",
    },
    subtitle: {
      en: "Hand-tempered couverture, roasted hazelnuts, and artisanal pralines—delivered chilled to your door.",
      ar: "شوكولاتة سويسرية محضرة يدوياً مع البندق المحمص والبرالين الفاخر بتوصيل مبرد.",
    },
    cta: { en: "Shop Collection", ar: "تسوق التشكيلة" },
    image: "/images/hero-atelier.jpg",
    href: "/collections",
  },
  {
    eyebrow: { en: "CORPORATE & BESPOKE", ar: "للشركات والمناسبات" },
    title: {
      en: "Your Brand, Wrapped in Swiss Craft.",
      ar: "شعارك مطبوع بفخامة سويسرية.",
    },
    subtitle: {
      en: "Custom-sleeved bars and foil squares tailored for Kuwaiti companies, salons, and receptions.",
      ar: "ألواح ومربعات مغلفة خصيصاً للشركات والصالونات والاستقبالات في الكويت.",
    },
    cta: { en: "Design Your Batch", ar: "صمّم باقتك" },
    image: "/images/product-custom-bars.jpg",
    href: "/corporate",
  },
];

const LADERACH_CATEGORIES = [
  {
    title: { en: "Signature Gift Boxes", ar: "صناديق الهدايا الفاخرة" },
    caption: { en: "Olive-green hinged boxes", ar: "صناديق زيتونية أنيقة" },
    image: "/images/product-olive-box.jpg",
    href: "/collections",
  },
  {
    title: { en: "Swiss Foil Squares", ar: "مربعات الكاكاو السويسري" },
    caption: { en: "Single-origin tasting squares", ar: "قطع تذوق مغلفة" },
    image: "/images/product-foil-squares.jpg",
    href: "/collections",
  },
  {
    title: { en: "Artisanal Bonbons", ar: "بونبون الأتيليه" },
    caption: { en: "Hand-painted cocoa butter", ar: "مطلي يدوياً بزبدة الكاكاو" },
    image: "/images/product-marbled-bonbons.jpg",
    href: "/collections",
  },
  {
    title: { en: "Majlis Platters", ar: "صواني الضيافة" },
    caption: { en: "Ready-to-serve hospitality", ar: "جاهزة لتقديم المجالس" },
    image: "/images/product-majlis-platter.jpg",
    href: "/wholesale",
  },
];

const SWISS_PILLARS = [
  {
    num: "01",
    title: { en: "Freshness First", ar: "الطزاجة أولاً" },
    body: {
      en: "Crafted in small daily batches in Hawalli so every praline arrives with crisp snap and peak aroma.",
      ar: "تُحضّر بكميات يومية محدودة في حولي لتصلك بأعلى نضارة ونكهة.",
    },
  },
  {
    num: "02",
    title: { en: "Swiss Couverture", ar: "شوكولاتة سويسرية أصلية" },
    body: {
      en: "100% pure European cocoa butter and roasted Piedmont-grade hazelnuts—never compound coatings.",
      ar: "زبدة كاكاو أوروبية نقية ١٠٠٪ وبندق محمص فاخر بدون أي بدائل.",
    },
  },
  {
    num: "03",
    title: { en: "Kuwaiti Craftsmanship", ar: "حرفية كويتية متقنة" },
    body: {
      en: "Licensed facility (1493/2026) with an 18°C climate-controlled fleet serving every governorate.",
      ar: "مصنع مرخص (١٤٩٣/٢٠٢٦) وأسطول توصيل مبرد ١٨ درجة لجميع المحافظات.",
    },
  },
];

export function LaderachTemplate() {
  const { lang, addToCart, addCustomSample, setActiveProduct } = useStore();
  const [slideIdx, setSlideIdx] = useState(0);
  const [category, setCategory] = useState<ProductCategory>("all");
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const blocks = gsap.utils.toArray<HTMLElement>(".lad-reveal");
      blocks.forEach((el) => {
        gsap.fromTo(
          el,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              once: true,
            },
          }
        );
      });
    },
    { scope: containerRef }
  );

  const slide = LADERACH_HERO_SLIDES[slideIdx];
  const filteredProducts =
    category === "all"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === category);

  return (
    <div ref={containerRef} className="bg-background text-foreground">
      {/* Läderach-style Full-Bleed Boutique Hero (starts below fixed white header) */}
      <section className="relative pt-24 sm:pt-28">
        <div className="relative mx-auto max-w-[1440px] overflow-hidden">
          <div className="relative h-[520px] sm:h-[620px] w-full">
            <Image
              src={slide.image}
              alt={slide.title[lang]}
              fill
              priority
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-transparent rtl:bg-gradient-to-l" />

            <div className="relative z-10 flex h-full max-w-2xl flex-col justify-center px-6 sm:px-12 lg:px-16 text-white">
              <p className="text-[11px] font-semibold tracking-[0.25em] uppercase text-[#E5C98B]">
                {slide.eyebrow[lang]}
              </p>
              <h1 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.06]">
                {slide.title[lang]}
              </h1>
              <p className="mt-4 text-sm sm:text-base text-white/85 max-w-lg leading-relaxed">
                {slide.subtitle[lang]}
              </p>

              <div className="mt-7 flex items-center gap-4">
                <Link
                  href={slide.href}
                  className="inline-flex items-center gap-2 bg-primary px-6 py-3 text-xs sm:text-sm font-semibold tracking-wide text-primary-foreground transition-opacity hover:opacity-90"
                >
                  <span>{slide.cta[lang]}</span>
                  <ArrowRight
                    className="h-4 w-4 rtl:rotate-180"
                    strokeWidth={1.75}
                  />
                </Link>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      setSlideIdx(
                        (prev) =>
                          (prev - 1 + LADERACH_HERO_SLIDES.length) %
                          LADERACH_HERO_SLIDES.length
                      )
                    }
                    className="border border-white/30 bg-black/30 p-2 text-white hover:bg-black/50 transition-colors"
                    aria-label="Previous hero slide"
                  >
                    <ChevronLeft
                      className="h-4 w-4 rtl:rotate-180"
                      strokeWidth={1.5}
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSlideIdx(
                        (prev) => (prev + 1) % LADERACH_HERO_SLIDES.length
                      )
                    }
                    className="border border-white/30 bg-black/30 p-2 text-white hover:bg-black/50 transition-colors"
                    aria-label="Next hero slide"
                  >
                    <ChevronRight
                      className="h-4 w-4 rtl:rotate-180"
                      strokeWidth={1.5}
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Swiss Freshness Bar */}
      <section className="border-b border-border bg-surface py-4">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-6 sm:gap-12 px-4 text-xs font-medium text-foreground">
          <span className="flex items-center gap-2">
            <Award className="h-4 w-4 text-primary" strokeWidth={1.5} />
            {lang === "en"
              ? "100% Swiss Couverture"
              : "شوكولاتة سويسرية أصلية ١٠٠٪"}
          </span>
          <span className="flex items-center gap-2">
            <ThermometerSnowflake
              className="h-4 w-4 text-primary"
              strokeWidth={1.5}
            />
            {lang === "en"
              ? "18°C Chilled Kuwait Delivery"
              : "توصيل مبرد ١٨ درجة في الكويت"}
          </span>
          <span className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-primary" strokeWidth={1.5} />
            {lang === "en"
              ? "Licensed Atelier 1493 / 2026"
              : "أتيليه مرخص ١٤٩٣ / ٢٠٢٦"}
          </span>
        </div>
      </section>

      {/* Läderach-Style 4-Column Category Gallery */}
      <section className="lad-reveal mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-primary">
              {lang === "en" ? "BOUTIQUE CATEGORIES" : "أقسام البوتيك"}
            </p>
            <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-foreground">
              {lang === "en"
                ? "Discover the World of Dovilla"
                : "اكتشف عالم دوفيلا"}
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {LADERACH_CATEGORIES.map((cat) => (
            <Link
              key={cat.title.en}
              href={cat.href}
              className="group block space-y-3"
            >
              <div className="relative aspect-[4/4.3] overflow-hidden bg-surface image-frame">
                <Image
                  src={cat.image}
                  alt={cat.title[lang]}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
              </div>
              <div>
                <h3 className="font-serif text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                  {cat.title[lang]}
                </h3>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {cat.caption[lang]}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Crisp Gallery Product Grid with Add to Cart */}
      <section className="lad-reveal border-t border-border py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between mb-10">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-primary">
                {lang === "en" ? "ONLINE BOUTIQUE" : "المتجر الإلكتروني"}
              </p>
              <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-foreground">
                {lang === "en" ? "Bestselling Creations" : "الأكثر مبيعاً"}
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { id: "all" as const, en: "All", ar: "الكل" },
                { id: "gift-boxes" as const, en: "Gift Boxes", ar: "صناديق" },
                {
                  id: "swiss-squares" as const,
                  en: "Swiss Squares",
                  ar: "مربعات",
                },
                { id: "pralines" as const, en: "Pralines", ar: "برالين" },
                { id: "hospitality" as const, en: "Majlis", ar: "المجالس" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCategory(tab.id)}
                  className={`border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    category === tab.id
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {tab[lang]}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                className="group flex flex-col border-b border-border pb-6"
              >
                <div className="relative aspect-[4/3.6] overflow-hidden bg-surface image-frame">
                  <Image
                    src={product.image}
                    alt={product.name[lang]}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  {product.badge && (
                    <span className="absolute start-3 top-3 bg-primary px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary-foreground">
                      {product.badge[lang]}
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => setActiveProduct(product)}
                    className="absolute end-3 top-3 bg-background/90 p-2 text-foreground border border-border opacity-90 hover:opacity-100"
                    aria-label={`Quick view ${product.name[lang]}`}
                  >
                    <Eye className="h-4 w-4" strokeWidth={1.5} />
                  </button>
                </div>

                <div className="mt-4 flex flex-1 flex-col justify-between">
                  <div>
                    <p className="text-[11px] text-muted-foreground tabular-nums">
                      {product.weight} · {product.pieces}
                    </p>
                    <h3 className="mt-1 font-serif text-xl font-semibold text-foreground">
                      {product.name[lang]}
                    </h3>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {product.subtitle[lang]}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3">
                    <span className="text-base font-semibold text-foreground tabular-nums">
                      {formatKwd(product.priceKwd)}
                    </span>
                    <button
                      type="button"
                      onClick={() => addToCart(product)}
                      className="inline-flex items-center gap-2 bg-primary px-4 py-2 text-xs font-semibold tracking-wide text-primary-foreground transition-opacity hover:opacity-90"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.75} />
                      <span>{lang === "en" ? "Add to Cart" : "أضف للسلة"}</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Läderach 3-Pillar Storytelling: Freshness · Switzerland · Craftsmanship */}
      <section className="lad-reveal border-t border-border bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl space-y-2 mb-12">
            <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-primary">
              {lang === "en" ? "SWISS HERITAGE" : "التراث السويسري"}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-foreground">
              {lang === "en"
                ? "Three Pillars of Dovilla Quality"
                : "ثلاث ركائز لجودة دوفيلا"}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {SWISS_PILLARS.map((pillar) => (
              <div
                key={pillar.num}
                className="border-t border-border pt-6 space-y-2.5"
              >
                <span className="text-xs font-semibold text-primary tabular-nums">
                  {pillar.num}
                </span>
                <h3 className="font-serif text-2xl font-semibold text-foreground">
                  {pillar.title[lang]}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {pillar.body[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Branding & B2B Wholesale */}
      <div className="lad-reveal">
        <CustomBrandingStudio lang={lang} onAddCustomSample={addCustomSample} />
      </div>
      <div className="lad-reveal">
        <WholesaleSection lang={lang} />
      </div>
    </div>
  );
}
