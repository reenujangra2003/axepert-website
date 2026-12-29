"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const SEGMENTS = [
  {
    title: "IT & Tech",
    text: "Delivering scalable technology solutions that drive innovation and business growth.",
    icon: "/images/segment-it.png",
    href: "/segments/it-tech",
    featured: false,
  },
  {
    title: "Sports Tech",
    text: "Creating impactful digital experiences that strengthen engagement across the sports ecosystem.",
    icon: "/images/segment-sports.png",
    href: "/segments/sports",
    featured: true, // beech wala card upar uthega
  },
  {
    title: "Events",
    text: "Designing seamless digital solutions that enhance event management and audience experience.",
    icon: "/images/segment-events.png",
    href: "/segments/events",
    featured: false,
  },
];

export default function CoreSegments() {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="segments relative overflow-hidden bg-black bg-[radial-gradient(ellipse_at_50%_60%,#06302b_0%,#021412_45%,#000_75%)] px-6 py-20 text-white lg:pb-28 lg:pt-0"
    >
      <style>{`
        .segments .globe { animation: seg-float 6s ease-in-out infinite; }
        .segments .icon { animation: seg-float 4s ease-in-out infinite; }
        @keyframes seg-float { 50% { transform: translateY(-10px); } }
        @media (prefers-reduced-motion: reduce) {
          .segments .globe, .segments .icon { animation: none; }
        }
      `}</style>

      {/* Heading area: desktop pe 1919px wale design ke hisab se vw mein */}
      <div className="relative text-center lg:-mx-6 lg:h-[29vw]">
        {/* Dots */}
        <div
          aria-hidden="true"
          className="mb-8 h-20 w-32 bg-[radial-gradient(circle,#14B8A6_2px,transparent_2.5px)] bg-[length:21px_20px] lg:absolute lg:left-[0.78vw] lg:top-[7.14vw] lg:mb-0 lg:h-[17.67vw] lg:w-[18.95vw] lg:bg-[radial-gradient(circle,#14B8A6_0.29vw,transparent_0.32vw)] lg:bg-[length:3.158vw_3.533vw]"
        />

        {/* Globe */}
        <div
  aria-hidden="true"
  className="globe hidden bg-contain bg-center bg-no-repeat lg:absolute lg:right-0 lg:top-[4.92vw] lg:block lg:h-[21.7vw] lg:w-[25.3vw]"
  style={{ backgroundImage: "url(/images/segment-globe.png)" }}
/>

        <h2 className="text-4xl font-bold leading-[1.2] lg:absolute lg:inset-x-0 lg:top-[13.86vw] lg:text-[3.34vw]">
          Our Core Segments
        </h2>
        <p className="mt-4 text-base leading-[1.3] lg:absolute lg:inset-x-0 lg:top-[19.2vw] lg:mt-0 lg:text-[2.08vw]">
          Three domains. One vision. Infinite possibilities.
        </p>
      </div>

      <div className="relative mx-auto max-w-7xl">
        <div className="mt-28 lg:mt-16 grid items-end gap-24 md:grid-cols-3 md:gap-8 lg:gap-16">
          {SEGMENTS.map((s, i) => (
            <div
              key={s.title}
              className={`rounded-3xl bg-gradient-to-b from-[#14B8A6] via-[#14B8A6]/20 to-indigo-500/60 p-px transition duration-700 ${
                inView ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
              }`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              <article
                className={`flex h-full flex-col items-center rounded-[calc(1.5rem-1px)] bg-[#03100f] px-6 pb-7 text-center ${
                  s.featured ? "md:min-h-[480px]" : "md:min-h-[420px]"
                }`}
              >
                <div
                  aria-hidden="true"
                  className={`icon bg-contain bg-center bg-no-repeat ${
                    s.featured ? "-mt-16 h-40 w-48" : "mt-6 h-32 w-32"
                  }`}
                  style={{ backgroundImage: `url(${s.icon})`, animationDelay: `${i * -1.3}s` }}
                />
                <h3 className="mt-5 text-2xl font-semibold lg:text-3xl">{s.title}</h3>
                <p className="mt-5 max-w-[280px] text-base leading-relaxed text-white/75 lg:text-lg">{s.text}</p>
                <div className="mt-auto pt-7">
                  <Link
                    href={s.href}
                    className="inline-block rounded-full border border-[#14B8A6] px-8 py-2.5 text-base font-medium transition hover:bg-[#14B8A666]"
                  >
                    Explore More
                  </Link>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}