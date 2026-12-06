"use client";

import { useState } from "react";
import Image from "next/image";
import { ShoppingBag, Menu, X, Globe } from "lucide-react";
import { Language } from "@/data/dovilla";
import { ChocolateThemeToggle } from "@/components/ChocolateThemeToggle";

interface NavbarProps {
  lang: Language;
  onToggleLang: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
  cartCount: number;
  onOpenCart: () => void;
}

export function Navbar({
  lang,
  onToggleLang,
  isDark,
  onToggleTheme,
  cartCount,
  onOpenCart,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: "#collections", label: lang === "en" ? "Shop" : "المتجر" },
    {
      href: "#custom-branding",
      label: lang === "en" ? "Collections" : "التخصيص",
    },
    { href: "#wholesale", label: lang === "en" ? "Wholesale" : "الجملة" },
    { href: "#why-website", label: lang === "en" ? "About" : "عن دوفيلا" },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4 pointer-events-none">
      <div className="pointer-events-auto mx-auto flex max-w-7xl items-center justify-between rounded-xl bg-nav-pill px-4 py-2.5 text-nav-pill-foreground shadow-lg backdrop-blur-md border border-white/10 transition-colors duration-500">
        {/* Left: Nav links (desktop) */}
        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-medium tracking-wide text-nav-pill-foreground/85 transition-colors hover:text-nav-pill-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm px-1 py-0.5"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-white/15 bg-white/10 p-2 text-nav-pill-foreground md:hidden"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? (
            <X className="h-4 w-4" strokeWidth={1.5} />
          ) : (
            <Menu className="h-4 w-4" strokeWidth={1.5} />
          )}
        </button>

        {/* Center: Brand Wordmark + Crest */}
        <a
          href="#"
          className="flex items-center gap-2.5 md:absolute md:start-1/2 md:-translate-x-1/2"
        >
          <div className="relative h-7 w-7 overflow-hidden rounded-full border border-white/25">
            <Image
              src="/images/dovilla-logo.jpg"
              alt="Dovilla Crest"
              fill
              className="object-cover"
              sizes="28px"
            />
          </div>
          <span className="font-serif text-xl sm:text-2xl font-semibold tracking-wider text-nav-pill-foreground">
            {lang === "en" ? "dovilla" : "دوفيلا"}
          </span>
        </a>

        {/* Right: Language, Chocolate Theme Toggle, Bag */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleLang}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-2.5 py-1.5 text-xs font-medium text-nav-pill-foreground transition-colors hover:bg-white/20"
            aria-label="Switch language"
          >
            <Globe className="h-3.5 w-3.5 opacity-80" strokeWidth={1.5} />
            <span>{lang === "en" ? "العربية" : "EN"}</span>
          </button>

          <ChocolateThemeToggle
            isDark={isDark}
            onToggle={onToggleTheme}
            lang={lang}
          />

          <button
            type="button"
            onClick={onOpenCart}
            className="relative inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1.5 text-xs font-semibold text-accent-foreground transition-transform hover:scale-[1.03] active:scale-[0.98]"
            aria-label="Open shopping bag"
          >
            <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span className="tabular-nums">{cartCount}</span>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="pointer-events-auto mx-auto mt-2 max-w-7xl rounded-xl border border-white/15 bg-nav-pill p-4 text-nav-pill-foreground shadow-xl backdrop-blur-md md:hidden">
          <nav className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-white/10"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
