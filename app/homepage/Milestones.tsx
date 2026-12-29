"use client";

import { useEffect, useRef, useState } from "react";

const STATS = [
  { value: 7, label: "Years of Industry Experience" },
  { value: 200, label: "Successful Projects Delivered" },
  { value: 50, label: "Enterprise & Corporate Clients" },
  { value: 100, label: "On-Time Project Completion Rate" },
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
    <section ref={ref} className="overflow-hidden bg-black px-6 py-20 text-white">
      <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-8 md:block md:aspect-[665/307] md:[container-type:inline-size]">
        {/* Right wala background panel */}
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-3xl bg-cover bg-center md:bottom-auto md:left-[20.15%] md:right-0 md:top-[8.5%] md:h-[80.8%] md:rounded-[5cqw]"
          style={{ backgroundImage: "url(/images/milestones-bg.png), linear-gradient(90deg, #04211e, #020617)" }}
        />

        {/* Left glass card */}
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 hidden w-[46.5%] rounded-[3cqw] border border-white/25 bg-gradient-to-b from-[#14B8A666] to-transparent md:block"
        />

        <h2 className="relative pt-8 text-3xl font-bold uppercase md:absolute md:left-[7.8%] md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:-rotate-90 md:whitespace-nowrap md:pt-0 md:text-[3.5cqw]">
          Our Milestones
        </h2>

        {/* Chart image */}
        <div
          role="img"
          aria-label="Growth chart"
          className="relative aspect-[154/176] w-3/4 max-w-xs rounded-3xl bg-cover bg-center md:absolute md:left-[12.3%] md:top-[21.8%] md:w-[23.2%] md:max-w-none md:rounded-[3cqw]"
          style={{ backgroundImage: "url(/images/milestones-chart.png), linear-gradient(160deg, #0b3b5c, #022c22)" }}
        />

        <ul className="relative grid w-full grid-cols-2 gap-y-8 pb-8 md:absolute md:left-[34%] md:top-[41.5%] md:w-[65.6%] md:grid-cols-4 md:pb-0">
          {STATS.map((s) => (
            <li key={s.label} className="flex flex-col items-center px-2 text-center">
              <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[radial-gradient(circle_at_30%_25%,#67fdfd,#19d3dc_45%,#07a3b8)] text-2xl font-bold tabular-nums text-black md:h-[8.3cqw] md:w-[8.3cqw] md:text-[2.8cqw]">
                {Math.round(s.value * progress)}+
              </div>
              <p className="mt-4 max-w-[10rem] text-sm font-semibold md:mt-[2cqw] md:max-w-[13cqw] md:text-[1.2cqw]">
                {s.label}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}