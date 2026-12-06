"use client";

import { useState } from "react";
import Image from "next/image";
import {
  X,
  Plus,
  Minus,
  Trash2,
  CheckCircle2,
  Truck,
  CreditCard,
  MessageCircle,
} from "lucide-react";
import { BRAND, KUWAIT_AREAS, Language, formatKwd } from "@/data/dovilla";

export interface CartItem {
  id: string;
  name: { en: string; ar: string };
  variant: string;
  priceKwd: number;
  image: string;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (id: string, variant: string, delta: number) => void;
  onRemove: (id: string, variant: string) => void;
  onClear: () => void;
  lang: Language;
}

export function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemove,
  onClear,
  lang,
}: CartDrawerProps) {
  const [areaId, setAreaId] = useState(KUWAIT_AREAS[0].id);
  const [paymentMethod, setPaymentMethod] = useState<"knet" | "apple" | "cod">("knet");
  const [giftNote, setGiftNote] = useState("");
  const [orderPlaced, setOrderPlaced] = useState(false);

  if (!isOpen) return null;

  const subtotal = items.reduce((acc, item) => acc + item.priceKwd * item.quantity, 0);
  const freeDeliveryThreshold = 25;
  const deliveryFee = items.length === 0 ? 0 : subtotal >= freeDeliveryThreshold ? 0 : 2.0;
  const total = subtotal + deliveryFee;
  const selectedArea = KUWAIT_AREAS.find((a) => a.id === areaId) ?? KUWAIT_AREAS[0];

  const handleCheckout = () => {
    setOrderPlaced(true);
    setTimeout(() => {
      onClear();
    }, 300);
  };

  const whatsappSummary = encodeURIComponent(
    `Hello Dovilla Sweet! I would like to place an order:\n` +
      items
        .map((i) => `• ${i.quantity}x ${i.name.en} (${i.variant}) — ${formatKwd(i.priceKwd * i.quantity)}`)
        .join("\n") +
      `\nDelivery Area: ${selectedArea.name.en}\nPayment: ${paymentMethod.toUpperCase()}\n` +
      (giftNote ? `Gift Note: ${giftNote}\n` : "") +
      `Total: ${formatKwd(total)}`
  );

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-foreground/35 backdrop-blur-xs"
        onClick={() => {
          setOrderPlaced(false);
          onClose();
        }}
      />

      {/* Drawer panel */}
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-background border-s border-border shadow-2xl">
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-foreground">
              {lang === "en" ? "Your Dovilla Bag" : "سلة دوفيلا"}
            </h2>
            <p className="text-xs text-muted-foreground">
              {lang === "en"
                ? "Complimentary chilled delivery over KD 25.000"
                : "توصيل مبرد مجاني للطلبات فوق ٢٥.٠٠٠ د.ك"}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setOrderPlaced(false);
              onClose();
            }}
            className="rounded-lg border border-border bg-card p-2 text-foreground hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label="Close bag"
          >
            <X className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>

        {orderPlaced ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
              <CheckCircle2 className="h-8 w-8" strokeWidth={1.5} />
            </div>
            <h3 className="font-serif text-2xl font-semibold text-foreground">
              {lang === "en" ? "Order Confirmed" : "تم تأكيد طلبك"}
            </h3>
            <p className="mt-2 text-sm text-muted-foreground max-w-xs">
              {lang === "en"
                ? `Our Hawalli atelier is preparing your chilled order for ${selectedArea.name.en} (${selectedArea.eta}).`
                : `يقوم فريقنا في حولي بتجهيز طلبك المبرد للتوصيل إلى ${selectedArea.name.ar}.`}
            </p>
            <button
              type="button"
              onClick={() => {
                setOrderPlaced(false);
                onClose();
              }}
              className="mt-6 rounded-lg bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-95"
            >
              {lang === "en" ? "Continue Browsing" : "متابعة التسوق"}
            </button>
          </div>
        ) : items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <p className="font-serif text-xl text-foreground">
              {lang === "en" ? "Your bag is currently empty" : "سلتك فارغة حالياً"}
            </p>
            <p className="mt-1.5 text-sm text-muted-foreground max-w-xs">
              {lang === "en"
                ? "Explore our Swiss chocolate gift boxes, pralines, or custom corporate sleeves."
                : "تصفح تشكيلة صناديق الهدايا السويسرية والبرالين الفاخر."}
            </p>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
              {items.map((item) => (
                <div
                  key={`${item.id}-${item.variant}`}
                  className="flex gap-3.5 rounded-xl border border-border bg-card p-3"
                >
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg image-frame bg-surface">
                    <Image
                      src={item.image}
                      alt={item.name[lang]}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h4 className="truncate text-sm font-medium text-foreground">
                          {item.name[lang]}
                        </h4>
                        <p className="text-xs text-muted-foreground truncate">
                          {item.variant}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemove(item.id, item.variant)}
                        className="text-muted-foreground hover:text-foreground p-1"
                        aria-label="Remove item"
                      >
                        <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                      </button>
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-lg border border-border bg-background">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, item.variant, -1)}
                          className="p-1.5 text-foreground hover:bg-surface rounded-s-lg"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3 w-3" strokeWidth={1.5} />
                        </button>
                        <span className="px-2.5 text-xs font-medium tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, item.variant, 1)}
                          className="p-1.5 text-foreground hover:bg-surface rounded-e-lg"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3 w-3" strokeWidth={1.5} />
                        </button>
                      </div>
                      <span className="text-sm font-semibold text-foreground tabular-nums">
                        {formatKwd(item.priceKwd * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              {/* Kuwait Delivery Area */}
              <div className="rounded-xl border border-border bg-card p-3.5 space-y-3">
                <div className="flex items-center gap-2 text-xs font-medium text-foreground">
                  <Truck className="h-4 w-4 text-primary" strokeWidth={1.5} />
                  <span>
                    {lang === "en" ? "Kuwait Delivery Area" : "منطقة التوصيل في الكويت"}
                  </span>
                </div>
                <select
                  value={areaId}
                  onChange={(e) => setAreaId(e.target.value)}
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  {KUWAIT_AREAS.map((area) => (
                    <option key={area.id} value={area.id}>
                      {area.name[lang]} ({area.eta})
                    </option>
                  ))}
                </select>

                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">
                    {lang === "en" ? "Gift Card Message (Optional)" : "رسالة الإهداء (اختياري)"}
                  </label>
                  <input
                    type="text"
                    value={giftNote}
                    onChange={(e) => setGiftNote(e.target.value)}
                    placeholder={
                      lang === "en" ? "e.g. Eid Mubarak from..." : "مثال: كل عام وأنتم بخير..."
                    }
                    className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>

                {/* Payment Method */}
                <div>
                  <div className="flex items-center gap-2 text-xs font-medium text-foreground mb-2">
                    <CreditCard className="h-4 w-4 text-primary" strokeWidth={1.5} />
                    <span>{lang === "en" ? "Payment Method" : "طريقة الدفع"}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: "knet" as const, label: "KNET" },
                      { id: "apple" as const, label: "Apple Pay" },
                      { id: "cod" as const, label: lang === "en" ? "Cash" : "نقداً" },
                    ].map((method) => (
                      <button
                        key={method.id}
                        type="button"
                        onClick={() => setPaymentMethod(method.id)}
                        className={`rounded-lg border px-2.5 py-2 text-xs font-medium transition-colors ${
                          paymentMethod === method.id
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border bg-background text-foreground hover:bg-surface"
                        }`}
                      >
                        {method.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Footer totals */}
            <div className="border-t border-border bg-card p-5 space-y-3">
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between text-muted-foreground">
                  <span>{lang === "en" ? "Subtotal" : "المجموع الفرعي"}</span>
                  <span className="tabular-nums">{formatKwd(subtotal)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>
                    {lang === "en"
                      ? `Chilled Delivery (${selectedArea.eta})`
                      : `التوصيل المبرد (${selectedArea.eta})`}
                  </span>
                  <span className="tabular-nums">
                    {deliveryFee === 0 ? (lang === "en" ? "Free" : "مجاني") : formatKwd(deliveryFee)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-border pt-2 text-base font-semibold text-foreground">
                  <span>{lang === "en" ? "Total" : "الإجمالي"}</span>
                  <span className="tabular-nums">{formatKwd(total)}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-2">
                <button
                  type="button"
                  onClick={handleCheckout}
                  className="w-full rounded-lg bg-primary py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {lang === "en"
                    ? `Complete Order · ${formatKwd(total)}`
                    : `إتمام الطلب · ${formatKwd(total)}`}
                </button>
                <a
                  href={`https://wa.me/${BRAND.whatsappNumber}?text=${whatsappSummary}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-border bg-background py-2.5 text-xs font-medium text-foreground hover:bg-surface transition-colors"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-primary" strokeWidth={1.5} />
                  <span>
                    {lang === "en" ? "Send Order via WhatsApp" : "إرسال الطلب عبر واتساب"}
                  </span>
                </a>
              </div>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
