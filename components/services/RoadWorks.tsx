"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import surveyingImg from "@/assets/surveying.png";

interface RoadServiceItem {
  title: string;
  description: string;
}

const ROAD_WORKS_ITEMS: readonly RoadServiceItem[] = [
  {
    title: "Earth Works",
    description:
      "Site clearing, excavation, cut-and-fill grading, embankment formation, and precision soil compaction to establish a stable, properly contoured roadbed.",
  },
  {
    title: "Sub-Base Works",
    description:
      "Supplying, spreading, and compacting graded aggregate sub-base and ABC base layers to meet required CBR load-bearing capacity and moisture-density specifications.",
  },
  {
    title: "Asphalt Works (Premix)",
    description:
      "Tack coat application, hot-mix asphalt (premix) laying, and multi-stage pneumatic and vibratory rolling for smooth, heavy-duty, weather-resistant road surfaces.",
  },
  {
    title: "Drain Systems",
    description:
      "Design and construction of roadside storm drains, box culverts, catch pits, and lined channels to prevent waterlogging and protect pavement longevity.",
  },
  {
    title: "Concrete Works (Precast & In-Situ Concrete)",
    description:
      "High-strength precast elements and cast-in-situ reinforced concrete structures including retaining walls, culvert headwalls, median barriers, and roadside aprons.",
  },
  {
    title: "Interlock Paving",
    description:
      "Precision bed preparation and interlocking concrete block paving for heavy-traffic accessways, driveways, parking bays, walkways, and commercial yards.",
  },
  {
    title: "Concrete Roads",
    description:
      "Reinforced rigid concrete carriageway construction with dowel-bar expansion joints, surface texturing, and controlled curing for high-load industrial and municipal routes.",
  },
  {
    title: "Kerb Systems",
    description:
      "Installation of precast and extruded concrete kerbs and edge restraints with accurate alignment and haunching to define carriageways and protect pavement edges.",
  },
];

export default function RoadWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const surveyingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const surveyingBlock = surveyingRef.current;
    if (!section || !surveyingBlock) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    section.classList.add("service-gallery-ready");
    surveyingBlock.classList.add("road-surveying-ready");

    const frame = window.requestAnimationFrame(() => {
      section.classList.add("is-visible");
    });

    const surveyingObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            surveyingBlock.classList.add("is-visible");
          } else {
            surveyingBlock.classList.remove("is-visible");
          }
        }
      },
      { threshold: 0.18 }
    );

    surveyingObserver.observe(surveyingBlock);

    return () => {
      window.cancelAnimationFrame(frame);
      surveyingObserver.disconnect();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="road-works-heading"
      className="w-full overflow-x-clip bg-white pt-6 pb-14 sm:pt-8 sm:pb-16 lg:pt-10 lg:pb-20"
    >
      <div className="mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-12 2xl:px-16">
        {/* Page Heading */}
        <div className="service-gallery-heading">
          <h1
            id="road-works-heading"
            className="text-[clamp(1.35rem,0.95rem+1.45vw,2.45rem)] font-extrabold uppercase tracking-tight text-zinc-950"
          >
            Road Works
          </h1>
          <p className="mt-1 text-xs sm:text-sm 2xl:text-base font-medium text-zinc-600">
            Building Strong Roads for Better Connectivity and Progress.
          </p>
        </div>

        {/* Expandable Road Works Dropdown Rows */}
        <div
          className="service-accordion mt-8 sm:mt-10"
          aria-label="Road works capabilities"
        >
          {ROAD_WORKS_ITEMS.map((item, index) => (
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

        {/* Professional Land Surveying & Site Measurement Services */}
        <div
          ref={surveyingRef}
          className="mt-14 sm:mt-16 lg:mt-20 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12"
        >
          <div className="road-surveying-copy lg:col-span-7">
            <h2 className="text-[clamp(1.65rem,1.05rem+2vw,3.15rem)] font-extrabold uppercase leading-[1.1] tracking-tight text-zinc-950">
              Professional
              <br />
              Land Surveying &amp;
              <br />
              Site Measurement Services
            </h2>

            <p className="mt-5 max-w-xl text-xs sm:text-sm 2xl:text-base leading-relaxed text-zinc-600">
              We provide professional land surveying services, delivering
              accurate measurements and reliable site assessments for
              residential, commercial, and infrastructure projects. Using modern
              surveying equipment and precise techniques, we ensure dependable
              results for land boundaries, site planning, and construction
              development. Our commitment is to accuracy, quality, and
              professionalism, helping clients make informed decisions and build
              with confidence.
            </p>

            <Link
              href="/#contact"
              className="mt-7 inline-flex items-center justify-center rounded-2xl bg-[#F7BC52] px-7 py-3.5 text-sm sm:text-base font-bold text-zinc-950 transition-colors hover:bg-[#EEA933] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E2A6B]"
            >
              Discusses Project
            </Link>
          </div>

          <div className="road-surveying-img flex justify-center lg:col-span-5 lg:justify-end">
            <Image
              src={surveyingImg}
              alt="Total station land surveying instrument mounted on a yellow tripod"
              loading="lazy"
              sizes="(min-width: 1024px) 40vw, 80vw"
              className="h-[340px] sm:h-[420px] lg:h-[480px] 2xl:h-[550px] w-auto object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
