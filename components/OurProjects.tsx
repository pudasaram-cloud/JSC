"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import pro01Img from "@/assets/pro01.jpeg";
import pro02Img from "@/assets/pro2.jpeg";

interface ProjectCategory {
  title: string;
  paragraphs: readonly string[];
  href: string;
  delayClass: string;
}

const PROJECT_CATEGORIES: readonly ProjectCategory[] = [
  {
    title: "Solar Systems Projects",
    href: "/solar-projects",
    delayClass: "projects-page-block-1",
    paragraphs: [
      "Our solar ground-mounted projects include both tracker and standard solar systems, designed to provide efficient and reliable renewable energy solutions. From site preparation and surveying to structural installation, solar panel laying, and electrical connections, we focus on delivering quality workmanship at every stage. Our commitment is to support sustainable energy development through well-planned installations, reliable performance, and professional project execution.",
      "We also provide essential services throughout the installation process, including pile augering, DTH drilling, pile alignment, levelling, and concreting. Our team pays close attention to every technical detail to ensure that the foundations and supporting structures are properly prepared for long-term stability and durability.",
      "In addition, we handle solar material transportation and site handling with proper planning and care, ensuring that materials and equipment are delivered safely and efficiently. Through our dedication, technical knowledge, and commitment to high standards, we aim to contribute to successful solar energy projects and a more sustainable future.",
    ],
  },
  {
    title: "Construction & Development Projects",
    href: "/house-and-building-projects",
    delayClass: "projects-page-block-2",
    paragraphs: [
      "At JSC, our projects reflect our commitment to quality, reliability, and professional excellence. We undertake a wide range of construction and development projects, including house and commercial building construction, road works, paving and landscaping, and steel works. Every project is carried out with careful planning, skilled workmanship, and attention to detail. Our goal is to deliver durable, functional, and high-quality results that meet our clients' expectations and create lasting value.",
      "With a focus on innovation, efficiency, and customer satisfaction, we approach every project with a clear understanding of its unique requirements. From the initial planning and preparation stages to the final completion, we maintain high standards of workmanship and project management to ensure smooth and successful delivery. We carefully consider the quality of materials, construction methods, and finishing details to achieve results that are both practical and visually appealing.",
      "Our experienced approach allows us to handle projects of different sizes and complexities while maintaining professionalism, safety, and responsibility throughout the process. We believe that every completed project is an opportunity to demonstrate our capabilities, strengthen client relationships, and build trust through consistent performance.",
      "At JSC, we are committed to creating strong foundations, developing modern spaces, and improving infrastructure through dependable construction solutions. Every project represents our dedication to building lasting value and contributing to a better future.",
    ],
  },
];

const QUALITY_PILLARS = [
  {
    label: "Quality Construction",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6"
        aria-hidden="true"
      >
        <path d="M3 21h18" />
        <path d="M5 21V7l8-4v18" />
        <path d="M19 21V11l-6-4" />
        <path d="M9 9v.01" />
        <path d="M9 12v.01" />
        <path d="M9 15v.01" />
        <path d="M9 18v.01" />
      </svg>
    ),
  },
  {
    label: "Innovative Design",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6"
        aria-hidden="true"
      >
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        <path d="M3.29 7 12 12l8.71-5" />
        <path d="M12 22V12" />
      </svg>
    ),
  },
  {
    label: "Trusted Craftsmanship",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6"
        aria-hidden="true"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    label: "Lasting Value",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6"
        aria-hidden="true"
      >
        <circle cx="12" cy="8" r="6" />
        <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
      </svg>
    ),
  },
] as const;

export default function OurProjects() {
  const sectionRef = useRef<HTMLElement>(null);
  const ownBlockRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const ownBlock = ownBlockRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    section.classList.add("projects-page-ready");
    const frame = window.requestAnimationFrame(() => {
      section.classList.add("is-visible");
    });

    if (!ownBlock) {
      return () => window.cancelAnimationFrame(frame);
    }

    ownBlock.classList.add("projects-own-ready");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            ownBlock.classList.add("is-visible");
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.14 }
    );
    observer.observe(ownBlock);

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="our-projects-heading"
      className="w-full overflow-x-clip bg-white pt-6 pb-14 sm:pt-8 sm:pb-16 lg:pt-10 lg:pb-20"
    >
      <div className="mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-12 2xl:px-16">
        {/* Page Header */}
        <div className="projects-page-heading">
          <h1
            id="our-projects-heading"
            className="text-[clamp(1.85rem,1.25rem+1.85vw,3.15rem)] font-extrabold tracking-tight text-zinc-950"
          >
            Our Projects
          </h1>
          <p className="mt-1 text-xs sm:text-sm 2xl:text-base font-medium text-zinc-600">
            Working together to deliver quality, trust, and success.
          </p>
        </div>

        {/* Project Category Blocks */}
        <div className="mt-10 sm:mt-12 space-y-10 sm:space-y-12">
          {PROJECT_CATEGORIES.map((category) => (
            <article
              key={category.title}
              className={`projects-page-block ${category.delayClass} border-b border-zinc-200 pb-8 sm:pb-10`}
            >
              <h2 className="text-[clamp(1.35rem,1rem+1.25vw,2.2rem)] font-extrabold tracking-tight text-zinc-950">
                {category.title}
              </h2>

              <div className="mt-4 flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-10">
                <div className="max-w-4xl space-y-4 text-xs sm:text-sm 2xl:text-[15px] leading-relaxed text-zinc-600">
                  {category.paragraphs.map((text) => (
                    <p key={text.slice(0, 32)}>{text}</p>
                  ))}
                </div>

                <Link
                  href={category.href}
                  className="group shrink-0 inline-flex flex-col items-start self-start md:self-end text-sm sm:text-base font-bold text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E2A6B] rounded-sm"
                >
                  <span className="inline-flex items-center gap-2">
                    <span>View all</span>
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    >
                      &rarr;
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="mt-1 h-[2.5px] w-10 rounded-full bg-[#F7B543] transition-all duration-200 group-hover:w-full"
                  />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Building Our Own Projects Showcase */}
        <div ref={ownBlockRef} className="mt-14 sm:mt-16 lg:mt-20">
          <h2 className="projects-own-heading text-[clamp(1.65rem,1.1rem+1.7vw,2.85rem)] font-extrabold leading-[1.12] tracking-tight text-zinc-950">
            <span className="block">Building Our Own Projects</span>
            <span className="block">with Quality &amp; Commitment.</span>
          </h2>

          <div className="mt-6 sm:mt-8 grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-0">
            {/* Upper-right Showcase Photo */}
            <div className="projects-own-right-img relative h-[220px] sm:h-[290px] md:col-start-5 md:col-end-13 md:row-start-1 md:h-[320px] lg:h-[390px] xl:h-[430px] 2xl:h-[460px] w-full overflow-hidden z-0">
              <Image
                src={pro02Img}
                alt="Completed covered patio and carport with skylight pergola roof and roller door"
                fill
                loading="lazy"
                sizes="(max-width: 767px) 100vw, 66vw"
                className="object-cover object-center"
              />
            </div>

            {/* Foreground Left Overlapping Photo */}
            <div className="projects-own-left-img relative h-[340px] sm:h-[440px] md:col-start-1 md:col-end-8 md:row-start-1 md:row-span-2 md:mt-14 lg:mt-20 xl:mt-24 md:h-[520px] lg:h-[600px] xl:h-[660px] 2xl:h-[700px] w-full overflow-hidden z-10 md:shadow-xl">
              <Image
                src={pro01Img}
                alt="JSC custom residential home exterior with timber eaves and stone walkway"
                fill
                loading="lazy"
                sizes="(max-width: 767px) 100vw, 58vw"
                className="object-cover object-center"
              />
            </div>

            {/* Right Description, Pillar Icons & CTA */}
            <div className="md:col-start-8 md:col-end-13 md:row-start-2 md:pl-8 lg:pl-12 pt-2 md:pt-8 lg:pt-10 z-20 flex flex-col justify-between">
              <p className="projects-own-copy text-xs sm:text-sm 2xl:text-[15px] leading-relaxed text-zinc-700">
                We develop our own projects with a strong focus on quality
                construction, innovative designs, and long-lasting value. From
                planning and development to final completion, we ensure every
                project reflects our commitment to excellence and customer
                satisfaction.
              </p>

              {/* Four Feature Icons with Subtle Vertical Dividers */}
              <div className="projects-own-icons mt-7 sm:mt-8 grid grid-cols-2 gap-y-3 sm:grid-cols-4 sm:gap-y-0 sm:divide-x divide-zinc-200 border-y border-zinc-100 py-3">
                {QUALITY_PILLARS.map((pillar) => (
                  <div
                    key={pillar.label}
                    className="flex flex-col items-center justify-center gap-1.5 px-2 text-center"
                    title={pillar.label}
                  >
                    <span className="inline-flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-lg bg-[#1E2A6B]/8 text-[#1E2A6B] transition-colors duration-200 hover:bg-[#F7BC52]/25">
                      {pillar.icon}
                    </span>
                    <span className="text-[10px] sm:text-[11px] font-semibold leading-tight text-zinc-600">
                      {pillar.label}
                    </span>
                  </div>
                ))}
              </div>

              <div className="projects-own-cta mt-7 sm:mt-8">
                <Link
                  href="/#contact"
                  className="inline-flex items-center justify-center rounded-xl bg-[#F7BC52] px-7 py-3.5 text-sm font-bold text-zinc-950 shadow-sm transition-colors duration-200 hover:bg-[#eab044] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E2A6B]"
                >
                  Discusses Project
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
