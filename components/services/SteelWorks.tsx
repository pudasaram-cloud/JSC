"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import steelImg from "@/assets/steel.jpeg";

interface SteelServiceItem {
  title: string;
  description: string;
}

const STEEL_WORKS_ITEMS: readonly SteelServiceItem[] = [
  {
    title: "Engineering & Designing of Prefabricated Buildings",
    description:
      "Custom structural engineering, load calculations, and detailed shop drawings for pre-engineered steel buildings (PEB), warehouses, factories, and commercial spaces.",
  },
  {
    title: "Building Erection",
    description:
      "Safe crane-assisted erection, precision alignment, high-tensile bolting, and structural bracing carried out by qualified steel rigging and installation teams.",
  },
  {
    title: "Roofing Works",
    description:
      "Supply and installation of durable color-coated metal roofing, insulated sandwich panels, ridge cappings, skylights, and weatherproof flashing systems.",
  },
  {
    title: "Gutter & Downpipe Systems",
    description:
      "Heavy-gauge fabricated box gutters, valley channels, and rainwater downpipe networks engineered for high-capacity storm drainage and corrosion resistance.",
  },
  {
    title: "Steel Fabrication",
    description:
      "Precision cutting, MIG/arc welding, and anti-corrosion priming for roof trusses, purlins, mezzanine floors, staircases, gates, grilles, and custom steel structures.",
  },
];

export default function SteelWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const showcaseRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const showcaseBlock = showcaseRef.current;
    if (!section || !showcaseBlock) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    section.classList.add("service-gallery-ready");
    showcaseBlock.classList.add("road-surveying-ready");

    const frame = window.requestAnimationFrame(() => {
      section.classList.add("is-visible");
    });

    const showcaseObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            showcaseBlock.classList.add("is-visible");
          } else {
            showcaseBlock.classList.remove("is-visible");
          }
        }
      },
      { threshold: 0.16 }
    );

    showcaseObserver.observe(showcaseBlock);

    return () => {
      window.cancelAnimationFrame(frame);
      showcaseObserver.disconnect();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="steel-works-heading"
      className="w-full overflow-x-clip bg-white pt-6 pb-14 sm:pt-8 sm:pb-16 lg:pt-10 lg:pb-20"
    >
      <div className="mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-12 2xl:px-16">
        {/* Page Heading */}
        <div className="service-gallery-heading">
          <h1
            id="steel-works-heading"
            className="text-[clamp(1.35rem,0.95rem+1.45vw,2.45rem)] font-extrabold uppercase tracking-tight text-zinc-950"
          >
            Steel Works
          </h1>
          <p className="mt-1 text-xs sm:text-sm 2xl:text-base font-medium text-zinc-600">
            Strength, Precision, and Durability in Every Steel Structure.
          </p>
        </div>

        {/* Expandable Steel Works Dropdown Rows */}
        <div
          className="service-accordion mt-8 sm:mt-10"
          aria-label="Steel works capabilities"
        >
          {STEEL_WORKS_ITEMS.map((item, index) => (
            <details
              key={item.title}
              open={index === 0}
              className="service-gallery-item group border-b border-zinc-200"
            >
              <summary className="flex w-full cursor-pointer list-none items-center justify-between gap-4 py-5 sm:py-6 text-base sm:text-lg lg:text-[1.25rem] 2xl:text-[1.4rem] font-bold text-zinc-950 transition-colors hover:text-[#1E2A6B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E2A6B] rounded-sm [&::-webkit-details-marker]:hidden">
                <span>{item.title}</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="accordion-arrow h-5 w-5 sm:h-6 sm:w-6 shrink-0 text-[#F7B543]"
                >
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <polyline points="19 12 12 19 5 12" />
                </svg>
              </summary>
              <div className="pb-5 sm:pb-6 pr-8 text-xs sm:text-sm 2xl:text-base leading-relaxed text-zinc-600 max-w-4xl">
                {item.description}
              </div>
            </details>
          ))}
        </div>

        {/* Bottom 2-Column Copy + Steel Works Image Showcase */}
        <div
          ref={showcaseRef}
          className="mt-12 sm:mt-16 lg:mt-20 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12"
        >
          <div className="road-surveying-copy lg:col-span-6">
            <p className="max-w-xl text-sm sm:text-base 2xl:text-[1.125rem] leading-relaxed text-zinc-800">
              We provide professional steel fabrication and installation
              services for residential, commercial, and industrial projects.
              From structural steel works to custom metal fabrications, gates,
              roofs, and other steel structures, we focus on quality materials,
              precise workmanship, and durable construction. Our goal is to
              deliver strong, safe, and reliable steel solutions that meet our
              clients&apos; requirements and ensure long-lasting performance.
            </p>

            <Link
              href="/#contact"
              className="mt-7 inline-flex items-center justify-center rounded-2xl bg-[#F7BC52] px-7 py-3.5 text-sm sm:text-base font-bold text-zinc-950 transition-colors hover:bg-[#EEA933] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E2A6B]"
            >
              Discusses Project
            </Link>
          </div>

          <div className="road-surveying-img lg:col-span-6">
            <div className="relative h-[280px] sm:h-[340px] lg:h-[380px] 2xl:h-[440px] w-full overflow-hidden bg-zinc-200">
              <Image
                src={steelImg}
                alt="Structural steel fabrication and building erection by JSC"
                fill
                loading="lazy"
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
