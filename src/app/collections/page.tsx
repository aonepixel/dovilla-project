"use client";

import { useState } from "react";
import Image from "next/image";
import { ShoppingBag, Eye } from "lucide-react";
import { PRODUCTS, ProductCategory, formatKwd } from "@/data/dovilla";
import { useStore } from "@/context/StoreContext";
import { SiteShell } from "@/components/SiteShell";

const CATEGORIES: { id: ProductCategory; en: string; ar: string }[] = [
  { id: "all", en: "All Creations", ar: "جميع التشكيلات" },
  { id: "gift-boxes", en: "Gift Boxes", ar: "صناديق الهدايا" },
  { id: "swiss-squares", en: "Swiss Squares & Bars", ar: "مربعات وألواح" },
  { id: "pralines", en: "Artisanal Pralines", ar: "برالين وبونبون" },
  { id: "hospitality", en: "Majlis Hospitality", ar: "صواني الضيافة" },
];

function CollectionsContent() {
  const { lang, addToCart, setActiveProduct } = useStore();
  const [category, setCategory] = useState<ProductCategory>("all");

  const filtered =
    category === "all"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === category);

  return (
    <section className="mx-auto max-w-7xl px-4 pt-28 pb-20 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between border-b border-border pb-8">
        <div className="space-y-2">
          <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-primary">
            {lang === "en" ? "DOVILLA CATALOG" : "كتالوج دوفيلا"}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-foreground">
            {lang === "en" ? "Swiss Chocolate Collections" : "تشكيلة الشوكولاتة السويسرية"}
          </h1>
          <p className="text-sm text-muted-foreground max-w-xl">
            {lang === "en"
              ? "Handcrafted in Hawalli with pure Swiss couverture. Same-day chilled delivery across Kuwait."
              : "محضرة يدوياً في حولي بأفخر أنواع الكاكاو السويسري مع توصيل مبرد في نفس اليوم."}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategory(cat.id)}
              className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-colors ${
                category === cat.id
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              {cat[lang]}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((product) => (
          <article
            key={product.id}
            className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-surface image-frame">
              <Image
                src={product.image}
                alt={product.name[lang]}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              {product.badge && (
                <span className="absolute start-3 top-3 rounded-full bg-primary px-2.5 py-0.5 text-[10px] font-semibold text-primary-foreground">
                  {product.badge[lang]}
                </span>
              )}
              <button
                type="button"
                onClick={() => setActiveProduct(product)}
                className="absolute end-3 top-3 rounded-full bg-background/90 backdrop-blur-xs border border-border p-2 text-foreground opacity-90 hover:opacity-100"
                aria-label={`Quick view ${product.name[lang]}`}
              >
                <Eye className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <p className="text-xs text-muted-foreground tabular-nums">
                  {product.weight} · {product.pieces}
                </p>
                <h2 className="mt-1.5 font-serif text-xl font-semibold text-foreground">
                  {product.name[lang]}
                </h2>
                <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
                  {product.subtitle[lang]}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between gap-3 border-t border-border/70 pt-4">
                <span className="text-base font-semibold text-foreground tabular-nums">
                  {formatKwd(product.priceKwd)}
                </span>
                <button
                  type="button"
                  onClick={() => addToCart(product)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-medium text-primary-foreground hover:opacity-90 transition-opacity"
                >
                  <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>{lang === "en" ? "Add to Cart" : "أضف للسلة"}</span>
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function CollectionsPage() {
  return (
    <SiteShell>
      <CollectionsContent />
    </SiteShell>
  );
}
