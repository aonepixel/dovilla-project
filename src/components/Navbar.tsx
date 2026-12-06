"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  ShoppingBag,
  Menu,
  X,
  Globe,
  Palette,
  Check,
  ChevronDown,
} from "lucide-react";
import { Language } from "@/data/dovilla";
import { ChocolateThemeToggle } from "@/components/ChocolateThemeToggle";
import { BrandTheme } from "@/context/StoreContext";

interface NavbarProps {
  lang: Language;
  onToggleLang: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
  brandTheme: BrandTheme;
  onChangeBrandTheme: (theme: BrandTheme) => void;
  cartCount: number;
  onOpenCart: () => void;
}

export function Navbar({
  lang,
  onToggleLang,
  isDark,
  onToggleTheme,
  brandTheme,
  onChangeBrandTheme,
  cartCount,
  onOpenCart,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { href: "/", label: lang === "en" ? "Home" : "الرئيسية" },
    {
      href: "/collections",
      label: lang === "en" ? "Collections" : "التشكيلات",
    },
    {
      href: "/corporate",
      label: lang === "en" ? "Corporate" : "الشركات",
    },
    {
      href: "/wholesale",
      label: lang === "en" ? "Wholesale" : "الجملة",
    },
    {
      href: "/craft",
      label: lang === "en" ? "Our Craft" : "حرفيتنا",
    },
  ];

  const isLaderach = brandTheme === "laderach";

  return (
    <header
      className={
        isLaderach
          ? "fixed inset-x-0 top-0 z-40 border-b border-border bg-background/95 backdrop-blur-md transition-colors duration-300"
          : "fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4 pointer-events-none"
      }
    >
      {isLaderach && (
        <div className="bg-primary px-4 py-1 text-center text-[11px] font-medium tracking-wider text-primary-foreground">
          {lang === "en"
            ? "SWISS COUVERTURE · SAME-DAY CHILLED DELIVERY ACROSS KUWAIT"
            : "شوكولاتة سويسرية · توصيل مبرد في نفس اليوم لجميع مناطق الكويت"}
        </div>
      )}
      <div
        className={
          isLaderach
            ? "mx-auto flex max-w-7xl items-center justify-between px-4 py-3 text-foreground sm:px-6 lg:px-8"
            : "pointer-events-auto mx-auto flex max-w-7xl items-center justify-between rounded-xl bg-nav-pill px-4 py-2.5 text-nav-pill-foreground shadow-lg backdrop-blur-md border border-white/10 transition-colors duration-300"
        }
      >
        {/* Left: Related page links with animated underline hover */}
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative py-1 text-xs font-medium tracking-wide transition-colors duration-200 after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:bg-primary after:origin-center after:transition-transform after:duration-300 ${
                  isActive
                    ? isLaderach
                      ? "text-primary after:scale-x-100"
                      : "text-nav-pill-foreground after:scale-x-100"
                    : isLaderach
                    ? "text-muted-foreground hover:text-foreground after:scale-x-0 hover:after:scale-x-100"
                    : "text-nav-pill-foreground/80 hover:text-nav-pill-foreground after:scale-x-0 hover:after:scale-x-100"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-white/15 bg-white/10 p-2 text-nav-pill-foreground lg:hidden hover:bg-white/20 transition-colors"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? (
            <X className="h-4 w-4" strokeWidth={1.5} />
          ) : (
            <Menu className="h-4 w-4" strokeWidth={1.5} />
          )}
        </button>

        {/* Center Brand */}
        <Link
          href="/"
          className="flex items-center gap-2.5 lg:absolute lg:start-1/2 lg:-translate-x-1/2 group"
        >
          <div className="relative h-7 w-7 overflow-hidden rounded-full border border-white/25 transition-transform duration-300 group-hover:scale-105">
            <Image
              src="/images/dovilla-logo.jpg"
              alt="Dovilla Sweet Crest"
              fill
              className="object-cover"
              sizes="28px"
            />
          </div>
          <span
            className={`font-serif text-xl sm:text-2xl font-semibold tracking-wider ${
              isLaderach ? "text-foreground" : "text-nav-pill-foreground"
            }`}
          >
            {lang === "en" ? "dovilla" : "دوفيلا"}
          </span>
        </Link>

        {/* Right Controls: Theme Option Button (Atelier vs Läderach), Lang, Dark/Light, Cart */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Theme Option Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setThemeMenuOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                isLaderach
                  ? "border-border bg-surface text-foreground hover:bg-secondary"
                  : "border-white/15 bg-white/10 text-nav-pill-foreground hover:bg-white/20"
              }`}
              aria-label="Select storefront theme"
              aria-expanded={themeMenuOpen}
            >
              <Palette className="h-3.5 w-3.5 opacity-85" strokeWidth={1.5} />
              <span className="hidden sm:inline">
                {brandTheme === "laderach"
                  ? lang === "en"
                    ? "Theme 2"
                    : "ثيم ٢"
                  : lang === "en"
                  ? "Theme 1"
                  : "ثيم ١"}
              </span>
              <ChevronDown className="h-3 w-3 opacity-75" strokeWidth={1.5} />
            </button>

            {themeMenuOpen && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setThemeMenuOpen(false)}
                />
                <div className="absolute end-0 z-20 mt-2 w-52 overflow-hidden rounded-xl border border-border bg-card p-1.5 text-foreground shadow-xl">
                  <p className="px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                    {lang === "en" ? "Storefront Theme" : "مظهر المتجر"}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onChangeBrandTheme("atelier");
                      setThemeMenuOpen(false);
                    }}
                    className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-xs font-medium hover:bg-surface transition-colors"
                  >
                    <span className="flex items-center gap-2">
                      <span className="h-3 w-3 rounded-full bg-[#46543D] border border-black/15" />
                      <span>
                        {lang === "en" ? "Theme 1" : "ثيم ١"}
                      </span>
                    </span>
                    {brandTheme === "atelier" && (
                      <Check className="h-3.5 w-3.5 text-primary" strokeWidth={2} />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onChangeBrandTheme("laderach");
                      setThemeMenuOpen(false);
                    }}
                    className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-xs font-medium hover:bg-surface transition-colors"
                  >
                    <span className="flex items-center gap-2">
                      <span className="h-3 w-3 rounded-full bg-[#00632B] border border-black/15" />
                      <span>
                        {lang === "en" ? "Theme 2" : "ثيم ٢"}
                      </span>
                    </span>
                    {brandTheme === "laderach" && (
                      <Check className="h-3.5 w-3.5 text-primary" strokeWidth={2} />
                    )}
                  </button>
                </div>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={onToggleLang}
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-xs font-medium transition-colors ${
              isLaderach
                ? "border-border bg-surface text-foreground hover:bg-secondary"
                : "border-white/15 bg-white/10 text-nav-pill-foreground hover:bg-white/20"
            }`}
            aria-label="Switch language"
          >
            <Globe className="h-3.5 w-3.5 opacity-85" strokeWidth={1.5} />
            <span>{lang === "en" ? "العربية" : "EN"}</span>
          </button>

          <ChocolateThemeToggle
            isDark={isDark}
            onToggle={onToggleTheme}
            lang={lang}
            lightSurface={isLaderach}
          />

          <button
            type="button"
            onClick={onOpenCart}
            className="relative inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1.5 text-xs font-semibold text-accent-foreground transition-transform hover:scale-[1.03] active:scale-[0.98]"
            aria-label="Open shopping cart"
          >
            <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span className="tabular-nums">{cartCount}</span>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="pointer-events-auto mx-auto mt-2 max-w-7xl rounded-xl border border-white/15 bg-nav-pill p-4 text-nav-pill-foreground shadow-xl backdrop-blur-md lg:hidden">
          <nav className="flex flex-col gap-1.5">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  pathname === link.href ? "bg-white/15" : "hover:bg-white/10"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
