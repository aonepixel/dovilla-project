"use client";

import { useState } from "react";
import { PackageCheck, MessageCircle, Building2 } from "lucide-react";
import { BRAND, WHOLESALE_TIERS, Language, formatKwd } from "@/data/dovilla";

interface WholesaleSectionProps {
  lang: Language;
}

const BUSINESS_TYPES = [
  { id: "cafe", en: "Café & Patisserie", ar: "مقهى أو مشروع حلويات" },
  { id: "hotel", en: "Hotel & Hospitality", ar: "فندق أو شركة ضيافة" },
  { id: "salon", en: "Boutique & Salon", ar: "بوتيك أو صالون" },
  { id: "catering", en: "Event Catering", ar: "شركة كيترنق ومناسبات" },
];

export function WholesaleSection({ lang }: WholesaleSectionProps) {
  const [selectedKg, setSelectedKg] = useState(25);
  const [businessType, setBusinessType] = useState("cafe");

  const tier =
    WHOLESALE_TIERS.find((t) => t.kg === selectedKg) ?? WHOLESALE_TIERS[1];
  const business =
    BUSINESS_TYPES.find((b) => b.id === businessType) ?? BUSINESS_TYPES[0];
  const totalEstimate = tier.kg * tier.pricePerKg;

  const whatsappUrl = `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
    `Hello Dovilla Wholesale Team! We are interested in a ${tier.kg} kg Swiss Chocolate Wholesale Package (${business.en}). Estimated value: ${formatKwd(totalEstimate)}.`
  )}`;

  return (
    <section id="wholesale" className="py-16 sm:py-24 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-border bg-card p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-muted-foreground">
                <Building2 className="h-3.5 w-3.5 text-primary" strokeWidth={1.5} />
                <span>
                  {lang === "en"
                    ? "B2B Wholesale · 12 kg to 100 kg"
                    : "بكجات الجملة · من ١٢ كيلو إلى ١٠٠ كيلو"}
                </span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-foreground">
                {lang === "en"
                  ? "VIP Wholesale for Kuwait Cafés & Catering"
                  : "أسعار الجملة للمحلات والمقاهي وشركات الضيافة"}
              </h2>

              <p className="text-base text-muted-foreground leading-relaxed">
                {lang === "en"
                  ? "Ready-to-serve Swiss chocolate with your choice of fillings and custom private-label wrapping—manufactured in Kuwait with zero middleman markup."
                  : "أفخر أنواع الكاكاو السويسري بأسعار الجملة مع حرية اختيار الحشوات والتغليف الخاص بمشروعك."}
              </p>

              <ul className="space-y-2.5 text-sm text-foreground pt-1">
                {[
                  lang === "en"
                    ? "Flexible 12 kg – 100 kg production batches"
                    : "كميات مرنة تبدأ من ١٢ كيلو لغاية ١٠٠ كيلو",
                  lang === "en"
                    ? "Custom fillings: hazelnut praline, crispy wafer, pistachio, ganache"
                    : "حشوات فاخرة: برالين البندق، ويفر مقرمش، فستق، وغناش",
                  lang === "en"
                    ? "Direct Hawalli factory pricing with refrigerated delivery"
                    : "أسعار المصنع مباشرة في حولي مع توصيل مبرد",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <PackageCheck
                      className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                      strokeWidth={1.5}
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Interactive Quote Card */}
            <div className="lg:col-span-6 rounded-2xl border border-border bg-surface p-5 sm:p-7 space-y-5">
              <div>
                <span className="block text-xs font-medium text-muted-foreground mb-2">
                  {lang === "en" ? "1. Select Business Type" : "١. اختر نوع النشاط"}
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {BUSINESS_TYPES.map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => setBusinessType(b.id)}
                      className={`rounded-lg border px-3 py-2 text-xs font-medium text-start transition-colors ${
                        businessType === b.id
                          ? "border-primary bg-card text-foreground"
                          : "border-border bg-background/70 text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {b[lang]}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="block text-xs font-medium text-muted-foreground mb-2">
                  {lang === "en" ? "2. Select Wholesale Weight" : "٢. اختر وزن الباقة"}
                </span>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {WHOLESALE_TIERS.map((t) => (
                    <button
                      key={t.kg}
                      type="button"
                      onClick={() => setSelectedKg(t.kg)}
                      className={`rounded-lg border px-3 py-2.5 text-center transition-colors ${
                        selectedKg === t.kg
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-card text-foreground hover:bg-background"
                      }`}
                    >
                      <div className="text-sm font-semibold tabular-nums">
                        {t.kg} kg
                      </div>
                      <div className="text-[11px] opacity-80 mt-0.5">
                        {t.label[lang]}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-border bg-card p-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-muted-foreground">
                    {lang === "en"
                      ? `Estimated VIP Rate (${formatKwd(tier.pricePerKg)} / kg)`
                      : `السعر التقديري (${formatKwd(tier.pricePerKg)} / كيلو)`}
                  </p>
                  <p className="font-serif text-3xl font-semibold text-foreground tabular-nums mt-0.5">
                    {formatKwd(totalEstimate)}
                  </p>
                </div>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-3 text-xs sm:text-sm font-medium text-primary-foreground hover:opacity-95 transition-opacity shrink-0"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
                  <span>
                    {lang === "en" ? "Book Wholesale" : "احجز الباقة"}
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
