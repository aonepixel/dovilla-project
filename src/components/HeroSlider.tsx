"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Language } from "@/data/dovilla";

gsap.registerPlugin(useGSAP);

interface HeroSliderProps {
  lang: Language;
}

const SLIDES = [
  {
    id: 0,
    eyebrow: { en: "SWISS ARTISANRY · KUWAIT", ar: "حرفية سويسرية · الكويت" },
    titleStart: { en: "Swiss cacao crafted", ar: "كاكاو سويسري فاخر" },
    titleItalic: { en: "for hospitality.", ar: "لضيافة الكويت." },
    cta: { en: "Shop Now", ar: "تسوق الآن" },
    href: "#collections",
    imageLeft: "/images/hero-atelier.jpg",
    imageRight: "/images/product-olive-box.jpg",
  },
  {
    id: 1,
    eyebrow: { en: "CORPORATE & EVENTS", ar: "للشركات والمناسبات" },
    titleStart: { en: "Your brand wrapped", ar: "شعارك مطبوع" },
    titleItalic: { en: "in velvet foil.", ar: "بفويل فاخر." },
    cta: { en: "Brand Your Box", ar: "صمّم غلافك" },
    href: "#custom-branding",
    imageLeft: "/images/product-custom-bars.jpg",
    imageRight: "/images/product-foil-squares.jpg",
  },
  {
    id: 2,
    eyebrow: { en: "WHOLESALE · 12–100 KG", ar: "باقات الجملة · ١٢–١٠٠ كيلو" },
    titleStart: { en: "Majlis & café batches", ar: "توريد المجالس والمقاهي" },
    titleItalic: { en: "delivered chilled.", ar: "بتوصيل مبرد." },
    cta: { en: "Explore Wholesale", ar: "باقات الجملة" },
    href: "#wholesale",
    imageLeft: "/images/product-majlis-platter.jpg",
    imageRight: "/images/product-marbled-bonbons.jpg",
  },
];

export function HeroSlider({ lang }: HeroSliderProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const containerRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  // Auto-advance every 6.5s
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  // GSAP transition on slide change
  useGSAP(
    () => {
      if (contentRef.current) {
        gsap.fromTo(
          contentRef.current.querySelectorAll(".hero-animate"),
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.1,
            ease: "power3.out",
          }
        );
      }
      if (bgRef.current) {
        gsap.fromTo(
          bgRef.current,
          { scale: 1.06, opacity: 0.85 },
          { scale: 1, opacity: 1, duration: 1.2, ease: "power2.out" }
        );
      }
    },
    { dependencies: [activeSlide, lang], scope: containerRef }
  );

  const slide = SLIDES[activeSlide];
  const progressPercent = ((activeSlide + 1) / SLIDES.length) * 100;

  return (
    <section
      ref={containerRef}
      className="relative min-h-[82vh] sm:min-h-[88vh] w-full overflow-hidden flex items-center justify-center pt-20 pb-14"
    >
      {/* Split-backdrop editorial photography like the reference */}
      <div
        ref={bgRef}
        className="absolute inset-0 grid grid-cols-1 md:grid-cols-2"
      >
        <div className="relative h-full w-full">
          <Image
            src={slide.imageLeft}
            alt={slide.titleStart[lang]}
            fill
            priority
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
        <div className="relative hidden h-full w-full md:block">
          <Image
            src={slide.imageRight}
            alt={slide.titleItalic[lang]}
            fill
            priority
            className="object-cover"
            sizes="50vw"
          />
        </div>
      </div>

      {/* Rich black editorial scrim for bold typography contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/55 to-black/85" />

      {/* Centered Editorial Copy */}
      <div
        ref={contentRef}
        className="relative z-10 mx-auto max-w-4xl px-6 text-center text-[#F8F4EC]"
      >
        <p className="hero-animate inline-block rounded-full border border-white/15 bg-black/55 px-4 py-1 text-[11px] sm:text-xs font-semibold tracking-[0.22em] uppercase text-[#E8D5A8] backdrop-blur-sm">
          {slide.eyebrow[lang]}
        </p>

        <h1 className="hero-animate mt-5 font-serif text-4xl sm:text-6xl lg:text-[4.75rem] font-black tracking-tight leading-[1.03] drop-shadow-lg">
          {slide.titleStart[lang]}{" "}
          <span className="italic font-semibold text-[#E8C57B]">
            {slide.titleItalic[lang]}
          </span>
        </h1>

        <div className="hero-animate mt-7 flex justify-center">
          <a
            href={slide.href}
            className="group inline-flex items-center gap-3 rounded-full bg-accent ps-5 pe-2 py-2 text-xs sm:text-sm font-semibold text-accent-foreground shadow-lg transition-transform hover:scale-[1.03] active:scale-[0.98]"
          >
            <span>{slide.cta[lang]}</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-foreground text-background transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5">
              <ArrowRight
                className="h-3.5 w-3.5 rtl:rotate-180"
                strokeWidth={2}
              />
            </span>
          </a>
        </div>
      </div>

      {/* Bottom Slider Controls (1/3 + Progress Line + Arrows, matching reference) */}
      <div className="absolute bottom-6 inset-x-0 z-10 flex items-center justify-center px-6">
        <div className="flex items-center gap-4 text-xs text-[#F8F4EC]/90 tabular-nums">
          <span className="font-medium">
            {activeSlide + 1}/{SLIDES.length}
          </span>

          <div className="h-[2px] w-28 sm:w-40 overflow-hidden rounded-full bg-white/25">
            <div
              className="h-full bg-accent transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() =>
                setActiveSlide(
                  (prev) => (prev - 1 + SLIDES.length) % SLIDES.length
                )
              }
              className="rounded-full p-1.5 text-white/80 hover:bg-white/15 hover:text-white transition-colors"
              aria-label="Previous slide"
            >
              <ChevronLeft className="h-4 w-4 rtl:rotate-180" strokeWidth={1.75} />
            </button>
            <button
              type="button"
              onClick={() =>
                setActiveSlide((prev) => (prev + 1) % SLIDES.length)
              }
              className="rounded-full p-1.5 text-white/80 hover:bg-white/15 hover:text-white transition-colors"
              aria-label="Next slide"
            >
              <ChevronRight className="h-4 w-4 rtl:rotate-180" strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
