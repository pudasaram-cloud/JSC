"use client";

import { useEffect, useRef, useState } from "react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import houseImg from "@/assets/house.jpeg";
import roadImg from "@/assets/road.png";
import pavingImg from "@/assets/paving.jpeg";
import steelImg from "@/assets/steel.jpeg";

interface ServiceCardItem {
  line1: string;
  line2: string;
  alt: string;
  href: string;
  image: StaticImageData;
  scrollClass: string;
}

const SERVICE_CARDS: readonly ServiceCardItem[] = [
  {
    line1: "House Building",
    line2: "Construction",
    alt: "Modern residential house construction completed by JSC",
    href: "/services/house-and-commercial-building-construction",
    image: houseImg,
    scrollClass: "services-scroll-card-1",
  },
  {
    line1: "Road",
    line2: "Development",
    alt: "Asphalt paving and road infrastructure construction site",
    href: "/services/road-works",
    image: roadImg,
    scrollClass: "services-scroll-card-2",
  },
  {
    line1: "Paving &",
    line2: "Landscaping",
    alt: "Interlocking geometric stone paving and outdoor walkway",
    href: "/services/paving-and-landscaping",
    image: pavingImg,
    scrollClass: "services-scroll-card-3",
  },
  {
    line1: "Steel",
    line2: "Fabrication",
    alt: "Structural steel framework fabrication and high-rise erection",
    href: "/services/steel-works",
    image: steelImg,
    scrollClass: "services-scroll-card-4",
  },
];

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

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

    section.classList.add("services-fallback");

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
      { threshold: 0.15 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (openIndex === null) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (
        sectionRef.current &&
        event.target instanceof Node &&
        !sectionRef.current.contains(event.target)
      ) {
        setOpenIndex(null);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [openIndex]);

  return (
    <section
      ref={sectionRef}
      id="services"
      aria-labelledby="services-heading"
      className="w-full scroll-mt-[var(--header-h,8.5rem)] bg-white py-10 sm:py-12 lg:py-14 2xl:py-16"
    >
      <div className="mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-12 2xl:px-16">
        {/* Centered Header & Intro Copy */}
        <div className="services-scroll-heading mx-auto max-w-4xl text-center">
          <p className="text-xs sm:text-sm 2xl:text-base font-medium text-zinc-500">
            Services
          </p>
          <h2
            id="services-heading"
            className="mt-1 text-[clamp(1.85rem,1.25rem+1.8vw,3.15rem)] font-extrabold tracking-tight text-zinc-950"
          >
            We Provide
          </h2>
          <p className="mt-3 sm:mt-4 text-[clamp(0.8125rem,0.75rem+0.32vw,1.0625rem)] leading-relaxed text-zinc-600">
            In Sri Lanka, Jayasooriya Suppliers &amp; Constructions offers a
            range of services, including house and commercial building
            construction, road works, paving and landscaping, and steel works.
            <br className="hidden md:inline" /> We are committed to delivering
            quality workmanship, reliable solutions, and customer satisfaction
            in every project.
          </p>
        </div>

        {/* 4 Compact Service Cards with Slide-Up Drawer on Hover & Touch Tap */}
        <div className="mt-8 sm:mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 sm:gap-5 2xl:gap-6">
          {SERVICE_CARDS.map((card, index) => {
            const isOpen = openIndex === index;
            return (
              <article
                key={`${card.line1}-${card.line2}`}
                data-open={isOpen ? "true" : "false"}
                onClick={() =>
                  setOpenIndex((prev) => (prev === index ? null : index))
                }
                onMouseLeave={() => {
                  if (isOpen) setOpenIndex(null);
                }}
                className={`${card.scrollClass} group relative h-[240px] sm:h-[260px] lg:h-[270px] 2xl:h-[320px] cursor-pointer overflow-hidden border border-zinc-200 bg-zinc-900 transition-colors duration-300 hover:border-zinc-400 focus-within:border-zinc-400 data-[open=true]:border-zinc-400`}
              >
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  loading="lazy"
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105 group-focus-within:scale-105 group-data-[open=true]:scale-105"
                />

                {/* Bottom Gradient Scrim for White Title Legibility */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent"
                />

                {/* Service Title (slides up above the white drawer on hover/tap) */}
                <h3 className="pointer-events-none absolute inset-x-5 bottom-5 z-10 text-[clamp(1.05rem,0.92rem+0.45vw,1.35rem)] font-bold leading-snug text-white drop-shadow-sm transition-transform duration-300 ease-out group-hover:-translate-y-[74px] group-focus-within:-translate-y-[74px] group-data-[open=true]:-translate-y-[74px]">
                  {card.line1}
                  <br />
                  {card.line2}
                </h3>

                {/* Slide-Up White Drawer */}
                <div className="absolute inset-x-0 bottom-0 z-20 flex h-[74px] translate-y-full items-center border-t border-zinc-200 bg-white px-5 transition-transform duration-300 ease-out group-hover:translate-y-0 group-focus-within:translate-y-0 group-data-[open=true]:translate-y-0">
                  <Link
                    href={card.href}
                    onClick={(event) => event.stopPropagation()}
                    className="inline-flex flex-col items-start text-sm sm:text-base font-bold text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E2A6B] rounded-sm"
                  >
                    <span className="inline-flex items-center gap-2">
                      <span>See more</span>
                      <span
                        aria-hidden="true"
                        className="transition-transform duration-200 group-hover:translate-x-1 group-data-[open=true]:translate-x-1"
                      >
                        &rarr;
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="mt-1 h-[2.5px] w-16 rounded-full bg-[#F7B543]"
                    />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
