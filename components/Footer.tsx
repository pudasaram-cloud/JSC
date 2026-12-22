import Image from "next/image";
import Link from "next/link";
import logoImg from "@/assets/logo.png";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "About us", href: "/#about" },
  { label: "Our projects", href: "/our-projects" },
  { label: "Contact us", href: "/#contact" },
] as const;

const SERVICE_LINKS = [
  {
    label: "Construction",
    href: "/services/house-and-commercial-building-construction",
  },
  { label: "Material supply", href: "/#services" },
  { label: "Project planning", href: "/#services" },
  { label: "Request a quote", href: "/#contact" },
] as const;

export default function Footer() {
  return (
    <footer
      aria-label="Site footer"
      className="relative w-full bg-white"
    >
      {/* Mobile / Tablet White Top Brand Card (integrated into diagonal cutout on lg+) */}
      <div className="bg-white px-4 sm:px-6 pt-6 pb-8 lg:hidden">
        <div className="mx-auto max-w-[1680px]">
          <div className="flex items-center gap-3">
            <Image
              src={logoImg}
              alt="JSC Jayasooriya Suppliers & Constructions logo"
              width={56}
              height={56}
              sizes="56px"
              loading="lazy"
              className="h-14 w-auto shrink-0 object-contain"
            />
            <div>
              <p className="text-3xl font-extrabold leading-none tracking-wide text-[#1E356B]">
                JSC
              </p>
              <p className="mt-1 text-[9px] sm:text-[10px] font-bold tracking-[0.04em] text-zinc-950 uppercase">
                JAYASOORIYA SUPPLIERS &amp; CONSTRUCTIONS(PVT) LTD
              </p>
            </div>
          </div>

          <div className="mt-4 border-t border-zinc-200 pt-4">
            <p className="text-lg font-bold text-zinc-950">
              Building Trust,{" "}
              <span className="text-[#1E356B]">Solar solution</span>
            </p>
            <p className="mt-0.5 text-xs font-semibold text-zinc-600">
              68/1/B Kiripattiya Road Ihala Bomiriya Kaduwela
            </p>
            <a
              href="tel:+94777386817"
              className="mt-3 inline-flex items-center gap-2 text-lg font-extrabold text-zinc-950 hover:text-[#1E356B] transition-colors"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5 text-[#F7B543]"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              <span>+94 77 738 6817</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navy Footer Body with Desktop Diagonal White Cutout */}
      <div className="relative bg-[#1B356B] lg:bg-white">
        <div
          aria-hidden="true"
          className="footer-navy-shape hidden lg:block absolute inset-0 bg-[#1B356B]"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-12 2xl:px-16 pt-10 pb-8 lg:pt-12 2xl:pt-14">
          {/* Upper Row: Left Navy Intro + Desktop Right White Cutout Brand Info */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5 xl:col-span-6 lg:pr-10">
              <h2 className="text-[clamp(1.6rem,1.25rem+1.1vw,2.35rem)] font-bold tracking-tight text-white">
                Building with{" "}
                <span className="text-[#F7B543]">confidence</span>.
              </h2>
              <p className="mt-4 max-w-md text-sm 2xl:text-base leading-relaxed text-slate-300">
                Jayasooriya Suppliers &amp; Constructions (Pvt) Ltd brings your
                projects to life with construction services and reliable
                material supply.
              </p>
            </div>

            {/* Desktop White Cutout Brand Block */}
            <div className="hidden lg:flex lg:col-span-7 xl:col-span-6 lg:justify-end">
              <div className="w-full max-w-[440px] xl:max-w-[520px] 2xl:max-w-[590px] lg:-mt-9 2xl:-mt-10 pl-8 xl:pl-10">
                <div className="flex items-center gap-3 2xl:gap-4">
                  <Image
                    src={logoImg}
                    alt="JSC Jayasooriya Suppliers & Constructions logo"
                    width={112}
                    height={112}
                    sizes="(min-width: 1536px) 112px, (min-width: 1280px) 96px, 80px"
                    loading="lazy"
                    className="h-20 xl:h-24 2xl:h-28 w-auto shrink-0 object-contain"
                  />
                  <div>
                    <p className="text-5xl xl:text-6xl 2xl:text-[4.25rem] font-extrabold leading-none tracking-wide text-[#1E356B]">
                      JSC
                    </p>
                    <p className="mt-1 text-[9.5px] xl:text-[10.5px] 2xl:text-[11.5px] font-bold tracking-[0.04em] text-zinc-950 uppercase whitespace-nowrap">
                      JAYASOORIYA SUPPLIERS &amp; CONSTRUCTIONS(PVT) LTD
                    </p>
                  </div>
                </div>

                <div className="mt-3 border-t border-zinc-200 pt-3 2xl:pt-4">
                  <p className="text-xl xl:text-[1.4rem] 2xl:text-[1.6rem] font-bold leading-snug text-zinc-950">
                    Building Trust,{" "}
                    <span className="text-[#1E356B]">Solar solution</span>
                  </p>
                  <p className="text-[11px] xl:text-xs 2xl:text-[13px] font-semibold text-zinc-600">
                    68/1/B Kiripattiya Road Ihala Bomiriya Kaduwela
                  </p>
                  <a
                    href="tel:+94777386817"
                    className="mt-2.5 inline-flex items-center gap-2 text-xl xl:text-2xl 2xl:text-[1.75rem] font-extrabold text-zinc-950 hover:text-[#1E356B] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E356B] rounded-sm"
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-5 w-5 xl:h-6 xl:w-6 text-[#F7B543]"
                    >
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                    <span>+94 77 738 6817</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Lower Row: Quick Links, Our Services & Social Connect */}
          <div className="mt-10 lg:mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-12">
            <div className="lg:col-span-2">
              <h3 className="text-sm 2xl:text-base font-bold text-white">
                Quick links
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm 2xl:text-[15px] text-slate-300">
                {QUICK_LINKS.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F7B543] rounded-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h3 className="text-sm 2xl:text-base font-bold text-white">
                Our services
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm 2xl:text-[15px] text-slate-300">
                {SERVICE_LINKS.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F7B543] rounded-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="sm:col-span-2 lg:col-span-7 flex lg:justify-end">
              <div className="w-full lg:max-w-[440px] xl:max-w-[520px] 2xl:max-w-[590px] lg:pl-8 xl:pl-10">
                <h3 className="text-sm 2xl:text-base font-bold text-white">
                  Connect with us
                </h3>
                <p className="mt-2.5 text-sm 2xl:text-[15px] text-slate-300">
                  Follow our latest projects and updates.
                </p>

                <div className="mt-4 flex items-center gap-3">
                  <Link
                    href="/#contact"
                    aria-label="Facebook"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/5 text-white transition-colors hover:border-[#F7B543] hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7B543]"
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="h-4 w-4"
                    >
                      <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H7.6v3h2.7v8h3.2z" />
                    </svg>
                  </Link>

                  <Link
                    href="/#contact"
                    aria-label="Instagram"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/5 text-white transition-colors hover:border-[#F7B543] hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7B543]"
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-4 w-4"
                    >
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                    </svg>
                  </Link>

                  <Link
                    href="/#contact"
                    aria-label="LinkedIn"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/5 text-white transition-colors hover:border-[#F7B543] hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7B543]"
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="h-4 w-4"
                    >
                      <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.21 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
                    </svg>
                  </Link>

                  <Link
                    href="/#contact"
                    aria-label="YouTube"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/5 text-white transition-colors hover:border-[#F7B543] hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7B543]"
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="h-4 w-4"
                    >
                      <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.75 12 4.75 12 4.75s-5.93 0-7.64.49a2.75 2.75 0 0 0-1.94 1.95A28.7 28.7 0 0 0 2 12a28.7 28.7 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.95c1.71.49 7.64.49 7.64.49s5.93 0 7.64-.49a2.75 2.75 0 0 0 1.94-1.95A28.7 28.7 0 0 0 22 12a28.7 28.7 0 0 0-.42-4.81ZM10 15.11V8.89L15.4 12 10 15.11Z" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Legal Bar */}
          <div className="mt-10 border-t border-white/15 pt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-slate-300/80">
            <p>
              &copy; 2026 Jayasooriya Suppliers &amp; Constructions (Pvt) Ltd.
              All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link
                href="/#contact"
                className="transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F7B543] rounded-sm"
              >
                Privacy policy
              </Link>
              <Link
                href="/#contact"
                className="transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F7B543] rounded-sm"
              >
                Terms of use
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
