"use client";

import Link from "next/link";
import type { CSSProperties, MouseEvent } from "react";

const SEGMENTS = [
  {
    title: "IT & Tech",
    text: "Delivering scalable technology solutions that drive innovation and business growth.",
    icon: "/images/segment-it.png",
    href: "/segments/it-tech",
    color: "#22d3ee",
    tags: ["IT Consultancy", "Custom Software", "Web Apps"],
  },
  {
    title: "Sports Tech",
    text: "Creating impactful digital experiences that strengthen engagement across the sports ecosystem.",
    icon: "/images/segment-sports.png",
    href: "/segments/sports",
    color: "#34d399",
    tags: ["Digital Experiences", "Fan Engagement"],
  },
  {
    title: "Events",
    text: "Designing seamless digital solutions that enhance event management and audience experience.",
    icon: "/images/segment-events.png",
    href: "/segments/events",
    color: "#2dd4bf",
    tags: ["Event Management", "Audience Experience"],
  },
];

// spotlight ki position mouse ke hisaab se
function spotlight(e: MouseEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
}

export default function CoreSegments() {
  return (
    <section className="relative overflow-hidden bg-black px-4 py-20 text-white sm:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.35em] text-[#14B8A6]">What we do</p>
            <h2 className="mt-3 text-4xl font-bold tracking-tight lg:text-6xl">
              Our Core{" "}
              <span className="font-[family-name:var(--font-accent)] font-normal italic text-[#5eead4]">Segments</span>
            </h2>
          </div>
          <p className="max-w-sm text-base text-white/60 lg:text-right lg:text-lg">
            Three domains. One vision. Infinite possibilities.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-[1.25fr_1fr] lg:grid-rows-2">
          {SEGMENTS.map((s, i) => {
            const big = i === 0;
            return (
              <Link
                key={s.title}
                href={s.href}
                onMouseMove={spotlight}
                style={{ "--c": s.color } as CSSProperties}
                className={`group relative flex min-w-0 flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-[#05080a] p-6 transition duration-500 hover:border-[var(--c)] sm:p-8 ${big ? "lg:row-span-2 lg:p-10" : ""}`}
              >
                <span aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(420px_circle_at_var(--x,80%)_var(--y,20%),var(--c),transparent_70%)] opacity-10 transition-opacity duration-500 group-hover:opacity-25" />

                <div className="relative flex items-start justify-between">
                  <span className="text-sm font-medium text-[var(--c)]">0{i + 1}</span>
                  <span aria-hidden="true" className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 transition duration-300 group-hover:-rotate-45 group-hover:border-[var(--c)] group-hover:bg-[var(--c)] group-hover:text-black">→</span>
                </div>

                <div className={`relative flex flex-1 flex-col gap-6 ${big ? "" : "sm:flex-row sm:items-end"}`}>
                  <div
                    aria-hidden="true"
                    className={`bg-contain bg-center bg-no-repeat transition duration-700 group-hover:-translate-y-2 group-hover:scale-105 ${big ? "mx-auto my-auto h-52 w-52 sm:h-72 sm:w-72 lg:h-80 lg:w-80" : "mx-auto h-36 w-36 shrink-0 sm:order-2 sm:mx-0 sm:h-40 sm:w-40"}`}
                    style={{ backgroundImage: `url(${s.icon})` }}
                  />
                  <div className="min-w-0 flex-1">
                    <h3 className={`font-bold tracking-tight ${big ? "text-3xl lg:text-5xl" : "text-2xl lg:text-3xl"}`}>{s.title}</h3>
                    <p className="mt-3 max-w-md text-sm leading-relaxed text-white/65 sm:text-base">{s.text}</p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {s.tags.map((tag) => (
                        <li key={tag} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-white/70">{tag}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}