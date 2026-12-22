"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import thirippane01Img from "@/assets/solarpro/Thirippane01.jpeg";
import thirippane02Img from "@/assets/solarpro/Thirippane02.jpeg";
import thirippane03Img from "@/assets/solarpro/Thirippane03.jpeg";
import maho01Img from "@/assets/solarpro/maho01.jpeg";
import maho02Img from "@/assets/solarpro/maho02.jpeg";
import maho03Img from "@/assets/solarpro/maho03.jpeg";
import hiripitiya01Img from "@/assets/solarpro/hiripitiya01.jpeg";
import hiripitiya02Img from "@/assets/solarpro/hiripitiya02.jpeg";
import hiripitiya03Img from "@/assets/solarpro/hiripitiya03.jpeg";
import hiripitiya04Img from "@/assets/solarpro/hiripitiya04.jpeg";
import kiriwaula01Img from "@/assets/solarpro/kiriwaula01.jpeg";
import kiriwaula02Img from "@/assets/solarpro/Kiriwaula02.jpeg";
import lak01Img from "@/assets/solarpro/lak01.jpeg";
import lak02Img from "@/assets/solarpro/lak02.jpeg";
import lak03Img from "@/assets/solarpro/lak03.jpeg";
import lak04Img from "@/assets/solarpro/lak04.jpeg";
import halawatha01Img from "@/assets/solarpro/halawatha01.jpeg";
import halawatha02Img from "@/assets/solarpro/halawatha02.jpeg";
import halawatha03Img from "@/assets/solarpro/halawatha03.jpeg";
import hiyare01Img from "@/assets/solarpro/hiyare01.jpeg";
import hiyare02Img from "@/assets/solarpro/hiyare02.jpeg";
import hiyare03Img from "@/assets/solarpro/hiyare03.jpeg";
import hiyare04Img from "@/assets/solarpro/hiyare04.jpeg";
import kek01Img from "@/assets/solarpro/kek01.jpeg";
import kek02Img from "@/assets/solarpro/kek02.jpeg";
import kek03Img from "@/assets/solarpro/kek03.jpeg";
import app01Img from "@/assets/solarpro/app01.jpeg";
import app02Img from "@/assets/solarpro/app02.jpeg";
import app03Img from "@/assets/solarpro/app03.jpeg";
import app04Img from "@/assets/solarpro/app04.jpeg";
import app05Img from "@/assets/solarpro/app05.jpeg";
import app06Img from "@/assets/solarpro/app06.jpeg";
import trinco01Img from "@/assets/solarpro/trinco01.jpeg";
import trinco02Img from "@/assets/solarpro/trinco02.jpeg";
import trinco03Img from "@/assets/solarpro/trinco03.jpeg";
import trinco04Img from "@/assets/solarpro/trinco04.jpeg";

export default function SolarProjects() {
  const thirappaneRef = useRef<HTMLDivElement>(null);
  const mahoRef = useRef<HTMLDivElement>(null);
  const hiripitiyaRef = useRef<HTMLDivElement>(null);
  const kiriwaulaRef = useRef<HTMLDivElement>(null);
  const lakdanaviRef = useRef<HTMLDivElement>(null);
  const halawathaRef = useRef<HTMLDivElement>(null);
  const hiyareRef = useRef<HTMLDivElement>(null);
  const kekunuduraRef = useRef<HTMLDivElement>(null);
  const apparekkaRef = useRef<HTMLDivElement>(null);
  const tincoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const blocks = [
      thirappaneRef.current,
      mahoRef.current,
      hiripitiyaRef.current,
      kiriwaulaRef.current,
      lakdanaviRef.current,
      halawathaRef.current,
      hiyareRef.current,
      kekunuduraRef.current,
      apparekkaRef.current,
      tincoRef.current,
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
      aria-labelledby="thirappane-project-heading"
      className="w-full overflow-x-clip bg-white pt-6 pb-12 sm:pt-8 sm:pb-16 lg:pt-10 lg:pb-20"
    >
      <div className="mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-12 2xl:px-16">
        {/* Project 1: Thirappane Project - 6.74 MW */}
        <div ref={thirappaneRef}>
        {/* Project Title & Client Subtitle */}
        <div className="solar-project-header">
          <h1
            id="thirappane-project-heading"
            className="text-[clamp(1.65rem,1.1rem+1.65vw,2.75rem)] font-extrabold leading-tight tracking-tight text-[#1E2A6B]"
          >
            Thirappane Project - 6.74 MW
          </h1>
          <p className="mt-1 text-xs sm:text-sm 2xl:text-base font-medium text-zinc-600">
            Sunray Solar (Pvt) Ltd - Client (Pan Asia power PLC)
          </p>
        </div>

        {/* 1 Full-Width Banner + 2 Equal Bottom Images */}
        <div className="mt-4 sm:mt-7 space-y-2.5 sm:space-y-4">
          <div className="solar-project-tile solar-project-tile-1 relative aspect-[2.3/1] sm:aspect-auto sm:h-[310px] md:h-[370px] lg:h-[430px] xl:h-[470px] 2xl:h-[510px] w-full overflow-hidden bg-zinc-100">
            <Image
              src={thirippane01Img}
              alt="Crane offloading solar plant transformer and site materials at Thirappane 6.74 MW solar project"
              fill
              fetchPriority="high"
              loading="eager"
              sizes="(max-width: 1680px) 100vw, 1680px"
              className="object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
            />
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
            <div className="solar-project-tile solar-project-tile-2 relative aspect-[1.4/1] sm:aspect-auto sm:h-[260px] md:h-[310px] lg:h-[350px] xl:h-[390px] 2xl:h-[420px] w-full overflow-hidden bg-zinc-100">
              <Image
                src={thirippane02Img}
                alt="Mobile crane rigging heavy power cable drum at Thirappane 6.74 MW solar project"
                fill
                loading="lazy"
                sizes="50vw"
                className="object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
              />
            </div>

            <div className="solar-project-tile solar-project-tile-3 relative aspect-[1.4/1] sm:aspect-auto sm:h-[260px] md:h-[310px] lg:h-[350px] xl:h-[390px] 2xl:h-[420px] w-full overflow-hidden bg-zinc-100">
              <Image
                src={thirippane03Img}
                alt="Ground-mounted PV panel racking and DC string wiring inspection at Thirappane 6.74 MW solar plant"
                fill
                loading="lazy"
                sizes="50vw"
                className="object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
              />
            </div>
          </div>
        </div>
        </div>

        {/* Project 2: Maho Project - 6.74MW */}
        <div ref={mahoRef} className="perf-deferred-section mt-14 sm:mt-16 lg:mt-20">
          <div className="solar-project-header">
            <h2 className="text-[clamp(1.65rem,1.1rem+1.65vw,2.75rem)] font-extrabold leading-tight tracking-tight text-[#1E2A6B]">
              Maho Project - 6.74MW
            </h2>
            <p className="mt-1 text-xs sm:text-sm 2xl:text-base font-medium text-zinc-600">
              Sunray Solar (Pvt) Ltd - Client (Pan Asia power PLC)
            </p>
          </div>

          {/* 1 Tall Left Image + 2 Stacked Right Landscape Images */}
          <div className="mt-4 sm:mt-7 grid grid-cols-3 grid-rows-2 gap-2.5 sm:gap-4">
            <div className="solar-project-tile solar-project-tile-1 relative col-span-1 row-span-2 h-full w-full overflow-hidden bg-zinc-100">
              <Image
                src={maho01Img}
                alt="Crane unloading inverter switchgear cabinet at Maho 6.74 MW solar project"
                fill
                loading="lazy"
                sizes="(max-width: 1680px) 34vw, 560px"
                className="object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
              />
            </div>

            <div className="solar-project-tile solar-project-tile-2 relative col-span-2 aspect-[2.15/1] sm:aspect-auto sm:h-[260px] md:h-[310px] lg:h-[350px] xl:h-[390px] 2xl:h-[420px] w-full overflow-hidden bg-zinc-100">
              <Image
                src={maho02Img}
                alt="Boom truck and excavator supporting ground-mounted solar infrastructure at Maho 6.74 MW site"
                fill
                loading="lazy"
                sizes="(max-width: 1680px) 66vw, 1120px"
                className="object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
              />
            </div>

            <div className="solar-project-tile solar-project-tile-3 relative col-span-2 aspect-[2.15/1] sm:aspect-auto sm:h-[260px] md:h-[310px] lg:h-[350px] xl:h-[390px] 2xl:h-[420px] w-full overflow-hidden bg-zinc-100">
              <Image
                src={maho03Img}
                alt="Solar mounting team installing PV modules across ground tracker tables at Maho 6.74 MW project"
                fill
                loading="lazy"
                sizes="(max-width: 1680px) 66vw, 1120px"
                className="object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
              />
            </div>
          </div>
        </div>

        {/* Project 3: Hiripitiya project - 5 MW */}
        <div ref={hiripitiyaRef} className="perf-deferred-section mt-14 sm:mt-16 lg:mt-20">
          <div className="solar-project-header">
            <h2 className="text-[clamp(1.65rem,1.1rem+1.65vw,2.75rem)] font-extrabold leading-tight tracking-tight text-[#1E2A6B]">
              Hiripitiya project - 5 MW
            </h2>
            <p className="mt-1 text-xs sm:text-sm 2xl:text-base font-medium text-zinc-600">
              Sunray Solar (Pvt) Ltd - Client (Pan Asia power PLC)
            </p>
          </div>

          {/* 2 Stacked Left Images + 1 Tall Right Image, followed by 1 Full-Width Bottom Image */}
          <div className="mt-4 sm:mt-7 space-y-2.5 sm:space-y-4">
            <div className="grid grid-cols-3 grid-rows-2 gap-2.5 sm:gap-4">
              <div className="solar-project-tile solar-project-tile-1 relative col-span-2 col-start-1 row-start-1 aspect-[1.85/1] sm:aspect-auto sm:h-[230px] md:h-[270px] lg:h-[310px] xl:h-[345px] 2xl:h-[370px] w-full overflow-hidden bg-zinc-100">
                <Image
                  src={hiripitiya01Img}
                  alt="Project leadership in front of the PAP MHPL Solar 5 MW Kurunegala inauguration wall"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1680px) 66vw, 1120px"
                  className="object-cover object-top transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>

              <div className="solar-project-tile solar-project-tile-2 relative col-span-2 col-start-1 row-start-2 aspect-[1.85/1] sm:aspect-auto sm:h-[230px] md:h-[270px] lg:h-[310px] xl:h-[345px] 2xl:h-[370px] w-full overflow-hidden bg-zinc-100">
                <Image
                  src={hiripitiya02Img}
                  alt="Site team standing at the PAP MHPL Solar (Pvt) Ltd Kurunegala 5 MW plant entrance"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1680px) 66vw, 1120px"
                  className="object-cover object-[50%_38%] transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>

              <div className="solar-project-tile solar-project-tile-3 relative col-span-1 col-start-3 row-start-1 row-span-2 h-full w-full overflow-hidden bg-zinc-100">
                <Image
                  src={hiripitiya03Img}
                  alt="Pan Asia Power PLC official commissioning ceremony for the Hiripitiya 5 MW solar project"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1680px) 34vw, 560px"
                  className="object-cover object-[62%_center] transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>
            </div>

            <div className="solar-project-tile solar-project-tile-4 relative aspect-[2.3/1] sm:aspect-auto sm:h-[280px] md:h-[330px] lg:h-[380px] xl:h-[420px] 2xl:h-[450px] w-full overflow-hidden bg-zinc-100">
              <Image
                src={hiripitiya04Img}
                alt="Completed ground-mounted photovoltaic arrays at Hiripitiya 5 MW solar power plant"
                fill
                loading="lazy"
                sizes="(max-width: 1680px) 100vw, 1680px"
                className="object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
              />
            </div>
          </div>
        </div>

        {/* Project 4: Kiriwaula project - 3MW */}
        <div ref={kiriwaulaRef} className="perf-deferred-section mt-14 sm:mt-16 lg:mt-20">
          <div className="solar-project-header">
            <h2 className="text-[clamp(1.65rem,1.1rem+1.65vw,2.75rem)] font-extrabold leading-tight tracking-tight text-[#1E2A6B]">
              Kiriwaula project - 3MW
            </h2>
            <p className="mt-1 text-xs sm:text-sm 2xl:text-base font-medium text-zinc-600">
              Sunray Solar (Pvt) Ltd - Client (Hayleys PLC)
            </p>
          </div>

          {/* 2 Equal Side-by-Side Images */}
          <div className="mt-4 sm:mt-7 grid grid-cols-2 gap-2.5 sm:gap-4">
            <div className="solar-project-tile solar-project-tile-1 relative aspect-[1.45/1] sm:aspect-auto sm:h-[260px] md:h-[310px] lg:h-[360px] xl:h-[400px] 2xl:h-[430px] w-full overflow-hidden bg-zinc-100">
              <Image
                src={kiriwaula01Img}
                alt="Pile augering rig and galvanized foundation post installation at Kiriwaula 3 MW solar project"
                fill
                loading="lazy"
                sizes="50vw"
                className="object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
              />
            </div>

            <div className="solar-project-tile solar-project-tile-2 relative aspect-[1.45/1] sm:aspect-auto sm:h-[260px] md:h-[310px] lg:h-[360px] xl:h-[400px] 2xl:h-[430px] w-full overflow-hidden bg-zinc-100">
              <Image
                src={kiriwaula02Img}
                alt="Solar mounting team aligning steel foundation piles at Kiriwaula 3 MW solar site"
                fill
                loading="lazy"
                sizes="50vw"
                className="object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
              />
            </div>
          </div>
        </div>

        {/* Project 5: Lakdanavi kotiyagala Project 100MW / ** */}
        <div ref={lakdanaviRef} className="perf-deferred-section mt-14 sm:mt-16 lg:mt-20">
          <div className="solar-project-header">
            <h2 className="text-[clamp(1.65rem,1.1rem+1.65vw,2.75rem)] font-extrabold leading-tight tracking-tight text-[#1E2A6B]">
              Lakdanavi kotiyagala Project 100MW / **
            </h2>
            <p className="mt-1 text-xs sm:text-sm 2xl:text-base font-medium text-zinc-600">
              Jsc (Pvt) Ltd - Client ( Ceylex Renewables (Pvt) Ltd )
            </p>
          </div>

          {/* 2x2 Grid Gallery */}
          <div className="mt-4 sm:mt-7 grid grid-cols-2 gap-2.5 sm:gap-4">
            <div className="solar-project-tile solar-project-tile-1 relative aspect-[1.45/1] sm:aspect-auto sm:h-[260px] md:h-[310px] lg:h-[360px] xl:h-[400px] 2xl:h-[430px] w-full overflow-hidden bg-zinc-100">
              <Image
                src={lak01Img}
                alt="Field engineering supervision and drilling rig operations at Lakdanavi Kotiyagala 100 MW solar site"
                fill
                loading="lazy"
                sizes="50vw"
                className="object-cover object-[50%_38%] transition-transform duration-700 hover:scale-[1.02]"
              />
            </div>

            <div className="solar-project-tile solar-project-tile-2 relative aspect-[1.45/1] sm:aspect-auto sm:h-[260px] md:h-[310px] lg:h-[360px] xl:h-[400px] 2xl:h-[430px] w-full overflow-hidden bg-zinc-100">
              <Image
                src={lak02Img}
                alt="Aligned galvanized foundation piles and steel leveling jigs at Kotiyagala 100 MW solar farm"
                fill
                loading="lazy"
                sizes="50vw"
                className="object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
              />
            </div>

            <div className="solar-project-tile solar-project-tile-3 relative aspect-[1.45/1] sm:aspect-auto sm:h-[260px] md:h-[310px] lg:h-[360px] xl:h-[400px] 2xl:h-[430px] w-full overflow-hidden bg-zinc-100">
              <Image
                src={lak03Img}
                alt="Custom steel pile alignment jig engineered for foundation concreting at Kotiyagala solar project"
                fill
                loading="lazy"
                sizes="50vw"
                className="object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
              />
            </div>

            <div className="solar-project-tile solar-project-tile-4 relative aspect-[1.45/1] sm:aspect-auto sm:h-[260px] md:h-[310px] lg:h-[360px] xl:h-[400px] 2xl:h-[430px] w-full overflow-hidden bg-zinc-100">
              <Image
                src={lak04Img}
                alt="Fabricated pile alignment frames staged with transport tractor at Lakdanavi Kotiyagala project"
                fill
                loading="lazy"
                sizes="50vw"
                className="object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
              />
            </div>
          </div>
        </div>

        {/* Project 6: Halawatha project - 1 MW */}
        <div ref={halawathaRef} className="perf-deferred-section mt-14 sm:mt-16 lg:mt-20">
          <div className="solar-project-header">
            <h2 className="text-[clamp(1.65rem,1.1rem+1.65vw,2.75rem)] font-extrabold leading-tight tracking-tight text-[#1E2A6B]">
              Halawatha project - 1 MW
            </h2>
            <p className="mt-1 text-xs sm:text-sm 2xl:text-base font-medium text-zinc-600">
              Sunray Solar (Pvt) Ltd - Client (New Royal Engineering)
            </p>
          </div>

          {/* 2 Equal Top Images + 1 Full-Width Bottom Banner */}
          <div className="mt-4 sm:mt-7 space-y-2.5 sm:space-y-4">
            <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
              <div className="solar-project-tile solar-project-tile-1 relative aspect-[1.4/1] sm:aspect-auto sm:h-[260px] md:h-[310px] lg:h-[350px] xl:h-[390px] 2xl:h-[420px] w-full overflow-hidden bg-zinc-100">
                <Image
                  src={halawatha01Img}
                  alt="Galvanized solar mounting frames and concrete pile caps at Halawatha 1 MW site"
                  fill
                  loading="lazy"
                  sizes="50vw"
                  className="object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>

              <div className="solar-project-tile solar-project-tile-2 relative aspect-[1.4/1] sm:aspect-auto sm:h-[260px] md:h-[310px] lg:h-[350px] xl:h-[390px] 2xl:h-[420px] w-full overflow-hidden bg-zinc-100">
                <Image
                  src={halawatha02Img}
                  alt="Long-span structural solar racking assembly across ground mounts at Halawatha 1 MW project"
                  fill
                  loading="lazy"
                  sizes="50vw"
                  className="object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>
            </div>

            <div className="solar-project-tile solar-project-tile-3 relative aspect-[2.3/1] sm:aspect-auto sm:h-[310px] md:h-[370px] lg:h-[430px] xl:h-[470px] 2xl:h-[510px] w-full overflow-hidden bg-zinc-100">
              <Image
                src={halawatha03Img}
                alt="Delivered PV module pallets staged beside completed mounting tables at Halawatha 1 MW solar plant"
                fill
                loading="lazy"
                sizes="(max-width: 1680px) 100vw, 1680px"
                className="object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
              />
            </div>
          </div>
        </div>

        {/* Project 7: Hiyare Project - 6 MW */}
        <div ref={hiyareRef} className="perf-deferred-section mt-14 sm:mt-16 lg:mt-20">
          <div className="solar-project-header">
            <h2 className="text-[clamp(1.65rem,1.1rem+1.65vw,2.75rem)] font-extrabold leading-tight tracking-tight text-[#1E2A6B]">
              Hiyare Project - 6 MW
            </h2>
            <p className="mt-1 text-xs sm:text-sm 2xl:text-base font-medium text-zinc-600">
              Sunray Solar (Pvt) Ltd - Client (Pan Asia power PLC)
            </p>
          </div>

          {/* 1 Top Full-Width + 2 Equal Middle + 1 Bottom Full-Width */}
          <div className="mt-4 sm:mt-7 space-y-2.5 sm:space-y-4">
            <div className="solar-project-tile solar-project-tile-1 relative aspect-[2.3/1] sm:aspect-auto sm:h-[310px] md:h-[370px] lg:h-[430px] xl:h-[470px] 2xl:h-[510px] w-full overflow-hidden bg-zinc-100">
              <Image
                src={hiyare01Img}
                alt="Completed sloped-terrain ground-mounted PV arrays at Hiyare 6 MW solar power plant"
                fill
                loading="lazy"
                sizes="(max-width: 1680px) 100vw, 1680px"
                className="object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
              />
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
              <div className="solar-project-tile solar-project-tile-2 relative aspect-[1.4/1] sm:aspect-auto sm:h-[260px] md:h-[310px] lg:h-[350px] xl:h-[390px] 2xl:h-[420px] w-full overflow-hidden bg-zinc-100">
                <Image
                  src={hiyare02Img}
                  alt="Hillside foundation concreting and galvanized mounting structures at Hiyare 6 MW project"
                  fill
                  loading="lazy"
                  sizes="50vw"
                  className="object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>

              <div className="solar-project-tile solar-project-tile-3 relative aspect-[1.4/1] sm:aspect-auto sm:h-[260px] md:h-[310px] lg:h-[350px] xl:h-[390px] 2xl:h-[420px] w-full overflow-hidden bg-zinc-100">
                <Image
                  src={hiyare03Img}
                  alt="Site engineer assembling aluminum and steel PV module racking frames at Hiyare 6 MW site"
                  fill
                  loading="lazy"
                  sizes="50vw"
                  className="object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>
            </div>

            <div className="solar-project-tile solar-project-tile-4 relative aspect-[2.3/1] sm:aspect-auto sm:h-[310px] md:h-[370px] lg:h-[430px] xl:h-[470px] 2xl:h-[510px] w-full overflow-hidden bg-zinc-100">
              <Image
                src={hiyare04Img}
                alt="Crew erecting elevated ground-mounted solar structures at Hiyare 6 MW power plant"
                fill
                loading="lazy"
                sizes="(max-width: 1680px) 100vw, 1680px"
                className="object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
              />
            </div>
          </div>
        </div>

        {/* Project 8: Kekunudura project -2.5 MW */}
        <div ref={kekunuduraRef} className="perf-deferred-section mt-14 sm:mt-16 lg:mt-20">
          <div className="solar-project-header">
            <h2 className="text-[clamp(1.65rem,1.1rem+1.65vw,2.75rem)] font-extrabold leading-tight tracking-tight text-[#1E2A6B]">
              Kekunudura project -2.5 MW
            </h2>
            <p className="mt-1 text-xs sm:text-sm 2xl:text-base font-medium text-zinc-600">
              Sunray Solar (Pvt) Ltd - Client (Hayleys PLC)
            </p>
          </div>

          {/* 1 Full-Width Banner + 2 Equal Bottom Images */}
          <div className="mt-4 sm:mt-7 space-y-2.5 sm:space-y-4">
            <div className="solar-project-tile solar-project-tile-1 relative aspect-[2.3/1] sm:aspect-auto sm:h-[310px] md:h-[370px] lg:h-[430px] xl:h-[470px] 2xl:h-[510px] w-full overflow-hidden bg-zinc-100">
              <Image
                src={kek01Img}
                alt="Concrete mixing and foundation concreting team at Kekunudura 2.5 MW solar project"
                fill
                loading="lazy"
                sizes="(max-width: 1680px) 100vw, 1680px"
                className="object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
              />
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
              <div className="solar-project-tile solar-project-tile-2 relative aspect-[1.4/1] sm:aspect-auto sm:h-[260px] md:h-[310px] lg:h-[350px] xl:h-[390px] 2xl:h-[420px] w-full overflow-hidden bg-zinc-100">
                <Image
                  src={kek02Img}
                  alt="Aligned solar foundation posts braced in leveling jigs across sloped site at Kekunudura 2.5 MW"
                  fill
                  loading="lazy"
                  sizes="50vw"
                  className="object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>

              <div className="solar-project-tile solar-project-tile-3 relative aspect-[1.4/1] sm:aspect-auto sm:h-[260px] md:h-[310px] lg:h-[350px] xl:h-[390px] 2xl:h-[420px] w-full overflow-hidden bg-zinc-100">
                <Image
                  src={kek03Img}
                  alt="On-site water bowser and electrical foundation works at Kekunudura 2.5 MW solar plant"
                  fill
                  loading="lazy"
                  sizes="50vw"
                  className="object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Project 9: Apparekka project 6.74 MW */}
        <div ref={apparekkaRef} className="perf-deferred-section mt-14 sm:mt-16 lg:mt-20">
          <div className="solar-project-header">
            <h2 className="text-[clamp(1.65rem,1.1rem+1.65vw,2.75rem)] font-extrabold leading-tight tracking-tight text-[#1E2A6B]">
              Apparekka project 6.74 MW
            </h2>
            <p className="mt-1 text-xs sm:text-sm 2xl:text-base font-medium text-zinc-600">
              Sunray Solar (Pvt) Ltd - Client (Pan Asia power PLC)
            </p>
          </div>

          <div className="mt-4 sm:mt-7 space-y-2.5 sm:space-y-4">
            {/* Row 1: Full-Width Top Banner */}
            <div className="solar-project-tile solar-project-tile-1 relative aspect-[2.3/1] sm:aspect-auto sm:h-[310px] md:h-[370px] lg:h-[430px] xl:h-[470px] 2xl:h-[510px] w-full overflow-hidden bg-zinc-100">
              <Image
                src={app01Img}
                alt="Stepped hillside steel mounting frames at Apparekka 6.74 MW solar power plant"
                fill
                loading="lazy"
                sizes="(max-width: 1680px) 100vw, 1680px"
                className="object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
              />
            </div>

            {/* Row 2: Wider Left + Narrower Right */}
            <div className="grid grid-cols-12 gap-2.5 sm:gap-4">
              <div className="solar-project-tile solar-project-tile-2 relative col-span-7 aspect-[1.85/1] sm:aspect-auto sm:h-[250px] md:h-[290px] lg:h-[335px] xl:h-[370px] 2xl:h-[400px] w-full overflow-hidden bg-zinc-100">
                <Image
                  src={app02Img}
                  alt="Structural crew installing elevated racking purlins above solar tables at Apparekka 6.74 MW"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1680px) 58vw, 980px"
                  className="object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>

              <div className="solar-project-tile solar-project-tile-3 relative col-span-5 h-full w-full overflow-hidden bg-zinc-100">
                <Image
                  src={app03Img}
                  alt="Site engineer supervising steel racking alignment at Apparekka 6.74 MW solar project"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1680px) 42vw, 700px"
                  className="object-cover object-top transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>
            </div>

            {/* Rows 3-4: 2 Stacked Left Landscape Photos + 1 Tall Right Photo */}
            <div className="grid grid-cols-12 grid-rows-2 gap-2.5 sm:gap-4">
              <div className="solar-project-tile solar-project-tile-4 relative col-span-7 col-start-1 row-start-1 aspect-[1.85/1] sm:aspect-auto sm:h-[230px] md:h-[270px] lg:h-[310px] xl:h-[345px] 2xl:h-[370px] w-full overflow-hidden bg-zinc-100">
                <Image
                  src={app05Img}
                  alt="Terraced photovoltaic arrays stepped down green valley slope at Apparekka 6.74 MW"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1680px) 58vw, 980px"
                  className="object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>

              <div className="solar-project-tile solar-project-tile-5 relative col-span-7 col-start-1 row-start-2 aspect-[1.85/1] sm:aspect-auto sm:h-[230px] md:h-[270px] lg:h-[310px] xl:h-[345px] 2xl:h-[370px] w-full overflow-hidden bg-zinc-100">
                <Image
                  src={app06Img}
                  alt="High-clearance galvanized support piers and mounted solar arrays at Apparekka 6.74 MW"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1680px) 58vw, 980px"
                  className="object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>

              <div className="solar-project-tile solar-project-tile-6 relative col-span-5 col-start-8 row-start-1 row-span-2 h-full w-full overflow-hidden bg-zinc-100">
                <Image
                  src={app04Img}
                  alt="Concrete-capped foundation posts installed across hillside terrain at Apparekka 6.74 MW"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1680px) 42vw, 700px"
                  className="object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Project 10: Tinco Project - 15 MW / 3MW */}
        <div ref={tincoRef} className="perf-deferred-section mt-14 sm:mt-16 lg:mt-20">
          <div className="solar-project-header">
            <h2 className="text-[clamp(1.65rem,1.1rem+1.65vw,2.75rem)] font-extrabold leading-tight tracking-tight text-[#1E2A6B]">
              Tinco Project - 15 MW / 3MW
            </h2>
            <p className="mt-1 text-xs sm:text-sm 2xl:text-base font-medium text-zinc-600">
              Jsc (Pvt) Ltd - Client ( Ceylex Renewables (Pvt) Ltd )
            </p>
          </div>

          <div className="mt-4 sm:mt-7 space-y-2.5 sm:space-y-4">
            {/* Top Full-Width Solar Array Banner */}
            <div className="solar-project-tile solar-project-tile-1 relative aspect-[2.3/1] sm:aspect-auto sm:h-[310px] md:h-[370px] lg:h-[430px] xl:h-[470px] 2xl:h-[510px] w-full overflow-hidden bg-zinc-100">
              <Image
                src={trinco01Img}
                alt="Ground-mounted solar tracker tables and concrete footings at Trincomalee 15 MW / 3 MW project"
                fill
                loading="lazy"
                sizes="(max-width: 1680px) 100vw, 1680px"
                className="object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
              />
            </div>

            {/* Two Equal Side-by-Side Portrait DC Cable Tray Photos */}
            <div className="mx-auto grid w-full max-w-[310px] sm:max-w-[600px] md:max-w-[700px] lg:max-w-[820px] grid-cols-2 gap-2.5 sm:gap-5">
              <div className="solar-project-tile solar-project-tile-2 relative aspect-[9/16] w-full overflow-hidden bg-zinc-100">
                <Image
                  src={trinco03Img}
                  alt="Neatly dressed positive and negative DC string cables routed along galvanized mesh tray"
                  fill
                  loading="lazy"
                  sizes="(max-width: 820px) 48vw, 400px"
                  className="object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>

              <div className="solar-project-tile solar-project-tile-3 relative aspect-[9/16] w-full overflow-hidden bg-zinc-100">
                <Image
                  src={trinco04Img}
                  alt="Dual-polarity DC feeder cabling tied cleanly on steel cable basket at Trincomalee solar site"
                  fill
                  loading="lazy"
                  sizes="(max-width: 820px) 48vw, 400px"
                  className="object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>
            </div>

            {/* Bottom Full-Width Panoramic Array View */}
            <div className="solar-project-tile solar-project-tile-4 relative aspect-[2.3/1] sm:aspect-auto sm:h-[310px] md:h-[370px] lg:h-[430px] xl:h-[470px] 2xl:h-[510px] w-full overflow-hidden bg-zinc-100">
              <Image
                src={trinco02Img}
                alt="Expansive utility-scale ground-mounted PV arrays across Trincomalee 15 MW / 3 MW solar plant"
                fill
                loading="lazy"
                sizes="(max-width: 1680px) 100vw, 1680px"
                className="object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
