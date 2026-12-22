"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import drain01Img from "@/assets/hbp/drain01.jpeg";
import drain02Img from "@/assets/hbp/drain02.jpeg";
import drain03Img from "@/assets/hbp/drain03.jpeg";
import drain04Img from "@/assets/hbp/drain04.jpeg";
import drain05Img from "@/assets/hbp/drain05.jpeg";
import drain06Img from "@/assets/hbp/drain06.jpeg";
import udu01Img from "@/assets/hbp/udu01.jpeg";
import udu02Img from "@/assets/hbp/udu02.jpeg";
import udu03Img from "@/assets/hbp/udu03.jpeg";
import kadu01Img from "@/assets/hbp/kadu01.jpeg";
import kadu02Img from "@/assets/hbp/kadu02.jpeg";
import kadu03Img from "@/assets/hbp/kadu03.jpeg";
import kalu01Img from "@/assets/hbp/kalu01.jpeg";
import kalu02Img from "@/assets/hbp/kalu02.jpeg";
import kalu03Img from "@/assets/hbp/kalu03.jpeg";

export default function Hbp() {
  const drainRef = useRef<HTMLDivElement>(null);
  const udumullaRef = useRef<HTMLDivElement>(null);
  const kaduwelaRef = useRef<HTMLDivElement>(null);
  const kalutharaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const blocks = [
      drainRef.current,
      udumullaRef.current,
      kaduwelaRef.current,
      kalutharaRef.current,
    ].filter((el): el is HTMLDivElement => el !== null);
    if (blocks.length === 0) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const observers: IntersectionObserver[] = [];

    for (const block of blocks) {
      block.classList.add("solar-project-ready");
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              block.classList.add("is-visible");
              observer.disconnect();
              break;
            }
          }
        },
        { threshold: 0.08 }
      );
      observer.observe(block);
      observers.push(observer);
    }

    return () => {
      for (const observer of observers) observer.disconnect();
    };
  }, []);

  return (
    <section
      aria-labelledby="hokandara-drain-heading"
      className="w-full overflow-x-clip bg-white pt-6 pb-12 sm:pt-8 sm:pb-16 lg:pt-10 lg:pb-20"
    >
      <div className="mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-12 2xl:px-16">
        {/* Project 1: Drain project - Hokandara (PRDA / SLLDC) */}
        <div ref={drainRef}>
          <div className="solar-project-header">
            <h1
              id="hokandara-drain-heading"
              className="text-[clamp(1.45rem,1rem+1.6vw,2.65rem)] font-extrabold leading-tight tracking-tight text-[#1E2A6B]"
            >
              Drain project - Hokandara (PRDA / SLLDC)
            </h1>
          </div>

          <div className="mt-4 sm:mt-7 space-y-2 sm:space-y-4">
            {/* Row 1: Full-Width Precast Culvert Banner */}
            <div className="solar-project-tile solar-project-tile-1 relative aspect-[2.3/1] sm:aspect-auto sm:h-[310px] md:h-[370px] lg:h-[430px] xl:h-[470px] 2xl:h-[510px] w-full overflow-hidden bg-zinc-100">
              <Image
                src={drain01Img}
                alt="Installed precast reinforced concrete box culverts at Hokandara drainage project"
                fill
                fetchPriority="high"
                loading="eager"
                sizes="(max-width: 1680px) 100vw, 1680px"
                className="object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
              />
            </div>

            {/* Rows 2-3 Asymmetric Grid: 2 Top Left/Center + Wide Bottom-Left + Tall Right */}
            <div className="grid grid-cols-[1.15fr_0.9fr_1fr] grid-rows-2 gap-2 sm:gap-4">
              <div className="solar-project-tile solar-project-tile-2 relative col-start-1 row-start-1 aspect-[1.2/1] sm:aspect-auto sm:h-[220px] md:h-[260px] lg:h-[300px] xl:h-[330px] 2xl:h-[360px] w-full overflow-hidden bg-zinc-100">
                <Image
                  src={drain04Img}
                  alt="Braced concrete formwork and drainage channel wall reinforcement in Hokandara"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1680px) 38vw, 640px"
                  className="object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>

              <div className="solar-project-tile solar-project-tile-3 relative col-start-2 row-start-1 h-full w-full overflow-hidden bg-zinc-100">
                <Image
                  src={drain02Img}
                  alt="Night road crossing excavation and asphalt cutting works near Hokandara town"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1680px) 30vw, 500px"
                  className="object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>

              <div className="solar-project-tile solar-project-tile-4 relative col-span-2 col-start-1 row-start-2 aspect-[2.15/1] sm:aspect-auto sm:h-[240px] md:h-[280px] lg:h-[320px] xl:h-[355px] 2xl:h-[385px] w-full overflow-hidden bg-zinc-100">
                <Image
                  src={drain05Img}
                  alt="Heavy-duty ICC precast concrete box culvert units staged along Hokandara road corridor"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1680px) 66vw, 1120px"
                  className="object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>

              <div className="solar-project-tile solar-project-tile-5 relative col-start-3 row-start-1 row-span-2 h-full w-full overflow-hidden bg-zinc-100">
                <Image
                  src={drain03Img}
                  alt="Construction team assembling roadside concrete storm-drain shuttering in Hokandara"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1680px) 33vw, 560px"
                  className="object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>
            </div>

            {/* Row 4: Full-Width Formwork Banner */}
            <div className="solar-project-tile solar-project-tile-6 relative aspect-[2.3/1] sm:aspect-auto sm:h-[310px] md:h-[370px] lg:h-[430px] xl:h-[470px] 2xl:h-[510px] w-full overflow-hidden bg-zinc-100">
              <Image
                src={drain06Img}
                alt="Marine plywood shuttering and steel propping along concrete drainage retaining wall"
                fill
                loading="lazy"
                sizes="(max-width: 1680px) 100vw, 1680px"
                className="object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
              />
            </div>
          </div>
        </div>

        {/* Project 2: Udumulla house project */}
        <div ref={udumullaRef} className="perf-deferred-section mt-14 sm:mt-16 lg:mt-20">
          <div className="solar-project-header">
            <h2 className="text-[clamp(1.45rem,1rem+1.6vw,2.65rem)] font-extrabold leading-tight tracking-tight text-[#1E2A6B]">
              Udumulla house project
            </h2>
          </div>

          <div className="mt-4 sm:mt-7 space-y-2 sm:space-y-4">
            {/* Top Full-Width Slab Reinforcement Banner */}
            <div className="solar-project-tile solar-project-tile-1 relative aspect-[2.3/1] sm:aspect-auto sm:h-[310px] md:h-[370px] lg:h-[430px] xl:h-[470px] 2xl:h-[510px] w-full overflow-hidden bg-zinc-100">
              <Image
                src={udu01Img}
                alt="Reinforced concrete first-floor slab steel bar tying at Udumulla residential house project"
                fill
                loading="lazy"
                sizes="(max-width: 1680px) 100vw, 1680px"
                className="object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
              />
            </div>

            {/* Bottom Two Equal Side-by-Side Images */}
            <div className="grid grid-cols-2 gap-2 sm:gap-4">
              <div className="solar-project-tile solar-project-tile-2 relative aspect-[1.05/1] sm:aspect-auto sm:h-[340px] md:h-[400px] lg:h-[460px] xl:h-[500px] 2xl:h-[540px] w-full overflow-hidden bg-zinc-100">
                <Image
                  src={udu02Img}
                  alt="Cast-in-situ reinforced concrete staircase and brick wall structure at Udumulla house"
                  fill
                  loading="lazy"
                  sizes="50vw"
                  className="object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>

              <div className="solar-project-tile solar-project-tile-3 relative aspect-[1.05/1] sm:aspect-auto sm:h-[340px] md:h-[400px] lg:h-[460px] xl:h-[500px] 2xl:h-[540px] w-full overflow-hidden bg-zinc-100">
                <Image
                  src={udu03Img}
                  alt="Completed structural concrete beams, columns, and slab soffit at Udumulla house project"
                  fill
                  loading="lazy"
                  sizes="50vw"
                  className="object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Project 3: Kaduwela house project */}
        <div ref={kaduwelaRef} className="perf-deferred-section mt-14 sm:mt-16 lg:mt-20">
          <div className="solar-project-header">
            <h2 className="text-[clamp(1.45rem,1rem+1.6vw,2.65rem)] font-extrabold leading-tight tracking-tight text-[#1E2A6B]">
              Kaduwela house project
            </h2>
          </div>

          <div className="mt-4 sm:mt-7 space-y-2 sm:space-y-4">
            {/* Top Two Equal Side-by-Side Images */}
            <div className="grid grid-cols-2 gap-2 sm:gap-4">
              <div className="solar-project-tile solar-project-tile-1 relative aspect-[1.05/1] sm:aspect-auto sm:h-[340px] md:h-[400px] lg:h-[460px] xl:h-[500px] 2xl:h-[540px] w-full overflow-hidden bg-zinc-100">
                <Image
                  src={kadu01Img}
                  alt="Timber ceiling installation and wall finishing works inside Kaduwela residence"
                  fill
                  loading="lazy"
                  sizes="50vw"
                  className="object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>

              <div className="solar-project-tile solar-project-tile-2 relative aspect-[1.05/1] sm:aspect-auto sm:h-[340px] md:h-[400px] lg:h-[460px] xl:h-[500px] 2xl:h-[540px] w-full overflow-hidden bg-zinc-100">
                <Image
                  src={kadu02Img}
                  alt="Completed multi-storey house exterior and boundary wall at Kaduwela house project"
                  fill
                  loading="lazy"
                  sizes="50vw"
                  className="object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>
            </div>

            {/* Bottom Full-Width Scaffolding Banner */}
            <div className="solar-project-tile solar-project-tile-3 relative aspect-[2.3/1] sm:aspect-auto sm:h-[310px] md:h-[370px] lg:h-[430px] xl:h-[470px] 2xl:h-[510px] w-full overflow-hidden bg-zinc-100">
              <Image
                src={kadu03Img}
                alt="Exterior scaffolding and plastering work on upper-storey elevation at Kaduwela house"
                fill
                loading="lazy"
                sizes="(max-width: 1680px) 100vw, 1680px"
                className="object-cover object-[50%_40%] transition-transform duration-700 hover:scale-[1.02]"
              />
            </div>
          </div>
        </div>

        {/* Project 4: Kaluthara house project */}
        <div ref={kalutharaRef} className="perf-deferred-section mt-14 sm:mt-16 lg:mt-20">
          <div className="solar-project-header">
            <h2 className="text-[clamp(1.45rem,1rem+1.6vw,2.65rem)] font-extrabold leading-tight tracking-tight text-[#1E2A6B]">
              Kaluthara house project
            </h2>
          </div>

          <div className="mt-4 sm:mt-7 space-y-2 sm:space-y-4">
            {/* Top Full-Width Rubble & Plinth Foundation Banner */}
            <div className="solar-project-tile solar-project-tile-1 relative aspect-[2.3/1] sm:aspect-auto sm:h-[310px] md:h-[370px] lg:h-[430px] xl:h-[470px] 2xl:h-[510px] w-full overflow-hidden bg-zinc-100">
              <Image
                src={kalu01Img}
                alt="Random rubble masonry foundation and concrete plinth beam work at Kaluthara house project"
                fill
                loading="lazy"
                sizes="(max-width: 1680px) 100vw, 1680px"
                className="object-cover object-[50%_55%] transition-transform duration-700 hover:scale-[1.02]"
              />
            </div>

            {/* Bottom Two Equal Side-by-Side Images */}
            <div className="grid grid-cols-2 gap-2 sm:gap-4">
              <div className="solar-project-tile solar-project-tile-2 relative aspect-[1.05/1] sm:aspect-auto sm:h-[340px] md:h-[400px] lg:h-[460px] xl:h-[500px] 2xl:h-[540px] w-full overflow-hidden bg-zinc-100">
                <Image
                  src={kalu02Img}
                  alt="Two-storey residential structure and boundary fence at Kaluthara house project"
                  fill
                  loading="lazy"
                  sizes="50vw"
                  className="object-cover object-[50%_42%] transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>

              <div className="solar-project-tile solar-project-tile-3 relative aspect-[1.05/1] sm:aspect-auto sm:h-[340px] md:h-[400px] lg:h-[460px] xl:h-[500px] 2xl:h-[540px] w-full overflow-hidden bg-zinc-100">
                <Image
                  src={kalu03Img}
                  alt="Double-height curved interior ceiling and pitched timber roof trusses at Kaluthara house"
                  fill
                  loading="lazy"
                  sizes="50vw"
                  className="object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

