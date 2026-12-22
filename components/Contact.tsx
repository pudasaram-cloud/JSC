"use client";

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type SyntheticEvent,
} from "react";

const WHATSAPP_NUMBER = "94777386817";

const SERVICE_OPTIONS = [
  "House and Commercial Building Construction",
  "Road Works",
  "Paving and Landscaping",
  "Steel Works",
  "Solar Energy Solutions",
  "Material Supply & Project Planning",
] as const;

type FormControl = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

function syncFieldAccessibility(
  control: FormControl,
  forceTouchState = false
) {
  const errorId = control.dataset.error;
  const usesNativeUserInvalid =
    typeof CSS !== "undefined" &&
    CSS.supports("selector(:user-invalid)");

  if (forceTouchState && !usesNativeUserInvalid) {
    const valid = control.validity.valid;
    control.classList.toggle("user-invalid-fallback", !valid);
    control.classList.toggle("user-valid-fallback", valid);
  }

  const isInvalid = usesNativeUserInvalid
    ? control.matches(":user-invalid")
    : control.classList.contains("user-invalid-fallback");

  control.setAttribute("aria-invalid", isInvalid ? "true" : "false");

  if (!errorId) return;

  const existingIds = (control.getAttribute("aria-describedby") || "")
    .split(/\s+/)
    .filter((id) => id && id !== errorId);

  if (isInvalid) {
    existingIds.push(errorId);
  }

  if (existingIds.length > 0) {
    control.setAttribute("aria-describedby", existingIds.join(" "));
  } else {
    control.removeAttribute("aria-describedby");
  }
}

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("");
  const [message, setMessage] = useState("");
  const [liveErrorAnnouncement, setLiveErrorAnnouncement] = useState("");
  const [whatsappFallbackUrl, setWhatsappFallbackUrl] = useState<string | null>(
    null
  );

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    section.classList.add("contact-reveal-ready");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            section.classList.add("is-visible");
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const handleFieldBlur = (event: SyntheticEvent<FormControl>) => {
    const control = event.currentTarget;
    syncFieldAccessibility(control, true);

    if (!control.validity.valid) {
      const errorEl = control.dataset.error
        ? document.getElementById(control.dataset.error)
        : null;
      const errorText = errorEl?.textContent?.trim();
      if (errorText) {
        setLiveErrorAnnouncement(errorText);
      }
    }
  };

  const handleFieldInput = (event: SyntheticEvent<FormControl>) => {
    const control = event.currentTarget;
    if (control.hasAttribute("aria-invalid")) {
      syncFieldAccessibility(control, true);
      if (control.validity.valid) {
        setLiveErrorAnnouncement("");
      }
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;

    const controls = Array.from(form.elements).filter(
      (el): el is FormControl =>
        el instanceof HTMLInputElement ||
        el instanceof HTMLSelectElement ||
        el instanceof HTMLTextAreaElement
    );

    let firstInvalid: FormControl | null = null;

    for (const control of controls) {
      const valid = control.checkValidity();
      syncFieldAccessibility(control, true);
      if (!valid && !firstInvalid) {
        firstInvalid = control;
      }
    }

    if (firstInvalid) {
      firstInvalid.focus();
      const errorEl = firstInvalid.dataset.error
        ? document.getElementById(firstInvalid.dataset.error)
        : null;
      const errorText = errorEl?.textContent?.trim();
      if (errorText) {
        setLiveErrorAnnouncement(errorText);
      }
      setWhatsappFallbackUrl(null);
      return;
    }

    const lines = [
      "Hello JSC Team,",
      "",
      "New Project Inquiry:",
      `Full Name: ${fullName.trim()}`,
      `Email Address: ${email.trim()}`,
      `Phone Number: ${phone.trim()}`,
      `Service Interested In: ${service}`,
      `Message: ${message.trim()}`,
    ];

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;

    setLiveErrorAnnouncement("");
    setWhatsappFallbackUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      aria-labelledby="contact-heading"
      className="perf-deferred-section w-full scroll-mt-[var(--header-h,8.5rem)] overflow-x-clip bg-white py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-12 2xl:px-16">
        <div className="mx-auto w-full max-w-[600px]">
          <h2
            id="contact-heading"
            className="contact-reveal-heading text-center text-[clamp(1.75rem,1.2rem+1.85vw,3rem)] font-extrabold leading-[1.12] tracking-tight text-zinc-950"
          >
            Let&apos;s Build Something
            <br />
            Great Together
          </h2>

          <form
            ref={formRef}
            onSubmit={handleSubmit}
            aria-labelledby="contact-heading"
            noValidate
            className="contact-reveal-form mt-8 sm:mt-10 space-y-5"
          >
            {/* Full Name */}
            <div className="contact-field-wrap flex flex-col gap-1.5">
              <label
                htmlFor="contact-full-name"
                className="text-sm sm:text-[15px] font-bold text-zinc-950"
              >
                Full Name
              </label>
              <input
                id="contact-full-name"
                name="fullName"
                type="text"
                autoComplete="name"
                enterKeyHint="next"
                required
                minLength={2}
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                onBlur={handleFieldBlur}
                onInput={handleFieldInput}
                aria-invalid="false"
                data-error="contact-full-name-error"
                placeholder="Enter your full name"
                className="contact-field-control min-h-12 w-full rounded-xl border border-zinc-500 bg-white px-4 py-3 text-base text-zinc-950 placeholder:text-sm placeholder:text-zinc-500 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E2A6B]"
              />
              <p
                id="contact-full-name-error"
                className="contact-field-error items-center gap-1.5 text-xs font-medium text-[#D93025]"
              >
                <span aria-hidden="true">!</span>
                <span>Please enter your full name (at least 2 characters).</span>
              </p>
            </div>

            {/* Email Address */}
            <div className="contact-field-wrap flex flex-col gap-1.5">
              <label
                htmlFor="contact-email"
                className="text-sm sm:text-[15px] font-bold text-zinc-950"
              >
                Email Address
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                enterKeyHint="next"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onBlur={handleFieldBlur}
                onInput={handleFieldInput}
                aria-invalid="false"
                data-error="contact-email-error"
                placeholder="Enter your email address"
                className="contact-field-control min-h-12 w-full rounded-xl border border-zinc-500 bg-white px-4 py-3 text-base text-zinc-950 placeholder:text-sm placeholder:text-zinc-500 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E2A6B]"
              />
              <p
                id="contact-email-error"
                className="contact-field-error items-center gap-1.5 text-xs font-medium text-[#D93025]"
              >
                <span aria-hidden="true">!</span>
                <span>
                  Enter an email address in the format you@example.com.
                </span>
              </p>
            </div>

            {/* Phone Number */}
            <div className="contact-field-wrap flex flex-col gap-1.5">
              <label
                htmlFor="contact-phone"
                className="text-sm sm:text-[15px] font-bold text-zinc-950"
              >
                Phone Number
              </label>
              <input
                id="contact-phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                enterKeyHint="next"
                required
                minLength={7}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                onBlur={handleFieldBlur}
                onInput={handleFieldInput}
                aria-invalid="false"
                data-error="contact-phone-error"
                placeholder="Enter your Phone number"
                className="contact-field-control min-h-12 w-full rounded-xl border border-zinc-500 bg-white px-4 py-3 text-base text-zinc-950 placeholder:text-sm placeholder:text-zinc-500 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E2A6B]"
              />
              <p
                id="contact-phone-error"
                className="contact-field-error items-center gap-1.5 text-xs font-medium text-[#D93025]"
              >
                <span aria-hidden="true">!</span>
                <span>Please enter a valid contact phone number.</span>
              </p>
            </div>

            {/* Service Interested In */}
            <div className="contact-field-wrap flex flex-col gap-1.5">
              <label
                htmlFor="contact-service"
                className="text-sm sm:text-[15px] font-bold text-zinc-950"
              >
                Service Interested In
              </label>
              <div className="relative">
                <select
                  id="contact-service"
                  name="service"
                  required
                  value={service}
                  onChange={(e) => {
                    setService(e.target.value);
                    syncFieldAccessibility(e.currentTarget, true);
                  }}
                  onBlur={handleFieldBlur}
                  aria-invalid="false"
                  data-error="contact-service-error"
                  className={`contact-field-control min-h-12 w-full appearance-none rounded-xl border border-zinc-500 bg-white px-4 py-3 pr-10 text-base transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E2A6B] ${
                    service ? "text-zinc-950" : "text-sm text-zinc-500"
                  }`}
                >
                  <option value="" disabled>
                    Choose your work
                  </option>
                  {SERVICE_OPTIONS.map((option) => (
                    <option key={option} value={option} className="text-zinc-950">
                      {option}
                    </option>
                  ))}
                </select>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-600"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m5 7.5 5 5 5-5"
                  />
                </svg>
              </div>
              <p
                id="contact-service-error"
                className="contact-field-error items-center gap-1.5 text-xs font-medium text-[#D93025]"
              >
                <span aria-hidden="true">!</span>
                <span>Please select the service you are interested in.</span>
              </p>
            </div>

            {/* Your Message */}
            <div className="contact-field-wrap flex flex-col gap-1.5">
              <label
                htmlFor="contact-message"
                className="text-sm sm:text-[15px] font-bold text-zinc-950"
              >
                Your Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                minLength={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onBlur={handleFieldBlur}
                onInput={handleFieldInput}
                aria-invalid="false"
                data-error="contact-message-error"
                placeholder="Tell us about your Project ..."
                className="contact-field-control min-h-[124px] w-full resize-y rounded-xl border border-zinc-500 bg-white px-4 py-3 text-base text-zinc-950 placeholder:text-sm placeholder:text-zinc-500 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E2A6B]"
              />
              <p
                id="contact-message-error"
                className="contact-field-error items-center gap-1.5 text-xs font-medium text-[#D93025]"
              >
                <span aria-hidden="true">!</span>
                <span>Please include a brief message about your project.</span>
              </p>
            </div>

            {/* Send via WhatsApp Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                className="inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-[#F7BC52] px-6 py-3.5 text-base font-bold text-zinc-950 transition-colors duration-200 hover:bg-[#EEA933] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E2A6B]"
              >
                Send message
              </button>
            </div>

            {/* Accessible Error & WhatsApp Launch Status */}
            <div aria-live="polite" className="visually-hidden">
              {liveErrorAnnouncement}
            </div>

            {whatsappFallbackUrl && (
              <div
                role="status"
                className="rounded-xl border border-[#1E2A6B]/20 bg-[#1E2A6B]/5 px-4 py-3 text-center text-xs sm:text-sm text-zinc-700"
              >
                Opening WhatsApp with{" "}
                <span className="font-semibold text-zinc-950">
                  +94 77 738 6817
                </span>
                . If it did not open automatically,{" "}
                <a
                  href={whatsappFallbackUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[#1E2A6B] underline underline-offset-2 hover:text-[#F7B543]"
                >
                  continue on WhatsApp
                </a>
                .
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
