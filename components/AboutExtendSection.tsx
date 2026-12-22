"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import extendAboutImg from "@/assets/extendabout.png";

export default function AboutExtendSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const supportsViewTimeline =
      typeof CSS !== "undefined" &&
      CSS.supports("(animation-timeline: view()) and (animation-range: entry)");
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (supportsViewTimeline || prefersReducedMotion) return;

    section.classList.add("extend-fallback");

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
      { threshold: 0.2 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Our commitment and vision"
      className="w-full overflow-x-clip bg-white pt-4 pb-10 sm:pt-6 sm:pb-14"
    >
      <div className="about-extend-banner relative w-full min-h-[290px] sm:min-h-[320px] lg:h-[360px] 2xl:h-[430px] overflow-hidden">
        <Image
          src={extendAboutImg}
          alt="Wide aerial view of commercial construction project at sunset"
          fill
          loading="lazy"
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/20"
        />

        <div className="about-extend-copy relative z-10 mx-auto flex h-full w-full max-w-[1680px] items-center px-4 sm:px-6 lg:px-12 2xl:px-16 py-8">
          <div className="max-w-[clamp(22rem,42vw+12rem,56rem)]">
            <p className="text-[clamp(0.875rem,0.76rem+0.42vw,1.25rem)] font-medium leading-relaxed text-white drop-shadow-xs">
              We believe that every successful project begins with a strong
              foundation, quality products, and dependable service. Through our
              dedication, professional approach, and attention to detail we aim
              to meet our customers&apos; needs while maintaining the highest
              standards of quality and reliability. Our goal is to become a
              trusted partner in every construction journey and contribute to
              building a better future.
            </p>

            <a
              href="#services"
              className="group mt-5 sm:mt-6 inline-flex flex-col items-start text-[clamp(0.9375rem,0.85rem+0.3vw,1.15rem)] font-bold text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F7B543] rounded-sm"
            >
              <span className="inline-flex items-center gap-2">
                <span>See more</span>
                <span
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-1"
                >
                  &rarr;
                </span>
              </span>
              <span
                aria-hidden="true"
                className="mt-1 h-[3px] w-16 rounded-full bg-[#F7B543] transition-all duration-200 group-hover:w-full"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
