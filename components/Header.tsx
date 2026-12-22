"use client";

import { useEffect, useRef, useState, type FocusEvent, type PointerEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import logoImg from "@/assets/logo.png";

const SERVICE_SUBMENU_ITEMS = [
  {
    label: "House and Commercial Building Construction",
    href: "/services/house-and-commercial-building-construction",
  },
  {
    label: "Road works",
    href: "/services/road-works",
  },
  {
    label: "Paving and Landscaping",
    href: "/services/paving-and-landscaping",
  },
  {
    label: "Steel works",
    href: "/services/steel-works",
  },
] as const;

const NAV_LINKS_AFTER_SERVICES = [
  { label: "Solar Solution", href: "/solar-solution" },
  { label: "Our projects", href: "/our-projects" },
  { label: "About us", href: "/#about" },
  { label: "Contact", href: "/#contact" },
] as const;

export default function Header() {
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const isServicesPage = pathname.startsWith("/services");

  const headerRef = useRef<HTMLElement>(null);
  const servicesItemRef = useRef<HTMLLIElement>(null);
  const servicesTriggerRef = useRef<HTMLButtonElement>(null);
  const submenuRef = useRef<HTMLUListElement>(null);
  const hoverPreviewRef = useRef(false);

  const [isWide, setIsWide] = useState(false);
  const [servicesExpanded, setServicesExpanded] = useState(false);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const syncHeight = () => {
      document.documentElement.style.setProperty(
        "--header-h",
        `${header.offsetHeight}px`
      );
    };

    syncHeight();

    const observer = new ResizeObserver(syncHeight);
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const submenu = submenuRef.current;
    const trigger = servicesTriggerRef.current;
    if (!submenu || !trigger) return;

    const mediaQuery = window.matchMedia("(min-width: 1024px)");

    const syncLayout = () => {
      const wide = mediaQuery.matches;
      setIsWide(wide);
      hoverPreviewRef.current = false;

      if (wide) {
        submenu.setAttribute("popover", "auto");
        submenu.hidden = false;
        setServicesExpanded(submenu.matches(":popover-open"));
      } else {
        submenu.removeAttribute("popover");
        submenu.style.top = "";
        submenu.style.left = "";
        submenu.hidden = true;
        setServicesExpanded(false);
      }
    };

    const handleToggle = (event: Event) => {
      if (!mediaQuery.matches) return;
      const toggleEvent = event as ToggleEvent;
      const isOpen = toggleEvent.newState === "open";
      setServicesExpanded(isOpen);

      if (!isOpen) {
        hoverPreviewRef.current = false;
        return;
      }

      if (!CSS.supports("position-area", "block-end")) {
        const triggerRect = trigger.getBoundingClientRect();
        const menuRect = submenu.getBoundingClientRect();
        const top = triggerRect.bottom + 12;
        const left = Math.min(
          Math.max(8, triggerRect.left),
          Math.max(8, window.innerWidth - menuRect.width - 8)
        );
        submenu.style.top = `${top}px`;
        submenu.style.left = `${left}px`;
      }
    };

    syncLayout();
    mediaQuery.addEventListener("change", syncLayout);
    submenu.addEventListener("toggle", handleToggle);

    return () => {
      mediaQuery.removeEventListener("change", syncLayout);
      submenu.removeEventListener("toggle", handleToggle);
    };
  }, []);

  const closeMobileMenu = () => {
    const menu = document.getElementById("primary-nav-menu");
    if (menu && "hidePopover" in menu && typeof menu.hidePopover === "function") {
      try {
        if (menu.matches(":popover-open")) {
          menu.hidePopover();
        }
      } catch {
        // Ignore if popover API is unavailable or already closed
      }
    }
  };

  const closeServicesPopover = () => {
    const submenu = submenuRef.current;
    if (!submenu) return;
    if (isWide) {
      if ("hidePopover" in submenu && typeof submenu.hidePopover === "function") {
        try {
          if (submenu.matches(":popover-open")) {
            submenu.hidePopover();
          }
        } catch {
          // Ignore if already closed
        }
      }
      hoverPreviewRef.current = false;
    } else {
      submenu.hidden = true;
      setServicesExpanded(false);
      closeMobileMenu();
    }
  };

  const handleServicesPointerEnter = (event: PointerEvent<HTMLLIElement>) => {
    if (!isWide || event.pointerType === "touch") return;
    if (!window.matchMedia("(hover: hover)").matches) return;
    const submenu = submenuRef.current;
    const trigger = servicesTriggerRef.current;
    if (!submenu || !trigger) return;

    if ("showPopover" in submenu && typeof submenu.showPopover === "function") {
      try {
        if (!submenu.matches(":popover-open")) {
          const show = submenu.showPopover as (options?: {
            source?: HTMLElement;
          }) => void;
          show.call(submenu, { source: trigger });
        }
        hoverPreviewRef.current = true;
      } catch {
        // Ignore if popover API is unavailable
      }
    }
  };

  const handleServicesPointerLeave = () => {
    if (!isWide || !hoverPreviewRef.current) return;
    const submenu = submenuRef.current;
    hoverPreviewRef.current = false;
    if (submenu && "hidePopover" in submenu && typeof submenu.hidePopover === "function") {
      try {
        if (submenu.matches(":popover-open")) {
          submenu.hidePopover();
        }
      } catch {
        // Ignore if already closed
      }
    }
  };

  const handleServicesBlur = (event: FocusEvent<HTMLLIElement>) => {
    if (!isWide) return;
    const related = event.relatedTarget;
    if (related && servicesItemRef.current && !servicesItemRef.current.contains(related)) {
      closeServicesPopover();
    }
  };

  const handleServicesClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    const submenu = submenuRef.current;
    if (!submenu) return;

    if (isWide) {
      if (hoverPreviewRef.current) {
        hoverPreviewRef.current = false;
        event.preventDefault();
      }
      return;
    }

    event.preventDefault();
    const nextOpen = submenu.hidden;
    submenu.hidden = !nextOpen;
    setServicesExpanded(nextOpen);
  };

  return (
    <header ref={headerRef} className="sticky top-0 z-40 shrink-0 w-full bg-white">
      {/* Top Brand & Contact Strip */}
      <div className="mx-auto w-full max-w-[1680px] px-3.5 sm:px-6 lg:px-12 2xl:px-16 pt-2 pb-1.5 sm:pt-3 sm:pb-2.5 2xl:pt-4 2xl:pb-3">
        <div className="flex items-center justify-between gap-2 sm:gap-4">
          {/* Logo & Company Name */}
          <Link
            href="/"
            className="flex min-w-0 items-center gap-2 sm:gap-2.5 2xl:gap-3.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E2A6B] rounded-lg"
          >
            <Image
              src={logoImg}
              alt="JSC Jayasooriya Suppliers & Constructions logo"
              width={64}
              height={64}
              sizes="(min-width: 1536px) 64px, (min-width: 640px) 56px, 36px"
              loading="eager"
              className="h-9 w-auto sm:h-14 2xl:h-16 shrink-0 object-contain"
            />
            <div className="flex min-w-0 flex-col">
              <span className="text-lg sm:text-[1.85rem] 2xl:text-[2.15rem] font-extrabold leading-none tracking-wide text-[#1E2A6B]">
                JSC
              </span>
              <span className="mt-0.5 sm:mt-1 text-[6.5px] sm:text-[10px] 2xl:text-[11px] font-bold leading-tight tracking-[0.03em] text-zinc-900 uppercase">
                JAYASOORIYA SUPPLIERS &amp; CONSTRUCTIONS(PVT) LTD
              </span>
            </div>
          </Link>

          {/* Tagline, Address & Phone */}
          <div className="flex shrink-0 items-center gap-4 sm:gap-6 lg:ml-auto">
            <div className="hidden md:flex flex-col text-left">
              <p className="text-base lg:text-[1.15rem] 2xl:text-[1.35rem] font-bold leading-snug text-zinc-950">
                Building Trust,{" "}
                <span className="text-[#243478]">Solar solution</span>
              </p>
              <p className="text-[11px] lg:text-xs 2xl:text-[13px] font-semibold text-zinc-800">
                68/1/B Kiripattiya Road Ihala Bomiriya Kaduwela
              </p>
            </div>

            <a
              href="tel:+94777386817"
              className="inline-flex items-center gap-1.5 sm:gap-2 md:border-l md:border-zinc-200 md:pl-6 2xl:pl-8 text-xs sm:text-lg lg:text-[1.18rem] 2xl:text-[1.38rem] font-bold text-zinc-950 whitespace-nowrap hover:text-[#1E2A6B] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E2A6B] rounded-md"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4 sm:h-6 sm:w-6 shrink-0"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              <span>+94 77 738 6817</span>
            </a>
          </div>
        </div>
      </div>

      {/* Navigation Pill & CTA Button Row */}
      <div className="mx-auto w-full max-w-[1680px] px-3.5 sm:px-6 lg:px-12 2xl:px-16 pb-2.5 sm:pb-3 2xl:pb-4">
        <div className="flex items-center justify-between gap-2.5 sm:gap-4 2xl:gap-5">
          <div className="flex-1 rounded-2xl bg-[#EFEFEF] px-3 sm:px-8 lg:px-10 2xl:px-12 py-2 sm:py-2.5 lg:py-3.5 2xl:py-4">
            <nav aria-label="Primary" className="flex items-center">
              <button
                type="button"
                popoverTarget="primary-nav-menu"
                popoverTargetAction="toggle"
                aria-controls="primary-nav-menu"
                className="jsc-menu-button lg:hidden inline-flex items-center gap-2 rounded-xl px-3 py-1.5 text-sm font-semibold text-zinc-900 hover:bg-zinc-200/80 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E2A6B]"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                >
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </svg>
                <span>Menu</span>
              </button>

              <ul
                id="primary-nav-menu"
                popover="auto"
                className="jsc-nav-list text-sm lg:text-[15px] 2xl:text-base font-medium text-zinc-900"
              >
                <li>
                  <Link
                    href="/"
                    aria-current={isHomePage ? "page" : undefined}
                    onClick={closeMobileMenu}
                    className={`block rounded-lg px-3 py-2 lg:px-0.5 lg:py-1 transition-colors hover:text-[#1E2A6B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E2A6B] ${
                      isHomePage
                        ? "font-semibold text-[#1E2A6B] underline decoration-[#F7BC52] decoration-2 underline-offset-[6px]"
                        : "text-zinc-900"
                    }`}
                  >
                    Home
                  </Link>
                </li>

                <li
                  ref={servicesItemRef}
                  className="nav-dropdown"
                  onPointerEnter={handleServicesPointerEnter}
                  onPointerLeave={handleServicesPointerLeave}
                  onBlur={handleServicesBlur}
                >
                  <button
                    ref={servicesTriggerRef}
                    type="button"
                    aria-expanded={servicesExpanded}
                    aria-controls="services-submenu"
                    popoverTarget="services-submenu"
                    onClick={handleServicesClick}
                    className={`jsc-services-trigger flex w-full items-center justify-between gap-1.5 rounded-lg px-3 py-2 lg:w-auto lg:px-0.5 lg:py-1 text-left transition-colors hover:text-[#1E2A6B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E2A6B] ${
                      isServicesPage
                        ? "font-semibold text-[#1E2A6B] underline decoration-[#F7BC52] decoration-2 underline-offset-[6px]"
                        : "font-medium text-zinc-900"
                    }`}
                  >
                    <span>Services</span>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      className={`h-4 w-4 shrink-0 transition-transform duration-150 ${
                        servicesExpanded ? "rotate-180" : ""
                      }`}
                    >
                      <path
                        fillRule="evenodd"
                        d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.168l3.71-3.938a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </button>

                  <ul
                    id="services-submenu"
                    ref={submenuRef}
                    className="jsc-dropdown-list pl-3 lg:pl-4 text-sm lg:text-[15px] 2xl:text-base font-medium text-zinc-950"
                  >
                    {SERVICE_SUBMENU_ITEMS.map((subItem) => {
                      const isSubActive = pathname === subItem.href;
                      return (
                        <li key={subItem.label}>
                          <Link
                            href={subItem.href}
                            aria-current={isSubActive ? "page" : undefined}
                            onClick={closeServicesPopover}
                            className={`block rounded-xl px-3 py-2.5 transition-colors hover:bg-black/[0.05] hover:text-[#1E2A6B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E2A6B] ${
                              isSubActive
                                ? "font-semibold text-[#1E2A6B] bg-black/[0.04]"
                                : "text-zinc-950"
                            }`}
                          >
                            {subItem.label}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </li>

                {NAV_LINKS_AFTER_SERVICES.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={isActive ? "page" : undefined}
                        onClick={closeMobileMenu}
                        className={`block rounded-lg px-3 py-2 lg:px-0.5 lg:py-1 transition-colors hover:text-[#1E2A6B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E2A6B] ${
                          isActive
                            ? "font-semibold text-[#1E2A6B] underline decoration-[#F7BC52] decoration-2 underline-offset-[6px]"
                            : "text-zinc-900"
                        }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          <Link
            href="/#contact"
            className="shrink-0 whitespace-nowrap inline-flex items-center justify-center rounded-2xl bg-[#F7BC52] px-4 sm:px-8 2xl:px-10 py-2.5 sm:py-3.5 lg:py-4 2xl:py-[18px] text-xs sm:text-sm lg:text-[15px] 2xl:text-base font-bold text-zinc-950 transition-colors hover:bg-[#EEA933] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E2A6B]"
          >
            Discusses Project
          </Link>
        </div>
      </div>
    </header>
  );
}
