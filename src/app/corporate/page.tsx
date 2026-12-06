"use client";

import { useStore } from "@/context/StoreContext";
import { SiteShell } from "@/components/SiteShell";
import { CustomBrandingStudio } from "@/components/CustomBrandingStudio";

function CorporateContent() {
  const { lang, addCustomSample } = useStore();

  return (
    <div className="pt-24">
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-primary">
          {lang === "en" ? "BESPOKE CORPORATE & EVENTS" : "هدايا الشركات والمناسبات"}
        </p>
        <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-foreground max-w-2xl">
          {lang === "en"
            ? "Custom-Wrapped Swiss Chocolate for Your Brand"
            : "شوكولاتة سويسرية مغلفة بشعار شركتك"}
        </h1>
        <p className="mt-4 text-base text-muted-foreground max-w-2xl leading-relaxed">
          {lang === "en"
            ? "Trusted by Kuwaiti boutiques, salons, clinics, and corporate receptions. Design your wrapper below and order a batch with 48-hour production in Hawalli."
            : "خيار النخبة للبوتيكات والصالونات والشركات في الكويت. صمّم غلافك أدناه مع تجهيز خلال ٤٨ ساعة في حولي."}
        </p>
      </section>

      <CustomBrandingStudio lang={lang} onAddCustomSample={addCustomSample} />
    </div>
  );
}

export default function CorporatePage() {
  return (
    <SiteShell>
      <CorporateContent />
    </SiteShell>
  );
}
