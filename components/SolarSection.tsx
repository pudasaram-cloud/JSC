"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import solarBigImg from "@/assets/solarbig.png";

export default function SolarSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bannerRef = useRef<HTMLDivElement>(null);
  const imageLayerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const banner = bannerRef.current;
    const imageLayer = imageLayerRef.current;
    if (!section || !banner || !imageLayer) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    // 1. Staggered split-line text reveal when entering viewport
    section.classList.add("solar-reveal-ready");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            section.classList.add("is-visible");
          } else {
            section.classList.remove("is-visible");
          }
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(banner);

    // 2. Parallax fallback only when CSS scroll-driven view-timeline is unavailable
    const supportsViewTimeline =
      typeof CSS !== "undefined" &&
      CSS.supports("(animation-timeline: view()) and (animation-range: entry)");

    if (supportsViewTimeline) {
      return () => observer.disconnect();
    }

    imageLayer.classList.add("solar-parallax-fallback");
    let rafId = 0;

    const updateParallax = () => {
      rafId = 0;
      const rect = banner.getBoundingClientRect();
      const total = window.innerHeight + rect.height;
      const progress = Math.min(
        1,
        Math.max(0, (window.innerHeight - rect.top) / Math.max(total, 1))
      );
      imageLayer.style.setProperty("--solar-p", String(progress));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="solar-solution"
      aria-labelledby="solar-banner-heading"
      className="w-full scroll-mt-[var(--header-h,8.5rem)] overflow-x-clip bg-white pt-4 pb-8 sm:pt-6 sm:pb-12"
    >
      <div
        ref={bannerRef}
        className="solar-banner-box relative h-[320px] sm:h-[380px] lg:h-[440px] 2xl:h-[520px] w-full overflow-clip"
      >
        <div ref={imageLayerRef} className="solar-parallax-image absolute inset-0">
          <Image
            src={solarBigImg}
            alt="Large-scale solar photovoltaic panel array installed by JSC"
            fill
            loading="lazy"
            sizes="100vw"
            className="object-cover object-[center_42%]"
          />
        </div>

        {/* Balanced dark overlay for crisp white heading legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-black/40"
        />

        {/* Centered Staggered Split-Line Headline */}
        <div className="relative z-10 mx-auto flex h-full w-full max-w-[1680px] items-center justify-center px-4 sm:px-6 lg:px-12 2xl:px-16 text-center">
          <h2
            id="solar-banner-heading"
            className="text-[clamp(1.35rem,0.85rem+1.8vw,2.85rem)] font-extrabold uppercase leading-[1.15] tracking-tight text-white drop-shadow-md"
          >
            <span className="block overflow-hidden">
              <span className="solar-line-reveal solar-line-1">
                Solar Energy
              </span>
            </span>
            <span className="block overflow-hidden">
              <span className="solar-line-reveal solar-line-2">
                Systems &amp; Installation
              </span>
            </span>
            <span className="block overflow-hidden">
              <span className="solar-line-reveal solar-line-3">Services</span>
            </span>
          </h2>
        </div>
      </div>
    </section>
  );
}
