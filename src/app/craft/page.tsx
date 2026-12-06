"use client";

import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, ThermometerSnowflake, Award, MapPin } from "lucide-react";
import { BRAND } from "@/data/dovilla";
import { useStore } from "@/context/StoreContext";
import { SiteShell } from "@/components/SiteShell";

function CraftContent() {
  const { lang } = useStore();

  return (
    <div className="pt-28 pb-20">
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-primary">
              {lang === "en" ? "OUR SWISS CRAFT" : "حرفيتنا السويسرية"}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-foreground leading-[1.08]">
              {lang === "en"
                ? "Pure Cocoa Butter. Zero Compromise."
                : "زبدة كاكاو نقية. بدون أي تنازل."}
            </h1>
            <p className="text-base text-muted-foreground leading-relaxed">
              {lang === "en"
                ? "From our licensed production atelier on Tunis Street in Hawalli, Dovilla crafts Swiss-couverture pralines, wafer cubes, and foil-wrapped squares for discerning Kuwaiti hosts and businesses."
                : "من أتيليه دوفيلا المرخص في شارع تونس بحولي، نصنع أفخر أنواع البرالين والويفر ومربعات الكاكاو السويسري لضيافة الكويت."}
            </p>

            <div className="grid grid-cols-1 gap-6 border-t border-border pt-6 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Award className="h-5 w-5 text-primary" strokeWidth={1.5} />
                <h2 className="font-serif text-lg font-semibold text-foreground">
                  {lang === "en" ? "Swiss Couverture" : "شوكولاتة سويسرية أصلية"}
                </h2>
                <p className="text-sm text-muted-foreground">
                  {lang === "en"
                    ? "Tempered in small batches for an unmistakable satin snap and melt."
                    : "تُحضّر بكميات مدروسة لضمان قوام ناعم ولمعة مثالية."}
                </p>
              </div>
              <div className="space-y-1.5">
                <ShieldCheck className="h-5 w-5 text-primary" strokeWidth={1.5} />
                <h2 className="font-serif text-lg font-semibold text-foreground">
                  {lang === "en" ? `License ${BRAND.license}` : `ترخيص ${BRAND.license}`}
                </h2>
                <p className="text-sm text-muted-foreground">
                  {lang === "en"
                    ? "Fully licensed Kuwaiti confectionery company with strict hygiene control."
                    : "شركة كويتية مرخصة رسمياً بأعلى معايير النظافة والجودة."}
                </p>
              </div>
              <div className="space-y-1.5">
                <ThermometerSnowflake className="h-5 w-5 text-primary" strokeWidth={1.5} />
                <h2 className="font-serif text-lg font-semibold text-foreground">
                  {lang === "en" ? "18°C Chilled Fleet" : "توصيل مبرد ١٨ درجة"}
                </h2>
                <p className="text-sm text-muted-foreground">
                  {lang === "en"
                    ? "Climate-protected delivery to every governorate in Kuwait."
                    : "توصيل محمي من الحرارة لجميع محافظات الكويت."}
                </p>
              </div>
              <div className="space-y-1.5">
                <MapPin className="h-5 w-5 text-primary" strokeWidth={1.5} />
                <h2 className="font-serif text-lg font-semibold text-foreground">
                  {lang === "en" ? "Hawalli Atelier" : "أتيليه حولي"}
                </h2>
                <p className="text-sm text-muted-foreground">
                  {lang === "en" ? BRAND.addressEn : BRAND.addressAr}
                </p>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/collections"
                className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-95 transition-opacity"
              >
                {lang === "en" ? "Explore Collections" : "تصفح التشكيلة"}
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 relative aspect-[4/4.2] overflow-hidden rounded-2xl image-frame">
            <Image
              src="/images/product-marbled-bonbons.jpg"
              alt="Hand-painted artisanal bonbons by Dovilla"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

export default function CraftPage() {
  return (
    <SiteShell>
      <CraftContent />
    </SiteShell>
  );
}
