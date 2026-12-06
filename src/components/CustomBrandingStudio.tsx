"use client";

import { useState } from "react";
import { Sparkles, Check, MessageCircle, ShoppingBag } from "lucide-react";
import { BRAND, Language, formatKwd } from "@/data/dovilla";

interface CustomBrandingStudioProps {
  lang: Language;
  onAddCustomSample: (brandName: string, foilName: string, priceKwd: number) => void;
}

const FOIL_OPTIONS = [
  {
    id: "olive",
    name: { en: "Dovilla Olive", ar: "زيتوني دوفيلا" },
    bg: "bg-[#46543D]",
    text: "text-[#F8F4EC]",
    border: "border-[#B8934A]/60",
    swatch: "#46543D",
  },
  {
    id: "espresso",
    name: { en: "Espresso Cacao", ar: "إسبريسو داكن" },
    bg: "bg-[#361C0E]",
    text: "text-[#F8F4EC]",
    border: "border-[#B8934A]/60",
    swatch: "#361C0E",
  },
  {
    id: "gold",
    name: { en: "Brushed Gold", ar: "ذهبي مطفي" },
    bg: "bg-[#C29B52]",
    text: "text-[#2A160B]",
    border: "border-[#361C0E]/25",
    swatch: "#C29B52",
  },
  {
    id: "ivory",
    name: { en: "Warm Ivory", ar: "عاجي دافئ" },
    bg: "bg-[#EFE6D5]",
    text: "text-[#361C0E]",
    border: "border-[#361C0E]/20",
    swatch: "#EFE6D5",
  },
];

const BATCH_TIERS = [
  { pcs: 50, price: 28.0 },
  { pcs: 150, price: 75.0 },
  { pcs: 500, price: 220.0 },
];

export function CustomBrandingStudio({
  lang,
  onAddCustomSample,
}: CustomBrandingStudioProps) {
  const [brandName, setBrandName] = useState("AL-GHANIM");
  const [occasion, setOccasion] = useState("KUWAIT · VIP");
  const [foilId, setFoilId] = useState("olive");
  const [batchPcs, setBatchPcs] = useState(150);

  const selectedFoil = FOIL_OPTIONS.find((f) => f.id === foilId) ?? FOIL_OPTIONS[0];
  const selectedBatch = BATCH_TIERS.find((b) => b.pcs === batchPcs) ?? BATCH_TIERS[1];

  const whatsappText = encodeURIComponent(
    `Hello Dovilla! I'd like to order ${selectedBatch.pcs} custom-branded Swiss chocolates.\nBrand Text: ${brandName || "Custom Logo"}\nSubtext: ${occasion}\nFoil Finish: ${selectedFoil.name.en}\nEstimated Batch: ${formatKwd(selectedBatch.price)}`
  );

  return (
    <section
      id="custom-branding"
      className="border-y border-border bg-surface py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Controls */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
              <Sparkles className="h-3.5 w-3.5 text-accent" strokeWidth={1.5} />
              <span>
                {lang === "en"
                  ? "Corporate, Salons, Exhibitions & Weddings"
                  : "للشركات، المعارض، الصالونات وحفلات الزفاف"}
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-foreground">
              {lang === "en"
                ? "Put Your Brand on Swiss Chocolate"
                : "ضع شعارك على أفخر الكاكاو السويسري"}
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed max-w-xl">
              {lang === "en"
                ? "Preview your company name, boutique label, or event monogram on Dovilla's foil-wrapped Swiss couverture squares in real time."
                : "عاين اسم شركتك أو شعار مناسبتك مباشرة على أغلفة دوفيلا السويسرية واختر الباقة المناسبة."}
            </p>

            <div className="space-y-4 rounded-2xl border border-border bg-card p-5 sm:p-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1.5">
                    {lang === "en" ? "Brand or Event Name" : "اسم الشركة أو المناسبة"}
                  </label>
                  <input
                    type="text"
                    maxLength={22}
                    value={brandName}
                    onChange={(e) => setBrandName(e.target.value)}
                    placeholder="DOVILLA"
                    className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1.5">
                    {lang === "en" ? "Subtitle / Date" : "النص الفرعي أو التاريخ"}
                  </label>
                  <input
                    type="text"
                    maxLength={24}
                    value={occasion}
                    onChange={(e) => setOccasion(e.target.value)}
                    placeholder="KUWAIT · 2026"
                    className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
              </div>

              {/* Foil Selector */}
              <div>
                <span className="block text-xs font-medium text-muted-foreground mb-2">
                  {lang === "en" ? "Foil & Sleeve Finish" : "لون الغلاف والفويل"}
                </span>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {FOIL_OPTIONS.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setFoilId(option.id)}
                      className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${
                        foilId === option.id
                          ? "border-primary bg-surface text-foreground"
                          : "border-border bg-background text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      <span
                        className="h-3.5 w-3.5 shrink-0 rounded-full border border-black/15"
                        style={{ backgroundColor: option.swatch }}
                      />
                      <span className="truncate">{option.name[lang]}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Batch Size */}
              <div>
                <span className="block text-xs font-medium text-muted-foreground mb-2">
                  {lang === "en" ? "Batch Quantity" : "الكمية المطلوبة"}
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {BATCH_TIERS.map((tier) => (
                    <button
                      key={tier.pcs}
                      type="button"
                      onClick={() => setBatchPcs(tier.pcs)}
                      className={`rounded-lg border px-3 py-2.5 text-center transition-colors ${
                        batchPcs === tier.pcs
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-background text-foreground hover:bg-surface"
                      }`}
                    >
                      <div className="text-xs font-semibold tabular-nums">
                        {tier.pcs} {lang === "en" ? "pcs" : "قطعة"}
                      </div>
                      <div className="text-[11px] opacity-85 tabular-nums mt-0.5">
                        {formatKwd(tier.price)}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-2.5 pt-2 sm:flex-row">
                <button
                  type="button"
                  onClick={() =>
                    onAddCustomSample(
                      brandName || "Custom Brand",
                      `${selectedFoil.name.en} · ${selectedBatch.pcs} pcs`,
                      selectedBatch.price
                    )
                  }
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-primary px-4 py-3 text-sm font-medium text-primary-foreground hover:opacity-95 transition-opacity"
                >
                  <ShoppingBag className="h-4 w-4" strokeWidth={1.5} />
                  <span>
                    {lang === "en"
                      ? `Add Custom Batch · ${formatKwd(selectedBatch.price)}`
                      : `أضف للسلة · ${formatKwd(selectedBatch.price)}`}
                  </span>
                </button>
                <a
                  href={`https://wa.me/${BRAND.whatsappNumber}?text=${whatsappText}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-background px-4 py-3 text-sm font-medium text-foreground hover:bg-surface transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-primary" strokeWidth={1.5} />
                  <span>{lang === "en" ? "Send Artwork" : "أرسل الشعار"}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Live Foil Chocolate Mockup */}
          <div className="lg:col-span-6">
            <div className="relative flex flex-col items-center justify-center rounded-2xl border border-border bg-card p-8 sm:p-12 shadow-sm">
              <div className="mb-6 flex w-full items-center justify-between text-xs text-muted-foreground">
                <span>
                  {lang === "en" ? "Live Foil Preview" : "معاينة حية للتغليف"}
                </span>
                <span className="inline-flex items-center gap-1 text-primary font-medium">
                  <Check className="h-3.5 w-3.5" strokeWidth={2} />
                  {lang === "en" ? "Swiss Couverture" : "كاكاو سويسري فاخر"}
                </span>
              </div>

              {/* Tactile wrapped chocolate square mockup */}
              <div className="relative flex items-center justify-center py-6">
                {/* Underlying chocolate bar shadow */}
                <div
                  className={`relative flex h-56 w-56 sm:h-64 sm:w-64 flex-col items-center justify-between rounded-xl border-2 p-6 shadow-xl transition-colors duration-300 ${selectedFoil.bg} ${selectedFoil.text} ${selectedFoil.border}`}
                >
                  <div className="text-[10px] tracking-[0.22em] opacity-75">
                    DOVILLA ATELIER · KUWAIT
                  </div>

                  <div className="text-center space-y-1.5 my-auto px-2">
                    <div className="mx-auto mb-2 h-px w-10 bg-current opacity-35" />
                    <p className="font-serif text-2xl sm:text-3xl font-semibold tracking-wide break-words">
                      {brandName.trim() || "YOUR BRAND"}
                    </p>
                    <p className="text-[11px] tracking-[0.18em] opacity-80">
                      {occasion.trim() || "SWISS CHOCOLATE"}
                    </p>
                    <div className="mx-auto mt-2 h-px w-10 bg-current opacity-35" />
                  </div>

                  <div className="flex w-full items-center justify-between text-[10px] opacity-70 tabular-nums">
                    <span>SWISS CACAO</span>
                    <span>95595657</span>
                  </div>
                </div>
              </div>

              <p className="mt-6 text-center text-xs text-muted-foreground max-w-sm">
                {lang === "en"
                  ? "48-hour production in Hawalli for custom corporate logos, salon hospitality, and wedding favors."
                  : "تجهيز خلال ٤٨ ساعة في حولي لشعارات الشركات والصالونات وتوزيعات الأفراح."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
