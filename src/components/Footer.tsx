"use client";

import Link from "next/link";
import Image from "next/image";
import { ExternalLink, Phone, MapPin, ShieldCheck, Truck } from "lucide-react";
import { BRAND, Language } from "@/data/dovilla";

interface FooterProps {
  lang: Language;
}

export function Footer({ lang }: FooterProps) {
  return (
    <footer className="border-t border-border bg-background transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-4 space-y-4">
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
                ? "Fine Swiss chocolate couverture, bespoke corporate gifting, and wholesale confectionery crafted in Hawalli, Kuwait."
                : "شوكولاتة سويسرية فاخرة، هدايا شركات مخصصة، وتوريد جملة من قلب حولي في الكويت."}
            </p>
          </div>

          <div className="md:col-span-2 space-y-2.5 text-sm">
            <h4 className="font-medium text-foreground">
              {lang === "en" ? "Explore" : "تصفح"}
            </h4>
            <ul className="space-y-2 text-muted-foreground">
              <li>
                <Link href="/collections" className="hover:text-foreground transition-colors">
                  {lang === "en" ? "Collections" : "التشكيلات"}
                </Link>
              </li>
              <li>
                <Link href="/corporate" className="hover:text-foreground transition-colors">
                  {lang === "en" ? "Corporate Branding" : "تخصيص الشركات"}
                </Link>
              </li>
              <li>
                <Link href="/wholesale" className="hover:text-foreground transition-colors">
                  {lang === "en" ? "Wholesale 12–100 kg" : "الجملة ١٢–١٠٠ كيلو"}
                </Link>
              </li>
              <li>
                <Link href="/craft" className="hover:text-foreground transition-colors">
                  {lang === "en" ? "Our Swiss Craft" : "حرفيتنا السويسرية"}
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-sm text-muted-foreground">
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
                className="hover:text-foreground transition-colors"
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
                className="hover:text-foreground transition-colors"
              >
                @dovilla.sweet
              </a>
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-sm text-muted-foreground">
            <h4 className="font-medium text-foreground">
              {lang === "en" ? "Quality Assurance" : "ضمان الجودة"}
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
                  ? "18°C Temperature-Controlled Fleet"
                  : "أسطول توصيل مبرد ١٨ درجة"}
              </span>
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
          <span>© 2026 {BRAND.legalEn}</span>
          <span>
            Concept Design by{" "}
            <a
              href="https://anidam.com"
              target="_blank"
              rel="noreferrer"
              className="font-medium text-foreground underline underline-offset-4 hover:text-primary transition-colors"
            >
              anidam.com
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
