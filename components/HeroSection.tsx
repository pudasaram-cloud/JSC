import Image from "next/image";
import home1Img from "@/assets/home1.png";
import home2Img from "@/assets/home2.png";

export default function HeroSection() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="stage-layer-hero relative flex h-full min-h-[420px] md:min-h-[500px] w-full flex-col overflow-hidden bg-white"
    >
      {/* Left Diagonal Layer: Modern House & Solar (slides in from left, reverses left on scroll) */}
      <div className="hero-scroll-left-exit absolute inset-0">
        <div className="hero-left-clip hero-enter-left absolute inset-0 overflow-hidden">
          <Image
            src={home1Img}
            alt="Modern architectural residence with rooftop solar panels built by JSC"
            fill
            fetchPriority="high"
            loading="eager"
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/40 to-black/15 md:bg-gradient-to-r md:from-black/60 md:via-black/25 md:to-transparent"
          />
        </div>
      </div>

      {/* Right Diagonal Layer: Construction Engineers (slides in from right, reverses right on scroll) */}
      <div className="hero-scroll-right-exit absolute inset-0">
        <div className="hero-right-clip hero-enter-right absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 top-[42%] sm:top-[38%] md:top-0 md:left-[32%]">
            <Image
              src={home2Img}
              alt="JSC civil engineers in safety helmets reviewing site construction plans"
              fill
              loading="eager"
              sizes="(min-width: 768px) 68vw, 100vw"
              className="object-cover object-[50%_0%] md:object-[56%_6%]"
            />
          </div>
        </div>
      </div>

      {/* Hero Copy */}
      <div className="relative z-10 mx-auto flex h-full w-full max-w-[1680px] items-start pt-5 pb-40 sm:pt-6 md:items-center md:py-12 px-4 sm:px-6 lg:px-12 2xl:px-16">
        <div className="hero-scroll-text-exit max-w-3xl">
          <h1
            id="hero-heading"
            className="text-[clamp(1.85rem,1.15rem+2.5vw,4.15rem)] font-extrabold leading-[1.08] tracking-tight text-white drop-shadow-sm"
          >
            <span className="hero-text-line-1 block">Building Excellence</span>
            <span className="hero-text-line-2 block">
              Through{" "}
              <span className="text-[#F7B543]">Quality &amp; Trust</span>
            </span>
          </h1>

          <p className="hero-text-body mt-4 sm:mt-5 2xl:mt-6 max-w-[clamp(22rem,20vw+14rem,36rem)] text-[clamp(0.8125rem,0.74rem+0.36vw,1.2rem)] leading-relaxed text-zinc-100 drop-shadow-xs">
            At Jayasooriya Suppliers &amp; Constructions, we deliver quality
            materials and reliable construction solutions, building lasting
            relationships through trust, excellence, and commitment.
          </p>
        </div>
      </div>
    </section>
  );
}
