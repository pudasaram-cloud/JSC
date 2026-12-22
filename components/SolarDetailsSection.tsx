"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import solar1Img from "@/assets/solar1.png";
import solar2Img from "@/assets/solar2.png";

export default function SolarDetailsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    section.classList.add("solar-details-ready");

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
      { threshold: 0.16 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="solar-details-heading"
      className="perf-deferred-section w-full overflow-x-clip bg-white py-6 sm:py-10 lg:py-12 2xl:py-14"
    >
      <div className="mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-12 2xl:px-16">
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8 2xl:gap-10">
          {/* Left Tall Installation Photo */}
          <div className="solar-details-left relative h-[320px] sm:h-[400px] lg:col-span-5 lg:h-auto lg:min-h-[470px] 2xl:min-h-[550px] overflow-hidden bg-zinc-100">
            <Image
              src={solar1Img}
              alt="JSC technicians assembling galvanized solar mounting structures on site"
              fill
              loading="lazy"
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="object-cover object-[42%_center]"
            />
          </div>

          {/* Right Logistics Photo + Details Copy */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-7 lg:gap-7">
            <div className="solar-details-right-img relative h-[220px] sm:h-[270px] lg:h-[265px] 2xl:h-[325px] w-full overflow-hidden bg-zinc-100">
              <Image
                src={solar2Img}
                alt="Crane hoisting solar equipment and transport truck delivering supplies at sunset"
                fill
                loading="lazy"
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover object-center"
              />
            </div>

            <div className="solar-details-copy">
              <h3
                id="solar-details-heading"
                className="text-[clamp(1.25rem,0.95rem+1.15vw,2.15rem)] font-extrabold uppercase tracking-tight text-zinc-950"
              >
                Solar Energy, Installation Services
              </h3>

              <p className="mt-3 text-[clamp(0.8125rem,0.75rem+0.3vw,1.0625rem)] leading-relaxed text-zinc-600">
                We provide reliable solar energy solutions, including
                professional solar panel installation, system design, and
                maintenance services. Our goal is to deliver energy-efficient
                and cost-effective solutions that help homes and businesses
                reduce electricity costs while supporting a cleaner and more
                sustainable future in Sri Lanka.
              </p>

              <p className="mt-3 text-[clamp(0.8125rem,0.75rem+0.3vw,1.0625rem)] leading-relaxed text-zinc-600">
                In addition to solar energy services, we also provide dependable
                transportation and logistics solutions to ensure the safe and
                timely delivery of equipment, materials, and supplies. With a
                commitment to quality, reliability, and customer satisfaction,
                we aim to deliver complete solutions that meet our clients&apos;
                needs.
              </p>

              <a
                href="#contact"
                className="group mt-5 inline-flex flex-col items-start text-[clamp(0.9375rem,0.85rem+0.3vw,1.125rem)] font-bold text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E2A6B] rounded-sm"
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
                  className="mt-1 h-[2.5px] w-16 rounded-full bg-[#F7B543] transition-all duration-200 group-hover:w-full"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
