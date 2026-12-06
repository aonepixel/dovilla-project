"use client";

import { useState } from "react";
import Image from "next/image";
import { X, ShoppingBag, Check } from "lucide-react";
import { Language, Product, formatKwd } from "@/data/dovilla";

interface ProductModalProps {
  product: Product | null;
  lang: Language;
  onClose: () => void;
  onAddToCart: (product: Product, variant: string) => void;
}

export function ProductModal({
  product,
  lang,
  onClose,
  onAddToCart,
}: ProductModalProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);

  if (!product) return null;

  const activeVariant =
    product.variants[selectedIdx]?.[lang] ?? product.variants[0][lang];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-foreground/40 backdrop-blur-xs"
        onClick={onClose}
      />
      <div className="relative z-10 w-full max-w-3xl overflow-hidden rounded-2xl border border-border bg-card shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          className="absolute end-4 top-4 z-20 rounded-full border border-border bg-background/90 p-2 text-foreground hover:bg-surface"
          aria-label="Close product details"
        >
          <X className="h-4 w-4" strokeWidth={1.5} />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="relative aspect-square md:aspect-auto md:min-h-[380px] bg-surface image-frame">
            <Image
              src={product.image}
              alt={product.name[lang]}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 384px"
            />
          </div>

          <div className="flex flex-col justify-between p-6 sm:p-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs text-muted-foreground tabular-nums">
                <span>{product.weight}</span>
                <span>·</span>
                <span>{product.pieces}</span>
              </div>

              <div>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-foreground">
                  {product.name[lang]}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {product.subtitle[lang]}
                </p>
              </div>

              <p className="text-xl font-semibold text-foreground tabular-nums">
                {formatKwd(product.priceKwd)}
              </p>

              <p className="text-sm leading-relaxed text-muted-foreground">
                {product.description[lang]}
              </p>

              <div>
                <span className="block text-xs font-medium text-foreground mb-2">
                  {lang === "en" ? "Select Assortment" : "اختر النكهة / التغليف"}
                </span>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((variant, idx) => (
                    <button
                      key={variant.en}
                      type="button"
                      onClick={() => setSelectedIdx(idx)}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                        selectedIdx === idx
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-background text-foreground hover:bg-surface"
                      }`}
                    >
                      {selectedIdx === idx && (
                        <Check className="h-3 w-3" strokeWidth={2} />
                      )}
                      <span>{variant[lang]}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                onAddToCart(product, activeVariant);
                onClose();
              }}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-medium text-primary-foreground hover:opacity-95 transition-opacity"
            >
              <ShoppingBag className="h-4 w-4" strokeWidth={1.5} />
              <span>
                {lang === "en"
                  ? `Add to Bag · ${formatKwd(product.priceKwd)}`
                  : `أضف إلى السلة · ${formatKwd(product.priceKwd)}`}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
