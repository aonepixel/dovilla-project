"use client";

import { Language } from "@/data/dovilla";

interface ChocolateThemeToggleProps {
  isDark: boolean;
  onToggle: () => void;
  lang: Language;
  lightSurface?: boolean;
}

export function ChocolateThemeToggle({
  isDark,
  onToggle,
  lang,
  lightSurface = false,
}: ChocolateThemeToggleProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className={`group inline-flex items-center gap-2 rounded-full border px-2.5 py-1.5 text-xs font-medium transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
        lightSurface
          ? "border-border bg-surface text-foreground hover:bg-secondary"
          : "border-white/15 bg-white/10 text-nav-pill-foreground hover:bg-white/20"
      }`}
      aria-label={
        isDark
          ? "Switch to Golden Chocolate Light Mode"
          : "Switch to Dark Chocolate Mode"
      }
      title={
        isDark
          ? lang === "en"
            ? "Golden Light Mode"
            : "الوضع الذهبي الفاتح"
          : lang === "en"
          ? "Dark Chocolate Mode"
          : "وضع الشوكولاتة الداكنة"
      }
    >
      <span className="relative flex h-4 w-4 items-center justify-center transition-transform duration-300 group-hover:scale-110">
        {isDark ? (
          /* Dark Chocolate Square */
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
            <rect
              x="3"
              y="3"
              width="18"
              height="18"
              rx="4"
              fill="#3E1E0F"
              stroke="#D4AF37"
              strokeWidth="1.6"
            />
            <rect
              x="7"
              y="7"
              width="10"
              height="10"
              rx="2"
              fill="#592C16"
              stroke="#D4AF37"
              strokeOpacity="0.6"
              strokeWidth="1"
            />
          </svg>
        ) : (
          /* Golden Chocolate Square */
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
            <defs>
              <linearGradient id="goldBar" x1="0" y1="0" x2="24" y2="24">
                <stop offset="0%" stopColor="#F4D788" />
                <stop offset="50%" stopColor="#C89D4C" />
                <stop offset="100%" stopColor="#8E6524" />
              </linearGradient>
            </defs>
            <rect
              x="3"
              y="3"
              width="18"
              height="18"
              rx="4"
              fill="url(#goldBar)"
              stroke="#FFF3D1"
              strokeWidth="1.2"
            />
            <rect
              x="7"
              y="7"
              width="10"
              height="10"
              rx="2"
              fill="#B8893A"
              stroke="#FFF3D1"
              strokeOpacity="0.6"
              strokeWidth="1"
            />
          </svg>
        )}
      </span>
      <span className="hidden lg:inline">
        {isDark
          ? lang === "en"
            ? "Dark"
            : "داكن"
          : lang === "en"
          ? "Light"
          : "فاتح"}
      </span>
    </button>
  );
}
