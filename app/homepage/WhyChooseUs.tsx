"use client";

import { useEffect, useRef, useState } from "react";

// Har card ka chhota visual
const Experience = () => (
  <p className="bg-gradient-to-b from-[#5eead4] to-[#14B8A6]/10 bg-clip-text text-[9rem] font-bold leading-none text-transparent">7+</p>
);

const Custom = () => (
  <div className="grid grid-cols-3 gap-3">
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <span key={i} className={`why-blink h-12 w-12 rounded-xl ${i % 2 ? "border border-[#14B8A6]/50" : "bg-[#14B8A6]"}`} style={{ animationDelay: `${i * -0.5}s` }} />
    ))}
  </div>
);

const Delivery = () => (
  <div className="relative grid h-28 w-28 place-items-center rounded-full border border-[#14B8A6]/30">
    <div className="why-spin absolute inset-0 rounded-full bg-[conic-gradient(transparent_55%,#14B8A6)] [mask-image:radial-gradient(circle,transparent_62%,#000_64%)]" />
    <span className="text-3xl text-[#5eead4]">✓</span>
  </div>
);

const Client = () => (
  <div className="relative grid h-28 w-28 place-items-center">
    <span className="why-ping absolute inset-0 rounded-full border border-[#14B8A6]" />
    <span className="why-ping absolute inset-0 rounded-full border border-[#14B8A6] [animation-delay:-1.5s]" />
    <span className="rounded-full bg-[#14B8A6] px-4 py-2 text-sm font-bold text-black">You</span>
  </div>
);

const Tech = () => (
  <div className="flex flex-wrap justify-center gap-2">
    {["AI", "Cloud", "Web", "Mobile", "APIs", "Data"].map((t, i) => (
      <span key={t} className="why-blink rounded-full border border-[#14B8A6]/50 px-4 py-1.5 text-sm text-[#99f6e4]" style={{ animationDelay: `${i * -0.5}s` }}>{t}</span>
    ))}
  </div>
);

// span = desktop par card kitni jagah lega (6 column grid)
const REASONS = [
  { title: "Expertise & Experience", text: "Delivering industry-proven expertise backed by years of hands-on experience.", Visual: Experience, span: "lg:col-span-3" },
  { title: "Customized Solutions", text: "Tailor-made strategies designed to meet your unique business requirements.", Visual: Custom, span: "lg:col-span-3" },
  { title: "Timely Delivery", text: "Committed to delivering high-quality solutions on time, every time.", Visual: Delivery, span: "lg:col-span-2" },
  { title: "Client-Centric Approach", text: "Your goals come first \u2014 we align every solution with your vision.", Visual: Client, span: "lg:col-span-2" },
  { title: "Innovative Technology", text: "We use the latest technologies to build innovative, future-ready solutions.", Visual: Tech, span: "md:col-span-2" },
];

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

  return (
    <section ref={ref} className="why bg-black px-6 py-20 text-white">
      <style>{`
        .why .why-blink { animation: why-blink 3s ease-in-out infinite; }
        .why .why-spin { animation: why-spin 3s linear infinite; }
        .why .why-ping { animation: why-ping 3s ease-out infinite; }
        @keyframes why-blink { 50% { opacity: .35; } }
        @keyframes why-spin { to { transform: rotate(360deg); } }
        @keyframes why-ping { from { transform: scale(.4); opacity: 1; } to { transform: scale(1.25); opacity: 0; } }
        @media (prefers-reduced-motion: reduce) { .why * { animation: none !important; } }
      `}</style>

      <div className="mx-auto max-w-7xl">
        <h2 className="mb-12 text-center text-3xl font-bold lg:text-5xl">Why We Hit Different?</h2>

        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {REASONS.map(({ title, text, Visual, span }, i) => (
            <li
              key={title}
              className={`${span} transition duration-700 ${inView ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              <article className="flex h-full flex-col rounded-3xl border border-white/10 bg-gradient-to-b from-[#08231f] to-[#020807] p-8 transition duration-300 hover:-translate-y-1 hover:border-[#14B8A6]">
                <div aria-hidden="true" className="grid h-44 place-items-center">
                  <Visual />
                </div>
                <h3 className="mt-6 text-2xl font-semibold">{title}</h3>
                <p className="mt-3 text-base leading-relaxed text-white/70">{text}</p>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}