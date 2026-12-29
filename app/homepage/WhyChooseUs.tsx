"use client";

import { useEffect, useRef, useState } from "react";

const REASONS = [
  { title: "Expertise & Experience", text: "Delivering industry-proven expertise backed by years of hands-on experience.", filled: true },
  { title: "Customized Solutions", text: "Tailor-made strategies designed to meet your unique business requirements.", filled: false },
  { title: "Timely Delivery", text: "Committed to delivering high-quality solutions on time, every time.", filled: true },
  { title: "Client-Centric Approach", text: "Your goals come first \u2014 we align every solution with your vision.", filled: false },
  { title: "Innovative Technology", text: "We use the latest technologies to build innovative, future-ready solutions.", filled: false },
];

const POINTS = "104,2 206,61 206,177 104,236 2,177 2,61";

export default function WhyChooseUs() {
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

  const renderHex = (i: number) => {
    const r = REASONS[i];
    return (
      <li
        key={r.title}
        className={`w-full max-w-72 transition duration-700 md:w-[32.2%] md:max-w-none ${
          inView ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
        }`}
        style={{ transitionDelay: `${i * 150}ms` }}
      >
        <div className="relative aspect-[208/238] transition-transform duration-300 [container-type:inline-size] hover:-translate-y-2">
          <svg viewBox="0 0 208 238" className="absolute inset-0 h-full w-full" aria-hidden="true">
            {r.filled ? (
              <>
                <defs>
                  <linearGradient id={`hex-fill-${i}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#14B8A6" />
                    <stop offset="50%" stopColor="#14B8A6" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#14B8A6" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <polygon points={POINTS} fill={`url(#hex-fill-${i})`} />
              </>
            ) : (
              <polygon points={POINTS} fill="none" stroke="#14B8A6" strokeWidth="4" />
            )}
          </svg>

          <span className="absolute left-1/2 top-[17%] flex h-[18cqw] w-[18cqw] -translate-x-1/2 items-center justify-center rounded-full bg-[#d9d9d9] text-[11cqw] font-bold text-[#14B8A6]">
            {i + 1}
          </span>

          <div className="absolute inset-x-[8%] top-[55%] text-center">
            <h3 className="text-[4.9cqw] font-semibold">{r.title}</h3>
            <p className="mt-[3cqw] text-[4cqw] leading-snug text-white/90">{r.text}</p>
          </div>
        </div>
      </li>
    );
  };

  return (
    <section ref={ref} className="overflow-hidden bg-black px-6 py-20 text-white">
      <h2 className="mb-14 text-center text-3xl font-bold lg:text-5xl">Why Choose Us ?</h2>

      <div className="mx-auto max-w-7xl">
        <ul className="flex flex-col items-center gap-6 md:flex-row md:justify-center md:gap-[2%]">
          {[0, 1, 2].map(renderHex)}
        </ul>
        <ul className="mt-6 flex flex-col items-center gap-6 md:mt-[-6.8%] md:flex-row md:justify-center md:gap-[2%]">
          {[3, 4].map(renderHex)}
        </ul>
      </div>
    </section>
  );
}