"use client";

import { useRef } from "react";
import gsap from "gsap";
import { Language } from "@/data/dovilla";

interface ChocolateThemeToggleProps {
  isDark: boolean;
  onToggle: () => void;
  lang: Language;
}

export function ChocolateThemeToggle({
  isDark,
  onToggle,
  lang,
}: ChocolateThemeToggleProps) {
  const iconRef = useRef<HTMLDivElement>(null);
  const waveRef = useRef<HTMLDivElement>(null);
  const dripRef = useRef<SVGSVGElement>(null);
  const animatingRef = useRef(false);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (animatingRef.current) return;
    animatingRef.current = true;

    const nextIsDark = !isDark;
    const rect = e.currentTarget.getBoundingClientRect();
    const originX = `${rect.left + rect.width / 2}px`;
    const originY = `${rect.top + rect.height / 2}px`;

    // Rotate and pulse the chocolate square icon
    if (iconRef.current) {
      gsap.fromTo(
        iconRef.current,
        { rotateY: 0, scale: 0.85 },
        {
          rotateY: 180,
          scale: 1,
          duration: 0.65,
          ease: "back.out(1.7)",
          clearProps: "transform",
        }
      );
    }

    // Full-screen molten chocolate / golden chocolate wave transition
    if (waveRef.current) {
      const wave = waveRef.current;
      wave.style.background = nextIsDark
        ? "radial-gradient(circle at center, #3D1F0D 0%, #241208 60%, #140A05 100%)"
        : "radial-gradient(circle at center, #E6C67A 0%, #C89D4C 45%, #F8F4EC 100%)";

      const tl = gsap.timeline({
        onComplete: () => {
          gsap.set(wave, { display: "none" });
          animatingRef.current = false;
        },
      });

      tl.set(wave, {
        display: "flex",
        opacity: 1,
        clipPath: `circle(0% at ${originX} ${originY})`,
      })
        .to(wave, {
          clipPath: `circle(150% at ${originX} ${originY})`,
          duration: 0.55,
          ease: "power3.inOut",
        })
        .add(() => {
          onToggle();
        })
        .to(wave, {
          opacity: 0,
          duration: 0.45,
          delay: 0.08,
          ease: "power2.out",
        });

      if (dripRef.current) {
        gsap.fromTo(
          dripRef.current,
          { scale: 0.6, opacity: 0, y: -12 },
          {
            scale: 1.05,
            opacity: 1,
            y: 0,
            duration: 0.45,
            ease: "power2.out",
          }
        );
      }
    } else {
      onToggle();
      animatingRef.current = false;
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className="group relative inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-nav-pill-foreground transition-all hover:bg-white/18 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        aria-label={
          isDark
            ? "Switch to Golden Chocolate Day Mode"
            : "Switch to Dark Chocolate Night Mode"
        }
        title={
          isDark
            ? lang === "en"
              ? "Golden Chocolate (Day)"
              : "شوكولاتة ذهبية (نهاري)"
            : lang === "en"
            ? "Dark Chocolate (Night)"
            : "شوكولاتة داكنة (ليلي)"
        }
      >
        <div
          ref={iconRef}
          className="relative flex h-5 w-5 items-center justify-center"
        >
          {isDark ? (
            /* Dark Chocolate Praline Square */
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4 transition-transform duration-300 group-hover:scale-110"
              fill="none"
            >
              <rect
                x="3"
                y="3"
                width="18"
                height="18"
                rx="4"
                fill="#3E1E0F"
                stroke="#D4AF37"
                strokeWidth="1.5"
              />
              <rect
                x="6.5"
                y="6.5"
                width="11"
                height="11"
                rx="2"
                fill="#592C16"
                stroke="#D4AF37"
                strokeOpacity="0.6"
                strokeWidth="1"
              />
              <path
                d="M8 9.5C9.5 8 12.5 8 14 9.5"
                stroke="#F5E6C4"
                strokeOpacity="0.5"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </svg>
          ) : (
            /* Golden Chocolate Square */
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4 transition-transform duration-300 group-hover:scale-110"
              fill="none"
            >
              <defs>
                <linearGradient id="goldChoc" x1="0" y1="0" x2="24" y2="24">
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
                fill="url(#goldChoc)"
                stroke="#FFF3D1"
                strokeWidth="1.2"
              />
              <rect
                x="6.5"
                y="6.5"
                width="11"
                height="11"
                rx="2"
                fill="#B8893A"
                stroke="#FFF3D1"
                strokeOpacity="0.65"
                strokeWidth="1"
              />
              <circle cx="15.5" cy="8.5" r="1" fill="#FFF8E6" />
            </svg>
          )}
        </div>

        <span className="hidden sm:inline tracking-wide">
          {isDark
            ? lang === "en"
              ? "Dark Cacao"
              : "داكن"
            : lang === "en"
            ? "Golden"
            : "ذهبي"}
        </span>
      </button>

      {/* Full-viewport animated transition wave */}
      <div
        ref={waveRef}
        className="pointer-events-none fixed inset-0 z-[100] hidden items-center justify-center"
        aria-hidden="true"
      >
        <svg
          ref={dripRef}
          viewBox="0 0 120 120"
          className="h-28 w-28 drop-shadow-2xl"
          fill="none"
        >
          <rect
            x="20"
            y="20"
            width="80"
            height="80"
            rx="16"
            fill={!isDark ? "#2E150A" : "#D4AF37"}
            stroke={!isDark ? "#D4AF37" : "#FFF3D1"}
            strokeWidth="2.5"
          />
          <rect
            x="34"
            y="34"
            width="52"
            height="52"
            rx="8"
            fill="none"
            stroke={!isDark ? "#D4AF37" : "#4A2511"}
            strokeOpacity="0.55"
            strokeWidth="1.8"
          />
          <text
            x="60"
            y="66"
            textAnchor="middle"
            fill={!isDark ? "#F5E6C4" : "#2E150A"}
            fontSize="16"
            fontFamily="serif"
            fontWeight="600"
            letterSpacing="2"
          >
            DV
          </text>
        </svg>
      </div>
    </>
  );
}
