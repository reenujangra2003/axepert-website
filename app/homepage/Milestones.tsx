"use client";

import { useEffect, useRef, useState } from "react";

const STATS = [
  { value: 7, suffix: "+", label: "Years of Industry Experience" },
  { value: 200, suffix: "+", label: "Successful Projects Delivered" },
  { value: 50, suffix: "+", label: "Enterprise & Corporate Clients" },
  { value: 100, suffix: "%", label: "On-Time Project Completion Rate" }, // rate hai, isliye %
];

export default function Milestones() {
  const ref = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0); // 0 se 1 tak, counting ke liye

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          setProgress(1);
          return;
        }

        let start: number | null = null;
        const tick = (now: number) => {
          start ??= now;
          const t = Math.min((now - start) / 2000, 1);
          setProgress(1 - Math.pow(1 - t, 3));
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.3 }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={ref} className="bg-black px-6 py-20 text-white">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-4xl font-bold lg:text-5xl">Our Milestones</h2>

        <div className="mt-10 grid gap-5 lg:grid-cols-[2fr_3fr]">
          {/* Chart image */}
          <div
            role="img"
            aria-label="Growth chart"
            className="min-h-[320px] rounded-3xl border border-white/10 bg-cover bg-center"
            style={{ backgroundImage: "url(/images/milestones-chart.png), linear-gradient(160deg, #0b3b5c, #022c22)" }}
          />

          {/* Stats panel */}
          <div className="relative overflow-hidden rounded-3xl border border-white/10">
            {/* background halka rakha hai taaki numbers saaf dikhein */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-cover bg-center opacity-35"
              style={{ backgroundImage: "url(/images/milestones-bg.png)" }}
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/50 to-[#042f2a]/70" />

            {/* gap-px + bg se cells ke beech patli lines banti hain */}
            <ul className="relative grid h-full gap-px bg-white/10 sm:grid-cols-2">
              {STATS.map((s) => (
                <li key={s.label} className="flex min-h-[180px] flex-col justify-center bg-black/40 p-8 transition-colors duration-300 hover:bg-[#14B8A6]/15 lg:p-10">
                  <p className="text-6xl font-bold tabular-nums leading-none lg:text-7xl">
                    {Math.round(s.value * progress)}
                    <span className="text-[#2dd4bf]">{s.suffix}</span>
                  </p>
                  <p className="mt-4 max-w-[16rem] text-base leading-snug text-white/80 lg:text-lg">{s.label}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}