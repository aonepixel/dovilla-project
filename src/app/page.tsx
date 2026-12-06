"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  ShoppingBag,
  Eye,
  ExternalLink,
  Phone,
  MapPin,
  ShieldCheck,
  Truck,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import {
  BRAND,
  Language,
  PRODUCTS,
  Product,
  ProductCategory,
  formatKwd,
} from "@/data/dovilla";
import { Navbar } from "@/components/Navbar";
import { HeroSlider } from "@/components/HeroSlider";
import { CartDrawer, CartItem } from "@/components/CartDrawer";
import { ProductModal } from "@/components/ProductModal";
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
    href: "#collections",
  },
  {
    tag: { en: "Custom Foil", ar: "تغليف مخصص" },
    title: { en: "Corporate & Event Suites", ar: "أجنحة الشركات والمناسبات" },
    image: "/images/product-custom-bars.jpg",
    href: "#custom-branding",
  },
  {
    tag: { en: "Hospitality", ar: "ضيافة المجالس" },
    title: { en: "Grand Majlis Platters", ar: "صواني الضيافة الملكية" },
    image: "/images/product-majlis-platter.jpg",
    href: "#wholesale",
  },
];

export default function HomePage() {
  const [lang, setLang] = useState<Language>("en");
  const [isDark, setIsDark] = useState(false);
  const [category, setCategory] = useState<ProductCategory>("all");
  const [cart, setCart] = useState<CartItem[]>([
    {
      id: PRODUCTS[0].id,
      name: PRODUCTS[0].name,
      variant: PRODUCTS[0].variants[0].en,
      priceKwd: PRODUCTS[0].priceKwd,
      image: PRODUCTS[0].image,
      quantity: 1,
    },
  ]);
  const [cartOpen, setCartOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [scrollProgress, setScrollProgress] = useState(35);

  const pageRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);

  // Sync `.dark` class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [isDark]);

  // GSAP scroll reveals across sections
  useGSAP(
    () => {
      const sections = gsap.utils.toArray<HTMLElement>(".gsap-reveal");
      sections.forEach((section) => {
        gsap.fromTo(
          section,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 84%",
              once: true,
            },
          }
        );
      });

      gsap.fromTo(
        ".editorial-card",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.14,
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

  // Animate product cards when category changes
  useGSAP(
    () => {
      gsap.fromTo(
        ".product-slide-card",
        { y: 18, opacity: 0, scale: 0.98 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.45,
          stagger: 0.06,
          ease: "power2.out",
        }
      );
    },
    { dependencies: [category], scope: pageRef }
  );

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2400);
  };

  const handleAddToCart = (product: Product, variantName?: string) => {
    const variant = variantName ?? product.variants[0][lang];
    setCart((prev) => {
      const existing = prev.find(
        (item) => item.id === product.id && item.variant === variant
      );
      if (existing) {
        return prev.map((item) =>
          item.id === product.id && item.variant === variant
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          variant,
          priceKwd: product.priceKwd,
          image: product.image,
          quantity: 1,
        },
      ];
    });
    showToast(
      lang === "en"
        ? `Added ${product.name.en} to bag`
        : `تمت إضافة ${product.name.ar} إلى السلة`
    );
  };

  const handleAddCustomSample = (
    brandName: string,
    foilLabel: string,
    priceKwd: number
  ) => {
    const customId = `custom-${brandName.toLowerCase().replace(/\s+/g, "-")}`;
    const variant = `${brandName} · ${foilLabel}`;
    setCart((prev) => [
      ...prev,
      {
        id: customId,
        name: {
          en: "Custom Branded Swiss Batch",
          ar: "باقة شوكولاتة بشعارك الخاص",
        },
        variant,
        priceKwd,
        image: "/images/product-custom-bars.jpg",
        quantity: 1,
      },
    ]);
    setCartOpen(true);
  };

  const handleUpdateQty = (id: string, variant: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id && item.variant === variant
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemove = (id: string, variant: string) => {
    setCart((prev) =>
      prev.filter((item) => !(item.id === id && item.variant === variant))
    );
  };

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

  const totalCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div
      ref={pageRef}
      dir={lang === "ar" ? "rtl" : "ltr"}
      className="min-h-screen flex flex-col bg-background text-foreground transition-colors duration-500"
    >
      <Navbar
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === "en" ? "ar" : "en"))}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        cartCount={totalCount}
        onOpenCart={() => setCartOpen(true)}
      />

      <main className="flex-1">
        {/* Reference-style Full-Bleed Split Hero Slider */}
        <HeroSlider lang={lang} />

        {/* Reference-style Horizontal Product Carousel */}
        <section
          id="collections"
          className="gsap-reveal mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
        >
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-foreground">
              {lang === "en" ? "Find your creation" : "اختر تحفتك"}
            </h2>

            {/* Category pill tabs (like reference Best Sellers / New Arrivals) */}
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all ${
                    category === cat.id
                      ? "border-primary bg-primary text-primary-foreground shadow-xs"
                      : "border-border bg-card text-muted-foreground hover:text-foreground hover:bg-surface"
                  }`}
                >
                  {cat[lang]}
                </button>
              ))}
            </div>
          </div>

          {/* Horizontal Snap Carousel */}
          <div
            ref={carouselRef}
            onScroll={handleCarouselScroll}
            className="mt-8 flex gap-5 overflow-x-auto pb-2 snap-x snap-mandatory no-scrollbar"
          >
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                className="product-slide-card group relative flex w-[270px] sm:w-[295px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative aspect-[4/4.1] overflow-hidden bg-surface image-frame">
                  <Image
                    src={product.image}
                    alt={product.name[lang]}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="300px"
                  />
                  {product.badge && (
                    <span className="absolute start-3 top-3 rounded-full bg-primary px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-primary-foreground shadow-xs">
                      {product.badge[lang]}
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => setActiveProduct(product)}
                    className="absolute end-3 top-3 rounded-full bg-background/90 backdrop-blur-xs border border-border p-2 text-foreground opacity-85 hover:opacity-100 transition-opacity"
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
                  </div>

                  <div className="mt-4 flex items-center justify-between pt-2">
                    <span className="text-sm font-semibold text-foreground tabular-nums">
                      {formatKwd(product.priceKwd)}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleAddToCart(product)}
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-foreground text-background transition-transform hover:scale-105 active:scale-95"
                      aria-label={`Add ${product.name[lang]} to bag`}
                    >
                      <ShoppingBag className="h-4 w-4" strokeWidth={1.75} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Bottom Carousel Progress + Arrows (like reference) */}
          <div className="mt-6 flex items-center justify-between gap-4">
            <div className="h-[2px] w-36 sm:w-48 overflow-hidden rounded-full bg-border">
              <div
                className="h-full bg-foreground transition-all duration-300"
                style={{ width: `${scrollProgress}%` }}
              />
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollCarousel("prev")}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-card text-foreground hover:bg-surface transition-colors"
                aria-label="Scroll products left"
              >
                <ChevronLeft className="h-4 w-4 rtl:rotate-180" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={() => scrollCarousel("next")}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-card text-foreground hover:bg-surface transition-colors"
                aria-label="Scroll products right"
              >
                <ChevronRight className="h-4 w-4 rtl:rotate-180" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </section>

        {/* Reference-style Centered Editorial Statement + 3 Tall Category Cards */}
        <section className="gsap-reveal mx-auto max-w-7xl px-4 pb-16 sm:px-6 sm:pb-24 lg:px-8">
          <div className="mx-auto max-w-2xl text-center space-y-3">
            <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-primary">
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

          <div className="editorial-grid mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {EDITORIAL_CARDS.map((card) => (
              <a
                key={card.title.en}
                href={card.href}
                className="editorial-card group relative aspect-[4/5] overflow-hidden rounded-2xl image-frame bg-surface"
              >
                <Image
                  src={card.image}
                  alt={card.title[lang]}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                <span className="absolute start-4 top-4 rounded-full bg-background/90 backdrop-blur-xs px-3 py-1 text-[11px] font-medium text-foreground">
                  {card.tag[lang]}
                </span>
                <div className="absolute inset-x-5 bottom-5">
                  <h3 className="font-serif text-2xl font-semibold text-white">
                    {card.title[lang]}
                  </h3>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Custom Corporate & Event Branding Studio */}
        <div className="gsap-reveal">
          <CustomBrandingStudio
            lang={lang}
            onAddCustomSample={handleAddCustomSample}
          />
        </div>

        {/* B2B Wholesale Calculator (12kg - 100kg) */}
        <div className="gsap-reveal">
          <WholesaleSection lang={lang} />
        </div>

        {/* Why a Digital Flagship Alongside Instagram */}
        <div className="gsap-reveal">
          <DigitalAdvantageSection lang={lang} />
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card transition-colors duration-500">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
            <div className="md:col-span-5 space-y-3">
              <div className="flex items-center gap-3">
                <div className="relative h-11 w-11 overflow-hidden rounded-full image-frame bg-surface">
                  <Image
                    src="/images/dovilla-logo.jpg"
                    alt="Dovilla Logo"
                    fill
                    className="object-cover"
                    sizes="44px"
                  />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-foreground">
                    {lang === "en" ? BRAND.nameEn : BRAND.nameAr}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    {lang === "en" ? BRAND.legalEn : BRAND.legalAr}
                  </p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground max-w-sm leading-relaxed">
                {lang === "en"
                  ? "Specialized in fine Swiss chocolates, custom-branded hospitality suites, and wholesale confectionery across the State of Kuwait."
                  : "متخصصون في صناعة الشوكولاتة السويسرية الفاخرة، التغليف المخصص للشركات، وتوريد الجملة في دولة الكويت."}
              </p>
            </div>

            <div className="md:col-span-4 space-y-2.5 text-sm text-muted-foreground">
              <h4 className="font-medium text-foreground">
                {lang === "en" ? "Atelier & Contact" : "العنوان والتواصل"}
              </h4>
              <p className="flex items-start gap-2">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                  strokeWidth={1.5}
                />
                <span>{lang === "en" ? BRAND.addressEn : BRAND.addressAr}</span>
              </p>
              <p className="flex items-center gap-2 tabular-nums">
                <Phone
                  className="h-4 w-4 shrink-0 text-primary"
                  strokeWidth={1.5}
                />
                <a
                  href={`https://wa.me/${BRAND.whatsappNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-foreground"
                >
                  {BRAND.phoneDisplay}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <ExternalLink
                  className="h-4 w-4 shrink-0 text-primary"
                  strokeWidth={1.5}
                />
                <a
                  href={BRAND.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-foreground"
                >
                  @dovilla.sweet
                </a>
              </p>
            </div>

            <div className="md:col-span-3 space-y-2.5 text-sm text-muted-foreground">
              <h4 className="font-medium text-foreground">
                {lang === "en" ? "Standards" : "المعايير"}
              </h4>
              <p className="flex items-center gap-2">
                <ShieldCheck
                  className="h-4 w-4 shrink-0 text-primary"
                  strokeWidth={1.5}
                />
                <span>
                  {lang === "en"
                    ? `Commercial Lic. ${BRAND.license}`
                    : `ترخيص تجاري ${BRAND.license}`}
                </span>
              </p>
              <p className="flex items-center gap-2">
                <Truck
                  className="h-4 w-4 shrink-0 text-primary"
                  strokeWidth={1.5}
                />
                <span>
                  {lang === "en"
                    ? "Temperature-Controlled Fleet"
                    : "أسطول توصيل مبرد بالكامل"}
                </span>
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
            <span>© 2026 {BRAND.legalEn}</span>
            <span>
              {lang === "en"
                ? "Kuwait Digital Flagship Concept"
                : "منصة دوفيلا الرقمية — الكويت"}
            </span>
          </div>
        </div>
      </footer>

      {/* Toast confirmation */}
      {toastMessage && (
        <div className="fixed bottom-5 start-1/2 z-50 -translate-x-1/2 rounded-full bg-foreground px-4 py-2 text-xs font-medium text-background shadow-lg">
          {toastMessage}
        </div>
      )}

      <ProductModal
        product={activeProduct}
        lang={lang}
        onClose={() => setActiveProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemove}
        onClear={() => setCart([])}
        lang={lang}
      />
    </div>
  );
}
