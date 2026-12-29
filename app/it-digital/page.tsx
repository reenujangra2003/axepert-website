"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { BarChart3, Cloud, Lock, Zap } from "lucide-react";

// ===== IMAGE PATHS =====
const IMAGES = {
  laptop: "/images/it-laptop.png",
  mobile: "/images/it-mobile.png",
  wave: "/images/it-wave.png",
  technology: "/images/it-technology.png",
  capabilities: "/images/it-capabilities.png",
};

// ===== SYSTEM CONTENT =====
// Yahan apne design ke asli naam aur description daalo
const SYSTEMS = [
  {
    name: " Axesell",
    text: "Axesell is a ready-to-launch e-commerce website solution that helps businesses quickly start their online store using professionally designed templates. Clients can choose a template, customize it according to their needs, and receive a fully functional website within 3 working days. It offers Basic, Premium, and Advanced plans for different business requirements.",
    highlight: false,
  },
  {
    name: "HRMS",
    text: "HRMS is a human resource management software that helps organizations manage employee records, attendance, leave requests, and other HR activities in one centralized system. It simplifies workforce management and improves operational efficiency.",
    highlight: false,
  },
  {
    name: "INVENTORY",
    text: "Inventory Management is a software system that helps businesses track and manage stock efficiently. It records how much inventory is available, how much has been sold, and how much new stock is coming in, ensuring accurate and organized stock control.",
    highlight: false,
  },
  {
    name: "LMS",
    text: "LMS is a marketing management software that helps track daily marketing activities. It records the number of calls made by marketing managers, client remarks, and provides pitch templates for presenting company websites to potential clients.",
    highlight: false,
  },
  {
    name: "HMIS",
    text: "We developed and implemented a comprehensive Hospital Management Information System (HMIS) to streamline healthcare operations, covering the entire patient journey from registration to discharge. This system was successfully deployed during the COVID19 pandemic in several key hospitals, ensuring efficient management of critical healthcare services.",
    highlight: false,
  },
  {
    name: "JSPS",
    text: "Axesell is a ready-to-launch e-commerce website solution that helps businesses quickly start their online store using professionally designed templates. Clients can choose a template, customize it according to their needs, and receive a fully functional website within 3 working days. It offers Basic, Premium, and Advanced plans for different business requirements.",
    highlight: true,
  },
];
// ===== CAPABILITIES =====
const CAPABILITIES = [
  { label: "Secure Data Management", Icon: Lock, pos: "lg:left-[0.5%] lg:top-[34.2cqw]" },
  { label: "Smart Automation", Icon: Zap, pos: "lg:left-[23.5%] lg:top-[40.7cqw]" },
  { label: "Real-time Analytics", Icon: BarChart3, pos: "lg:left-[51.7%] lg:top-[40.7cqw]" },
  { label: "Cloud Integration", Icon: Cloud, pos: "lg:left-[74.7%] lg:top-[34.2cqw]" },
];

const bg = (path: string) => ({ backgroundImage: `url("${path}")` });

const canvas =
  "relative mx-auto w-full max-w-7xl [container-type:inline-size]";

// ===== REVEAL ANIMATION =====
function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`${className} transition duration-700 ${
        shown ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
      }`}
    >
      {children}
    </div>
  );
}

// ===== WAVE (image ki khaali jagah crop hoti hai) =====
function Wave({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`relative aspect-[1536/410] min-h-28 w-full bg-cover bg-[position:center_47%] bg-no-repeat opacity-80 ${className}`}
      style={bg(IMAGES.wave)}
    />
  );
}

export default function ITPage() {
  return (
    <div className="it-page overflow-hidden bg-black text-white">
      <style>{`
        .it-page .it-float { animation: it-float 5s ease-in-out infinite; }
        @keyframes it-float { 50% { translate: 0 -10px; } }
        @media (prefers-reduced-motion: reduce) {
          .it-page .it-float { animation: none; }
        }
      `}</style>

      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden bg-black">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] bg-[radial-gradient(70%_100%_at_50%_100%,#0c5c52_0%,#07352f_50%,transparent_90%)]"
        />

        <div className={canvas}>
          <div className="relative pt-24 lg:pt-0">
            <h1 className="relative z-30 bg-gradient-to-r from-white/50 via-white to-white bg-clip-text px-5 text-center text-3xl font-medium tracking-tight text-transparent sm:text-5xl lg:absolute lg:inset-x-0 lg:top-[16.5cqw] lg:text-[4.2cqw] lg:leading-[4.8cqw]">
              IT &amp; Technology Solutions
            </h1>

            {/* Devices stage: har screen par same proportion */}
            <div
              aria-hidden="true"
              className="relative -ml-[25%] -mt-[18%] aspect-[1098/578] w-[150%] lg:ml-0 lg:mt-0 lg:w-full"
            >
              {/* Dot backdrop */}
              <div className="absolute left-[26%] top-[40%] h-[50%] w-[48.5%] bg-[radial-gradient(circle,#ffffff45_1px,transparent_1.4px)] bg-[length:11px_11px] [mask-image:radial-gradient(closest-side,black_40%,transparent)]" />

              {/* Laptop */}
              <div
                className="it-float absolute left-[13.5%] top-[33.1%] z-10 aspect-[732/488] w-[53.4%] -rotate-12 bg-contain bg-center bg-no-repeat drop-shadow-[0_26px_38px_rgba(0,0,0,0.85)]"
                style={bg(IMAGES.laptop)}
              />

              {/* Mobile */}
              <div
                className="it-float absolute left-[42.4%] top-[33.2%] z-20 aspect-[651/488] w-[40%] rotate-[30deg] bg-contain bg-center bg-no-repeat drop-shadow-[0_24px_40px_rgba(0,0,0,0.9)]"
                style={{ ...bg(IMAGES.mobile), animationDelay: "0.8s" }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ================= INTRO + WAVE ================= */}
      <section className="relative">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(24%_55%_at_0%_40%,#33205f,transparent),radial-gradient(24%_55%_at_100%_40%,#0a5a50,transparent)]"
        />

        <Reveal className="relative px-6 pb-4 pt-20 lg:pb-[3vw] lg:pt-[min(16vw,220px)]">
          <h2 className="text-center text-2xl font-medium leading-snug tracking-tight sm:text-3xl lg:text-[min(3.5vw,50px)]">
            Smart digital systems powering
            <br className="hidden sm:block" />
            {" "}modern organizations
          </h2>
        </Reveal>

        <Wave />
      </section>

      {/* ================= TECHNOLOGY SYSTEMS ================= */}
      <section className="relative px-4 pt-10 lg:pt-12">
        <div className={canvas}>
          <h2 className="text-center text-2xl font-bold lg:text-[2.9cqw]">
            Our Technology Systems
          </h2>

          <ul className="mx-auto mt-8 grid gap-x-[7%] gap-y-6 md:grid-cols-2 lg:mt-[3cqw] lg:w-[92%] lg:gap-y-0">
            {SYSTEMS.map((s, i) => (
              <li key={s.name}>
                <Reveal delay={(i % 2) * 150}>
                  <article className="relative flex min-h-80 flex-col items-center overflow-hidden px-6 pt-20 lg:h-[35.3cqw] lg:min-h-0 lg:px-[4cqw] lg:pt-[9.6cqw]">
                    {/* Teal beam + grid image */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -left-[40%] -top-[14%] h-[135%] w-[180%] bg-[length:100%_100%] bg-no-repeat opacity-60 [mask-image:radial-gradient(closest-side,black_55%,transparent)] lg:-top-[4cqw] lg:h-[40.3cqw]"
                      style={bg(IMAGES.technology)}
                    />

                    <h3
                      className={`relative flex h-12 w-full max-w-52 items-center justify-center rounded-md border border-white/10 bg-[#041416]/80 font-semibold lg:h-[4.4cqw] lg:w-[18.6cqw] lg:max-w-none lg:text-[1.5cqw] ${
                        s.highlight ? "text-red-600" : ""
                      }`}
                    >
                      {s.name}
                    </h3>

                    <p className="relative mt-8 text-center text-sm leading-relaxed text-white/75 lg:mt-[3.8cqw] lg:text-[1.1cqw]">
                      {s.text}
                    </p>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>

          <div className="mt-6 text-center lg:mt-[1cqw]">
            <Link
              href="/contact"
              className="inline-block rounded-xl border border-[#14B8A6]/30 bg-gradient-to-r from-[#0d5a52] to-[#06302c] px-14 py-2.5 text-sm font-medium transition hover:from-[#14B8A6] hover:to-[#14B8A6] hover:text-black"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* ================= SECOND WAVE ================= */}
      <Wave className="mt-10" />

      {/* ================= KEY CAPABILITIES ================= */}
      <section className="relative px-4 pb-24 pt-4">
        <div className={canvas}>
          <div className="lg:relative lg:aspect-[1098/560]">
            <h2 className="text-center text-2xl font-bold lg:absolute lg:inset-x-0 lg:top-0 lg:text-[3.1cqw]">
              Key Capabilities
            </h2>

            {/* Connecting lines */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1098 560"
              fill="none"
              stroke="#14B8A6"
              strokeOpacity="0.65"
              strokeWidth="2"
              className="pointer-events-none absolute left-0 top-0 hidden h-full w-full lg:block"
            >
              <path d="M220 375 V200 Q220 145 280 145 H790 Q850 145 850 200 V375" />
              <path d="M350 447 V230 Q350 172 410 172 H635 Q695 172 695 230 V447" />
            </svg>

            {/* Center image */}
            <div
              aria-hidden="true"
              className="relative z-10 mx-auto mt-8 h-28 w-28 rounded-full bg-cover bg-center shadow-[0_0_28px_#14B8A633] lg:absolute lg:left-[43.4%] lg:top-[9.8cqw] lg:mt-0 lg:h-[11.4cqw] lg:w-[11.4cqw]"
              style={bg(IMAGES.capabilities)}
            />

            <ul className="relative z-10 mt-8 grid gap-4 sm:grid-cols-2 lg:mt-0 lg:block">
              {CAPABILITIES.map((c, i) => (
                <li
                  key={c.label}
                  className={`lg:absolute lg:h-[6.4cqw] lg:w-[21.5%] ${c.pos}`}
                >
                  <Reveal delay={i * 120} className="h-full">
                    <div className="flex h-full items-center justify-center gap-2 rounded-xl border border-[#14B8A6]/50 bg-gradient-to-r from-[#0d6b60] to-[#010807] px-3 py-4 text-sm font-medium shadow-[0_0_18px_#14B8A633] lg:gap-[0.7cqw] lg:py-0 lg:text-[1.15cqw]">
                      <c.Icon
                        aria-hidden="true"
                        className="h-5 w-5 shrink-0 lg:h-[1.7cqw] lg:w-[1.7cqw]"
                      />
                      {c.label}
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}