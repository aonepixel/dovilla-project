"use client";

import { useStore } from "@/context/StoreContext";
import { SiteShell } from "@/components/SiteShell";
import { WholesaleSection } from "@/components/WholesaleSection";

function WholesaleContent() {
  const { lang } = useStore();

  return (
    <div className="pt-24">
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-primary">
          {lang === "en" ? "DIRECT FACTORY SUPPLY" : "توريد مباشر من المصنع"}
        </p>
        <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-foreground max-w-2xl">
          {lang === "en"
            ? "Wholesale Swiss Chocolate Packages (12–100 kg)"
            : "باقات الجملة للشوكولاتة السويسرية (١٢–١٠٠ كيلو)"}
        </h1>
      </section>

      <WholesaleSection lang={lang} />
    </div>
  );
}

export default function WholesalePage() {
  return (
    <SiteShell>
      <WholesaleContent />
    </SiteShell>
  );
}
