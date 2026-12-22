"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface ScrollStageProps {
  children: ReactNode;
}

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

export default function ScrollStage({ children }: ScrollStageProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const sticky = stickyRef.current;
    if (!track || !sticky) return;

    const supportsViewTimeline =
      typeof CSS !== "undefined" &&
      CSS.supports("(animation-timeline: view()) and (animation-range: entry)");
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (supportsViewTimeline || prefersReducedMotion) return;

    track.classList.add("stage-fallback");

    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const trackRect = track.getBoundingClientRect();
      const stickyTop = Number.parseFloat(getComputedStyle(sticky).top) || 0;
      const scrollable = Math.max(track.offsetHeight - sticky.offsetHeight, 1);
      const progress = clamp01((stickyTop - trackRect.top) / scrollable);

      const heroP = clamp01(progress / 0.52);
      const textP = clamp01(progress / 0.4);
      const aboutP = easeOut(clamp01((progress - 0.3) / 0.48));
      const aboutImgP = easeOut(clamp01((progress - 0.32) / 0.48));
      const badgeP = easeOut(clamp01((progress - 0.42) / 0.43));

      track.style.setProperty("--hero-p", String(heroP));
      track.style.setProperty("--text-p", String(textP));
      track.style.setProperty("--about-p", String(aboutP));
      track.style.setProperty("--about-img-p", String(aboutImgP));
      track.style.setProperty("--badge-p", String(badgeP));

      track.classList.toggle("about-active", progress >= 0.46);
    };

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div ref={trackRef} className="stage-track w-full bg-white">
      {/* Scroll target so #about lands where About Us is fully revealed */}
      <div
        id="about"
        aria-hidden="true"
        className="pointer-events-none absolute top-[48%] inset-x-0 h-px"
      />
      <div ref={stickyRef} className="stage-sticky w-full bg-white">
        {children}
      </div>
    </div>
  );
}
