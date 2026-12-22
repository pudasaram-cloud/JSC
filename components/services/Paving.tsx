"use client";

import { useEffect, useRef } from "react";
import Image, { type StaticImageData } from "next/image";
import uniImg from "@/assets/paving/uni.jpg";
import smoothCobbelImg from "@/assets/paving/smooth-cobbel.jpg";
import diamondImg from "@/assets/paving/diamond.jpg";
import carParkImg from "@/assets/paving/car-park.jpg";
import ware01Img from "@/assets/paving/ware01.jpg";
import homegar1Img from "@/assets/paving/homegar1.jpg";
import ware02Img from "@/assets/paving/ware02.jpg";
import gar01Img from "@/assets/paving/gar01.jpg";
import gar02Img from "@/assets/paving/gar02.jpg";
import homegar02Img from "@/assets/paving/homegar02.jpg";
import gar03Img from "@/assets/paving/gar03.jpg";

interface PavingSamplePhoto {
  src: StaticImageData;
  alt: string;
}

interface WarehousePhoto extends PavingSamplePhoto {
  delayClass: string;
}

interface GardenChevronPanel extends PavingSamplePhoto {
  clipClass: string;
  motionClass: string;
  sliceClass: string;
  objectPosClass: string;
}

const PAVING_SAMPLES: readonly PavingSamplePhoto[] = [
  {
    src: uniImg,
    alt: "Red and grey interlocking zig-zag concrete paving blocks",
  },
  {
    src: smoothCobbelImg,
    alt: "Smooth rectangular concrete cobble pavers in grey, terracotta, and charcoal",
  },
  {
    src: diamondImg,
    alt: "Hexagonal terracotta and grey interlocking paving stones",
  },
];

const WAREHOUSE_PARKING_PHOTOS: readonly WarehousePhoto[] = [
  {
    src: carParkImg,
    alt: "Commercial vehicle parking bays with marked interlock concrete paving",
    delayClass: "paving-warehouse-card-1",
  },
  {
    src: ware01Img,
    alt: "Heavy-duty warehouse loading bay paved with grey interlocking blocks",
    delayClass: "paving-warehouse-card-2",
  },
  {
    src: homegar1Img,
    alt: "Residential driveway and stone steps finished with bordered concrete pavers",
    delayClass: "paving-warehouse-card-3",
  },
  {
    src: ware02Img,
    alt: "Commercial facility forecourt and roundabout with patterned interlock paving",
    delayClass: "paving-warehouse-card-4",
  },
];

const GARDEN_CHEVRON_PANELS: readonly GardenChevronPanel[] = [
  {
    src: gar01Img,
    alt: "Garden walkway paved with stone slabs and lush turf borders",
    clipClass: "garden-clip-1",
    motionClass: "paving-garden-up paving-garden-p1",
    sliceClass: "left-0 w-[36%]",
    objectPosClass: "object-[40%_65%]",
  },
  {
    src: gar02Img,
    alt: "Checkerboard concrete paver and grass patio design",
    clipClass: "garden-clip-2",
    motionClass: "paving-garden-down paving-garden-p2",
    sliceClass: "left-[13.5%] w-[46.5%]",
    objectPosClass: "object-[50%_75%]",
  },
  {
    src: homegar02Img,
    alt: "Clean stone terrace edged with dark charcoal cobble pavers and lawn",
    clipClass: "garden-clip-3",
    motionClass: "paving-garden-up paving-garden-p3",
    sliceClass: "left-[37.5%] w-[46.5%]",
    objectPosClass: "object-[50%_60%]",
  },
  {
    src: gar03Img,
    alt: "Circular garden paving feature with decorative stone spheres and dark gravel",
    clipClass: "garden-clip-4",
    motionClass: "paving-garden-down paving-garden-p4",
    sliceClass: "left-[61.5%] right-0",
    objectPosClass: "object-[50%_42%]",
  },
];

export default function Paving() {
  const sectionRef = useRef<HTMLElement>(null);
  const warehouseRef = useRef<HTMLDivElement>(null);
  const gardenRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const warehouseBlock = warehouseRef.current;
    const gardenBlock = gardenRef.current;
    if (!section || !warehouseBlock || !gardenBlock) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    section.classList.add("service-gallery-ready");
    warehouseBlock.classList.add("paving-warehouse-ready");
    gardenBlock.classList.add("paving-garden-ready");

    const frame = window.requestAnimationFrame(() => {
      section.classList.add("is-visible");
    });

    const warehouseObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            warehouseBlock.classList.add("is-visible");
          } else {
            warehouseBlock.classList.remove("is-visible");
          }
        }
      },
      { threshold: 0.16 }
    );

    const gardenObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            gardenBlock.classList.add("is-visible");
          } else {
            gardenBlock.classList.remove("is-visible");
          }
        }
      },
      { threshold: 0.16 }
    );

    warehouseObserver.observe(warehouseBlock);
    gardenObserver.observe(gardenBlock);

    return () => {
      window.cancelAnimationFrame(frame);
      warehouseObserver.disconnect();
      gardenObserver.disconnect();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="paving-page-heading"
      className="w-full overflow-x-clip bg-white pt-6 pb-12 sm:pt-8 sm:pb-16 lg:pt-10 lg:pb-20"
    >
      <div className="mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-12 2xl:px-16">
        {/* Page Heading */}
        <div className="service-gallery-heading">
          <h1
            id="paving-page-heading"
            className="text-[clamp(1.35rem,0.95rem+1.45vw,2.45rem)] font-extrabold uppercase tracking-tight text-zinc-950"
          >
            Paving and Landscaping
          </h1>
          <p className="mt-1 text-xs sm:text-sm 2xl:text-base font-medium text-zinc-600">
            Transforming Outdoor Spaces with Beauty and Creativity.
          </p>
        </div>

        {/* Top 3-Image Paver Showcase Row (matching HouseBuildingConstruction size) */}
        <div className="mt-6 sm:mt-8 grid grid-cols-1 gap-1.5 sm:grid-cols-3">
          {PAVING_SAMPLES.map((photo, index) => (
            <div
              key={photo.alt}
              className="service-gallery-item group relative aspect-[4/3] w-full overflow-hidden bg-zinc-100"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                loading={index === 0 ? "eager" : "lazy"}
                fetchPriority={index === 0 ? "high" : undefined}
                sizes="(min-width: 640px) 33vw, 100vw"
                className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </div>
          ))}
        </div>

        {/* Reduced-Height Wide Interlock Paving Banner */}
        <div className="service-gallery-item relative mt-1.5 h-[220px] sm:h-[260px] lg:h-[300px] 2xl:h-[350px] w-full overflow-hidden bg-zinc-200">
          <Image
            src={carParkImg}
            alt="Large-scale interlock block paving installation for commercial parking and walkways"
            fill
            loading="lazy"
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-black/10"
          />

          <div className="relative z-10 flex h-full w-full flex-col justify-end p-5 sm:p-8 lg:p-10">
            <h2 className="text-[clamp(1.35rem,1rem+1.15vw,2.15rem)] font-extrabold tracking-tight text-white drop-shadow-sm">
              Interlock Paving
            </h2>
            <p className="mt-1 max-w-2xl text-xs sm:text-sm 2xl:text-base font-medium text-zinc-100 drop-shadow-xs">
              Durable, Stylish &amp; High-Quality Interlock Paving Solutions for
              Every Space.
            </p>
          </div>
        </div>

        {/* Warehouse & Car Parking Section */}
        <div ref={warehouseRef} className="mt-12 sm:mt-16 lg:mt-20">
          <h2 className="paving-warehouse-heading text-[clamp(1.35rem,1rem+1.15vw,2.1rem)] font-extrabold tracking-tight text-zinc-950">
            Warehouse &amp; Car Parking
          </h2>

          <p className="paving-warehouse-copy mx-auto mt-6 sm:mt-8 max-w-5xl text-center text-xs sm:text-sm 2xl:text-base leading-relaxed text-zinc-700">
            We specialize in providing high-quality interlock paving solutions
            for warehouse facilities, commercial spaces, and vehicle parking
            areas. Our paving work is carefully designed and installed to ensure
            excellent durability, strength, and stability, making it suitable
            for both light and heavy vehicle traffic. Using quality paving
            materials and proper ground preparation, we create strong,
            well-organized surfaces that can withstand daily usage and demanding
            conditions. Our solutions also enhance drainage, improve
            accessibility, and provide a clean, professional appearance to
            outdoor spaces. From large warehouse yards to commercial and private
            parking areas, we focus on delivering reliable, long-lasting paving
            solutions with a high-quality finish.
          </p>

          <div className="mt-8 sm:mt-10 grid grid-cols-1 gap-1.5 sm:grid-cols-2 lg:grid-cols-4">
            {WAREHOUSE_PARKING_PHOTOS.map((photo) => (
              <div
                key={photo.alt}
                className={`paving-warehouse-card ${photo.delayClass} group relative h-[220px] sm:h-[240px] lg:h-[235px] 2xl:h-[285px] w-full overflow-hidden bg-zinc-100`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  loading="lazy"
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Garden & Outdoor Paving Solutions Chevron Collage (Full Width) */}
      <div ref={gardenRef} className="mt-14 sm:mt-16 lg:mt-20 w-full">
        <div className="paving-garden-heading mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-12 2xl:px-16">
          <h2 className="text-[clamp(1.35rem,1rem+1.35vw,2.35rem)] font-extrabold uppercase leading-[1.12] tracking-tight text-zinc-950">
            Garden &amp; Outdoor
            <br />
            Paving Solutions
          </h2>
          <p className="mt-2 text-xs sm:text-sm 2xl:text-base font-medium text-zinc-600">
            Enhancing Outdoor Spaces with Beautiful and Durable Paving Designs.
          </p>
        </div>

        {/* 4-Triangle Up-and-Down Chevron Collage (Full Viewport Width) */}
        <div className="relative mt-6 sm:mt-8 h-[175px] sm:h-[235px] md:h-[280px] lg:h-[330px] 2xl:h-[400px] w-full overflow-hidden bg-white">
          {GARDEN_CHEVRON_PANELS.map((panel) => (
            <div
              key={panel.alt}
              className={`paving-garden-panel ${panel.motionClass} ${panel.clipClass} group absolute inset-0 overflow-hidden`}
            >
              <div className={`absolute inset-y-0 ${panel.sliceClass}`}>
                <Image
                  src={panel.src}
                  alt={panel.alt}
                  fill
                  loading="lazy"
                  sizes="(min-width: 768px) 46vw, 50vw"
                  className={`object-cover ${panel.objectPosClass} transition-transform duration-500 ease-out group-hover:scale-105`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
