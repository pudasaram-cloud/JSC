import Image from "next/image";
import about1Img from "@/assets/about1.jpeg";

export default function AboutSection() {
  return (
    <section
      aria-labelledby="about-heading"
      className="stage-layer-about z-20 flex h-full w-full items-center overflow-x-clip py-3 sm:py-10"
    >
      <div className="mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-12 2xl:px-16">
        <div className="grid gap-4 sm:gap-10 lg:grid-cols-12 lg:items-center lg:gap-12 2xl:gap-16">
          {/* Left Copy Column */}
          <div className="about-scroll-text lg:col-span-5">
            <h2
              id="about-heading"
              className="text-[clamp(1.5rem,1.25rem+1.7vw,3.35rem)] font-extrabold tracking-tight text-zinc-950"
            >
              About us
            </h2>

            <p className="mt-2.5 sm:mt-5 2xl:mt-6 max-w-[clamp(22rem,20vw+12rem,34rem)] text-[clamp(0.8125rem,0.74rem+0.36vw,1.1875rem)] leading-snug sm:leading-relaxed text-zinc-600">
              Jayasooriya Suppliers &amp; Constructions is dedicated to
              providing quality construction materials and reliable building
              solutions. With a commitment to excellence, trust, and customer
              satisfaction, we strive to deliver the best in every project and
              build lasting relationships with our customers.
            </p>
          </div>

          {/* Right Image + Overlapping Navy Card */}
          <div className="relative lg:col-span-7">
            <div className="about-scroll-image relative overflow-hidden rounded-2xl shadow-lg aspect-[16/8.5] sm:aspect-[16/9] w-full">
              <Image
                src={about1Img}
                alt="Large-scale commercial structural construction site with tower crane at sunset"
                fill
                loading="lazy"
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover object-center"
              />
            </div>

            <div className="about-scroll-badge relative z-10 -mt-6 sm:mt-0 ml-3 sm:ml-0 mr-auto w-[min(100%-1.5rem,16rem)] rounded-2xl bg-[#1D356B] px-5 py-3.5 shadow-xl sm:absolute sm:-bottom-12 sm:-left-12 2xl:-bottom-14 2xl:-left-14 sm:w-[clamp(18rem,12vw+10rem,25rem)] sm:px-8 sm:py-9 2xl:px-10 2xl:py-11">
              <p className="text-[clamp(1rem,0.9rem+0.8vw,1.85rem)] font-bold leading-snug text-white">
                Building Trust,
                <br />
                Solar solution
              </p>
              <div
                aria-hidden="true"
                className="mt-2.5 sm:mt-5 2xl:mt-6 h-1.5 w-24 sm:w-36 2xl:w-44 rounded-full bg-[#F7B543]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
