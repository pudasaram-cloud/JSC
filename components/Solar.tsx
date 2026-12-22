"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import solar01Img from "@/assets/solar01.jpg";
import solarTrans01Img from "@/assets/solar-trans01.jpeg";
import solarTrans02Img from "@/assets/sola-trans02.jpeg";

interface SolarKeyService {
  title: string;
  summary: string;
  highlights: readonly string[];
}

const KEY_SOLAR_SERVICES: readonly SolarKeyService[] = [
  {
    title: "Solar Material Transportation & Handling",
    summary:
      "End-to-end specialized logistics for delicate photovoltaic modules, mounting steel, inverters, transformers, and balance-of-system components from port or warehouse directly to the project site.",
    highlights: [
      "Shock-protected flatbed transport and crane-assisted loading/unloading to prevent micro-cracks in PV modules.",
      "Organized on-site staging, weatherproof storage, and inventory tracking across large utility and commercial sites.",
      "Strict safety handling protocols for heavy transformers, switchgear, and battery energy storage units.",
    ],
  },
  {
    title: "Pile Augering & DTH Drilling",
    summary:
      "Precision foundation drilling tailored to diverse Sri Lankan soil and rock strata—from soft clay and sandy terrain to hard bedrock—using heavy-duty augers and Down-The-Hole (DTH) pneumatic hammers.",
    highlights: [
      "Geotechnical assessment-guided bore depths and diameters matching tracker and fixed-tilt wind-load specs.",
      "High-output auger drilling in soil formations and DTH rock drilling for rocky ridges without compromising alignment.",
      "Clean spoil management and consistent borehole geometry to accelerate downstream foundation concreting.",
    ],
  },
  {
    title: "Pile Alignment, Levelling & Concreting",
    summary:
      "High-accuracy foundation post setting, optical and laser levelling, and controlled concrete pouring to create a rock-solid, corrosion-protected base for every solar table and tracker row.",
    highlights: [
      "Total-station and laser-guided verticality, pitch, and row-to-row elevation control within tight tolerances.",
      "Design-mix concrete batching, vibration compaction, and slump testing for long-term pull-out and uplift resistance.",
      "Protective concrete collar finishes and curing procedures to guard galvanized piles against moisture and soil acidity.",
    ],
  },
  {
    title: "Structural Installation",
    summary:
      "Complete mechanical assembly of hot-dip galvanized steel and aluminum mounting structures—covering both single-axis solar trackers and fixed-tilt ground-mounted or rooftop racking systems.",
    highlights: [
      "Assembly of torque tubes, tracker drive motors, slewing bearings, rafters, purlins, and diagonal cross-bracing.",
      "Calibrated torque-wrench tightening of every structural fastener with paint-mark quality verification.",
      "Engineered wind-uplift, thermal-expansion, and corrosion compliance suited for coastal and tropical climates.",
    ],
  },
  {
    title: "Solar Panel Laying",
    summary:
      "Systematic, zero-stress mounting and alignment of high-efficiency monocrystalline and bifacial PV modules across ground arrays, carports, and commercial roofs.",
    highlights: [
      "Careful unpacking, serial/barcode logging, and visual/EL pre-checks prior to lifting modules onto rails.",
      "Precision row spacing, mid/end-clamp torquing, and expansion-gap alignment to prevent cell stress or shading.",
      "Clean string layout sequencing that simplifies DC home-run routing, thermal inspection, and future maintenance.",
    ],
  },
  {
    title: "DC & AC Wiring",
    summary:
      "Full electrical balance-of-system cabling, earthing, lightning protection, and grid-tie integration—built to IEC safety standards for maximum energy harvest and fault protection.",
    highlights: [
      "UV-resistant double-insulated DC string cabling, weatherproof MC4 terminations, and tidy UV-stabilized cable management.",
      "Combiner boxes, surge protection devices (SPDs), string/central inverter mounting, and armored AC trenching.",
      "Dedicated earthing pits, equipotential bonding, insulation resistance (Megger) testing, and grid-commissioning support.",
    ],
  },
  {
    title: "Surveying",
    summary:
      "Comprehensive topographic, boundary, and engineering layout surveying using high-precision total stations and GNSS/RTK rovers from pre-feasibility through as-built handover.",
    highlights: [
      "Detailed contour mapping, shading/obstruction analysis, and drainage grading layouts before earthworks begin.",
      "Exact coordinate staking for pile rows, inverter stations, trench corridors, perimeter fencing, and access roads.",
      "Final as-built verification surveys delivering accurate CAD coordinates for O&M and regulatory records.",
    ],
  },
];

export default function Solar() {
  const sectionRef = useRef<HTMLElement>(null);
  const servicesBlockRef = useRef<HTMLDivElement>(null);
  const transportBlockRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const servicesBlock = servicesBlockRef.current;
    const transportBlock = transportBlockRef.current;
    if (!section || !servicesBlock || !transportBlock) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    section.classList.add("solar-page-ready");
    servicesBlock.classList.add("solar-services-ready");
    transportBlock.classList.add("service-interior-ready");

    const frame = window.requestAnimationFrame(() => {
      section.classList.add("is-visible");
    });

    const servicesObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            servicesBlock.classList.add("is-visible");
          } else {
            servicesBlock.classList.remove("is-visible");
          }
        }
      },
      { threshold: 0.12 }
    );

    const transportObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            transportBlock.classList.add("is-visible");
          } else {
            transportBlock.classList.remove("is-visible");
          }
        }
      },
      { threshold: 0.14 }
    );

    servicesObserver.observe(servicesBlock);
    transportObserver.observe(transportBlock);

    return () => {
      window.cancelAnimationFrame(frame);
      servicesObserver.disconnect();
      transportObserver.disconnect();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="solar-page-heading"
      className="w-full overflow-x-clip bg-white pb-6 sm:pb-10"
    >
      {/* Top Deep Navy Header Band */}
      <div className="w-full bg-[#1D356B] pt-9 pb-7 sm:pt-12 sm:pb-8 lg:pt-14 lg:pb-10">
        <div className="mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-12 2xl:px-16">
          <h1
            id="solar-page-heading"
            className="solar-page-heading text-[clamp(1.6rem,1.05rem+1.85vw,3.15rem)] font-extrabold leading-[1.15] tracking-tight text-white"
          >
            Solar Systems
            <br />
            Ground-Mounted (Tracker &amp; Standard)
          </h1>
        </div>
        <div
          aria-hidden="true"
          className="solar-page-bar mt-5 sm:mt-6 h-2 sm:h-2.5 w-[min(62%,38rem)] bg-[#F7BC52]"
        />
      </div>

      {/* Thin White Spacer */}
      <div aria-hidden="true" className="h-5 sm:h-7 bg-white" />

      {/* Reduced-Height Ground-Mounted Solar Array Showcase */}
      <div className="relative min-h-[380px] sm:min-h-[430px] lg:min-h-[480px] 2xl:min-h-[540px] w-full overflow-hidden bg-zinc-200">
        <Image
          src={solar01Img}
          alt="Ground-mounted solar tracker and standard photovoltaic arrays installed under clear blue sky"
          fill
          fetchPriority="high"
          loading="eager"
          sizes="100vw"
          className="object-cover object-center"
        />

        <div className="relative z-10 mx-auto flex min-h-[380px] sm:min-h-[430px] lg:min-h-[480px] 2xl:min-h-[540px] w-full max-w-[1680px] items-center px-4 sm:px-6 lg:px-12 2xl:px-16 py-8 sm:py-12">
          <div className="solar-page-card w-full max-w-[460px] 2xl:max-w-[520px] rounded-2xl bg-white p-6 sm:p-8 lg:p-9 shadow-xl">
            <h2 className="text-[clamp(1.25rem,0.95rem+0.95vw,1.85rem)] font-extrabold leading-snug tracking-tight text-zinc-950">
              Solar Energy Solutions
              <br />
              for a Sustainable Future
            </h2>

            <p className="mt-3.5 text-xs sm:text-sm 2xl:text-[15px] leading-relaxed text-zinc-600">
              We provide comprehensive solar energy solutions designed to
              deliver reliable, efficient, and cost-effective power for
              residential, commercial, and industrial needs. From solar system
              design and installation to transportation and maintenance, we are
              committed to providing high-quality solutions that help reduce
              electricity costs, promote renewable energy, and create a
              greener, more sustainable future.
            </p>

            <Link
              href="/solar-projects"
              className="mt-6 inline-flex items-center justify-center rounded-xl bg-[#F7BC52] px-6 py-3.5 text-sm font-bold text-zinc-950 transition-colors hover:bg-[#EEA933] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E2A6B]"
            >
              View Solar Project
            </Link>
          </div>
        </div>
      </div>

      {/* Our Key Solar Services Expandable Dropdowns */}
      <div
        ref={servicesBlockRef}
        className="mx-auto mt-12 sm:mt-16 lg:mt-20 w-full max-w-[1680px] px-4 sm:px-6 lg:px-12 2xl:px-16"
      >
        <div className="solar-services-heading">
          <h2 className="text-[clamp(1.45rem,1.05rem+1.45vw,2.45rem)] font-extrabold tracking-tight text-zinc-950">
            Our Key Solar Services
          </h2>
          <p className="mt-2 max-w-2xl text-xs sm:text-sm 2xl:text-base leading-relaxed text-zinc-600">
            Discover our comprehensive solar solutions, designed to deliver
            efficient energy, reliable performance, and sustainable power for
            every home and business.
          </p>
        </div>

        <div
          className="service-accordion mt-8 sm:mt-10"
          aria-label="Key solar services"
        >
          {KEY_SOLAR_SERVICES.map((service, index) => (
            <details
              key={service.title}
              open={index === 0}
              className="solar-services-item group border-b border-zinc-200"
            >
              <summary className="flex w-full cursor-pointer list-none items-center justify-between gap-4 py-5 sm:py-6 text-base sm:text-lg lg:text-[1.25rem] 2xl:text-[1.4rem] font-bold text-zinc-950 transition-colors hover:text-[#1E2A6B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E2A6B] rounded-sm [&::-webkit-details-marker]:hidden">
                <span>{service.title}</span>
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
              <div className="pb-6 pr-8 max-w-4xl">
                <p className="text-xs sm:text-sm 2xl:text-base leading-relaxed text-zinc-700">
                  {service.summary}
                </p>
                <ul className="mt-3 space-y-1.5 text-xs sm:text-sm 2xl:text-[15px] leading-relaxed text-zinc-600 list-disc pl-5 marker:text-[#F7B543]">
                  {service.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </details>
          ))}
        </div>
      </div>

      {/* Solar Material Transportation */}
      <div
        ref={transportBlockRef}
        className="mx-auto mt-14 sm:mt-16 lg:mt-20 w-full max-w-[1680px] px-4 sm:px-6 lg:px-12 2xl:px-16"
      >
        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12 md:gap-8 lg:gap-12">
          {/* Top-Left Palletized Solar Cargo Photo */}
          <div className="service-interior-img relative h-[240px] sm:h-[280px] lg:h-[310px] 2xl:h-[360px] w-full overflow-hidden bg-zinc-100 md:col-span-5">
            <Image
              src={solarTrans01Img}
              alt="Strapped pallets of solar modules loaded securely on a container trailer"
              fill
              loading="lazy"
              sizes="(min-width: 768px) 42vw, 100vw"
              className="object-cover object-center"
            />
          </div>

          {/* Top-Right Transportation Copy */}
          <div className="service-interior-copy pb-6 md:col-span-7 md:py-4">
            <h2 className="text-[clamp(1.35rem,1rem+1.25vw,2.2rem)] font-extrabold tracking-tight text-zinc-950">
              Solar Material Transportation
            </h2>
            <p className="mt-3.5 max-w-2xl text-xs sm:text-sm 2xl:text-base leading-relaxed text-zinc-600">
              We provide reliable and efficient transportation services for a
              wide range of solar materials, including solar panels, mounting
              structures, inverters, batteries, cables, and other essential
              installation equipment. Our transportation solutions are carefully
              managed to ensure that all materials are handled safely and
              delivered to project locations on time. With a strong commitment
              to quality service, proper handling, and dependable logistics, we
              help minimize delays, support smooth project operations, and
              ensure every solar installation is completed efficiently.
            </p>
            <p className="mt-3 max-w-2xl text-xs sm:text-sm 2xl:text-base leading-relaxed text-zinc-600">
              From small residential projects to large-scale commercial solar
              developments, we aim to provide a convenient, secure, and
              dependable transportation service that meets our customers&apos;
              requirements.
            </p>
          </div>
        </div>

        {/* Flush Wide Cable Drum Flatbed Banner */}
        <div className="service-interior-wide relative h-[220px] sm:h-[270px] lg:h-[330px] 2xl:h-[400px] w-full overflow-hidden bg-zinc-100">
          <Image
            src={solarTrans02Img}
            alt="Flatbed truck transporting heavy-duty solar cable drums to installation site"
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
