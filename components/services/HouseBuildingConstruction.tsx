"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import building01Img from "@/assets/homeandnuilding/bulding01.jpg";
import pool01Img from "@/assets/homeandnuilding/pool01.jpg";
import interioImg from "@/assets/Interio.jpg";
import livingImg from "@/assets/living.jpg";

interface AccordionServiceItem {
  title: string;
  description: string;
}

const BUILDING_SERVICES_ACCORDION: readonly AccordionServiceItem[] = [
  {
    title: "Structural Designing",
    description:
      "Comprehensive structural engineering calculations, reinforcement detailing, and load-bearing analysis to ensure every residential and commercial structure meets strict safety standards and long-term durability.",
  },
  {
    title: "Architectural & Infrastructure Services",
    description:
      "Integrated architectural planning alongside essential site infrastructure—including drainage networks, utility routing, internal access roads, and boundary works—for seamless project execution.",
  },
  {
    title: "Approvals with UDA or Municipal Council",
    description:
      "Complete preparation of architectural drawings, engineering certifications, and compliance documentation to streamline building plan approvals with the Urban Development Authority (UDA), Municipal Councils, and local authorities.",
  },
  {
    title: "Single-Storey and Multi-Storey Buildings",
    description:
      "End-to-end construction of custom single-storey homes, multi-storey residences, and commercial complexes—managed with strict quality supervision from foundation and framing to final finishes.",
  },
];

export default function HouseBuildingConstruction() {
  const sectionRef = useRef<HTMLElement>(null);
  const designBlockRef = useRef<HTMLDivElement>(null);
  const poolBlockRef = useRef<HTMLDivElement>(null);
  const interiorBlockRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const designBlock = designBlockRef.current;
    const poolBlock = poolBlockRef.current;
    const interiorBlock = interiorBlockRef.current;
    if (!section || !designBlock || !poolBlock || !interiorBlock) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    section.classList.add("service-gallery-ready");
    designBlock.classList.add("service-design-ready");
    poolBlock.classList.add("service-pool-ready");
    interiorBlock.classList.add("service-interior-ready");

    const frame = window.requestAnimationFrame(() => {
      section.classList.add("is-visible");
    });

    const designObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            designBlock.classList.add("is-visible");
          } else {
            designBlock.classList.remove("is-visible");
          }
        }
      },
      { threshold: 0.14 }
    );

    const poolObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            poolBlock.classList.add("is-visible");
          } else {
            poolBlock.classList.remove("is-visible");
          }
        }
      },
      { threshold: 0.2 }
    );

    const interiorObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            interiorBlock.classList.add("is-visible");
          } else {
            interiorBlock.classList.remove("is-visible");
          }
        }
      },
      { threshold: 0.14 }
    );

    designObserver.observe(designBlock);
    poolObserver.observe(poolBlock);
    interiorObserver.observe(interiorBlock);

    return () => {
      window.cancelAnimationFrame(frame);
      designObserver.disconnect();
      poolObserver.disconnect();
      interiorObserver.disconnect();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="construction-page-heading"
      className="w-full overflow-x-clip bg-white pt-6 pb-12 sm:pt-8 sm:pb-16 lg:pt-10 lg:pb-20"
    >
      <div className="mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-12 2xl:px-16">
        {/* Page Heading */}
        <div className="service-gallery-heading">
          <h1
            id="construction-page-heading"
            className="text-[clamp(1.35rem,0.95rem+1.45vw,2.45rem)] font-extrabold uppercase tracking-tight text-zinc-950"
          >
            House and Commercial Building Constructions
          </h1>
          <p className="mt-1 text-xs sm:text-sm 2xl:text-base font-medium text-zinc-600">
            Building Strong Foundations with Quality, Trust, and Excellence.
          </p>
        </div>
      </div>

      {/* Building Designing + Wide Banner + Service Dropdowns */}
      <div ref={designBlockRef} className="mt-8 sm:mt-10 lg:mt-12">
        <div className="service-design-copy mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-12 2xl:px-16">
          <h2 className="text-[clamp(1.35rem,1rem+1.15vw,2.1rem)] font-extrabold tracking-tight text-zinc-950">
            Building Designing
          </h2>
          <p className="mt-3 max-w-4xl text-xs sm:text-sm 2xl:text-base leading-relaxed text-zinc-600">
            We provide professional building design services that combine
            creativity, functionality, and modern architectural concepts. From
            initial planning to detailed design development, we create customized
            building designs that suit your requirements, lifestyle, and budget
            while ensuring efficient space utilization, aesthetic appeal, and
            practical solutions.
          </p>
        </div>

        {/* Reduced-Height Full-Width Architectural Banner */}
        <div className="service-design-banner relative mt-6 sm:mt-8 h-[190px] sm:h-[230px] lg:h-[260px] 2xl:h-[310px] w-full overflow-hidden bg-zinc-100">
          <Image
            src={building01Img}
            alt="Modern multi-storey waterfront residential and commercial building design by JSC"
            fill
            fetchPriority="high"
            loading="eager"
            sizes="100vw"
            className="object-cover object-[center_45%]"
          />
        </div>

        {/* Expandable Service Dropdown Rows */}
        <div
          className="service-design-list service-accordion mx-auto mt-2 w-full max-w-[1680px] px-4 sm:px-6 lg:px-12 2xl:px-16"
          aria-label="Building construction specializations"
        >
          {BUILDING_SERVICES_ACCORDION.map((item, index) => (
            <details
              key={item.title}
              open={index === 0}
              className="group border-b border-zinc-200"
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
      </div>

      {/* Diagonal-Cut Swimming Pool Showcase */}
      <div className="mx-auto mt-12 sm:mt-16 lg:mt-20 w-full max-w-[1680px] px-4 sm:px-6 lg:px-12 2xl:px-16">
        <div
          ref={poolBlockRef}
          className="relative w-full overflow-hidden bg-white md:min-h-[360px] lg:min-h-[420px] 2xl:min-h-[480px]"
        >
          {/* Mobile Image */}
          <div className="relative aspect-[16/9] w-full overflow-hidden md:hidden">
            <Image
              src={pool01Img}
              alt="Luxury custom swimming pool and outdoor patio built by JSC"
              fill
              loading="lazy"
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>

          {/* Desktop Diagonal-Cut Image Layer */}
          <div className="pool-showcase-clip hidden md:block absolute inset-0 overflow-hidden">
            <Image
              src={pool01Img}
              alt="Luxury custom swimming pool and outdoor patio built by JSC"
              fill
              loading="lazy"
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>

          {/* Bottom-Left Heading & Warm Amber Accent Bar (slides in from left on scroll) */}
          <div className="relative z-10 flex flex-col justify-end pt-6 pb-2 md:min-h-[360px] lg:min-h-[420px] 2xl:min-h-[480px] md:pt-28 md:pb-0">
            <div className="service-pool-text max-w-md md:pb-6">
              <h2 className="text-[clamp(1.65rem,1.1rem+1.65vw,2.75rem)] font-extrabold leading-[1.12] tracking-tight text-zinc-950">
                Designing
                <br />
                and
                <br />
                Building Beautiful
                <br />
                Swimming Pools.
              </h2>
            </div>
            <div
              aria-hidden="true"
              className="service-pool-bar mt-3 h-2 sm:h-2.5 w-44 sm:w-64 lg:w-72 bg-[#F7B543]"
            />
          </div>
        </div>
      </div>

      {/* Interior Design & Arrangements */}
      <div
        ref={interiorBlockRef}
        className="mx-auto mt-12 sm:mt-16 lg:mt-20 w-full max-w-[1680px] px-4 sm:px-6 lg:px-12 2xl:px-16"
      >
        <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-12 md:gap-8 lg:gap-12">
          {/* Top-Left Interior Photo */}
          <div className="service-interior-img relative h-[220px] sm:h-[260px] lg:h-[290px] 2xl:h-[340px] w-full overflow-hidden bg-zinc-100 md:col-span-5 lg:col-span-5">
            <Image
              src={interioImg}
              alt="Warm modern living room interior design with custom timber shelving"
              fill
              loading="lazy"
              sizes="(min-width: 768px) 42vw, 100vw"
              className="object-cover object-center"
            />
          </div>

          {/* Top-Right Interior Copy */}
          <div className="service-interior-copy pb-6 md:col-span-7 lg:col-span-7 md:pt-1">
            <h2 className="text-[clamp(1.35rem,1rem+1.15vw,2.1rem)] font-extrabold tracking-tight text-zinc-950">
              Interior Design &amp; Arrangements
            </h2>
            <p className="mt-3 max-w-2xl text-xs sm:text-sm 2xl:text-base leading-relaxed text-zinc-600">
              We provide creative interior design and arrangement solutions to
              transform your spaces into beautiful, comfortable, and functional
              environments. From furniture selection and custom cupboards to
              kitchen designs, lighting, and decorative finishes, we focus on
              creating modern interiors that reflect your style and
              requirements.
            </p>
          </div>
        </div>

        {/* Flush Wide Interior Living Banner */}
        <div className="service-interior-wide relative h-[210px] sm:h-[250px] lg:h-[290px] 2xl:h-[350px] w-full overflow-hidden bg-zinc-100">
          <Image
            src={livingImg}
            alt="Bright modern open-plan living and kitchen interior space by JSC"
            fill
            loading="lazy"
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
      </div>
    </section>
  );
}
