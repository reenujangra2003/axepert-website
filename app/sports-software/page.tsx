"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Award, BarChart3, CalendarCheck, Lock, Zap } from "lucide-react";

// ===== SAARI IMAGES: bas yahan ka path badlo =====
const IMAGES = {
  player: "/images/sports-hero.png", // hero cricketer (transparent)
  transform: "/images/sports-technology.png", // "Transforming Sports" wali image
  ball: "/images/ball.png", // gol ball (transparent)
  stadium: "/images/sports-tech.png", // wide dashboard image
  gms: "/images/gms.png",
  accred: "/images/accredaxe.png",
  ams: "/images/ams.png",
  ict: "/images/ict.png",
  wave: "/images/wave.png", // benefits ke neeche lehar
  cta: "/images/cta-bg.png",
};

// ===== TEXT: [ ] wale apne real content se badlo =====
const TILES = [
  { title: "GMS", text: "Games Management System" },
  { title: "ACCREDAXE", text: "Accreditation Management System" },
  { title: "AMS", text: "Athlete Management System" },
  { title: "ICT", text: "Information and Communication Technology" },
];
const PRODUCTS = [
  { title: "GMS: Games Management System", text: "A comprehensive platform for managing sports events , including athlete registration , scheduling , event coordination and results management.", image: IMAGES.gms, href: "/products/gms.png" },
  { title: "ACCREDAXE: Accreditation Management System", text: "A secure accreditation system that manages access for athletes , officials , media and staff ensuring smooth and organized event operations.", image: IMAGES.accred, href: "/products/accredaxe.png" },
  { title: "AMS: Athlete Management System", text: "A digital platform that helps track athlete performance , training schedules , data management and communication between teams and management.", image: IMAGES.ams, href: "/products/ams.png" },
  { title: "ICT: Information & Communication Technology", text: "Complete management of IT infrastructure including networking , digital systems and technology support to ensure seamless sports event operations.", image: IMAGES.ict, href: "/products/ict.png" },
];
// pos = desktop pe har card ki screenshot wali position
const BENEFITS = [
  { label: "Real-time Data", Icon: Zap, pos: "lg:left-[12.97%] lg:top-[34.96cqw] lg:pl-[9.6cqw]" },
  { label: "Event Automation", Icon: CalendarCheck, pos: "lg:left-[42.48%] lg:top-[48.3cqw] lg:pl-[7.1cqw]" },
  { label: "Secure Accreditation", Icon: Lock, pos: "z-10 lg:left-[12.97%] lg:top-[61.56cqw] lg:pl-[7.7cqw]" },
  { label: "Advanced Analytics", Icon: BarChart3, pos: "lg:left-[42.48%] lg:top-[73.3cqw] lg:pl-[9cqw]" },
];

const bg = (path: string) => ({ backgroundImage: `url("${path}")` });

// Desktop layout screenshot ke coordinates pe bana hai: 1 unit = var(--u)
const CSS = `
.sports-page .stage { container-type: inline-size; width: 100%; max-width: 80rem; margin-inline: auto; }
.sports-page .fill { background-size: cover; background-position: center; }
.sports-page .fit { background-size: contain; background-position: center; background-repeat: no-repeat; }
.sports-page .sp-float { animation: sp-float 5s ease-in-out infinite; }
@keyframes sp-float { 50% { translate: 0 -10px; } }
@media (prefers-reduced-motion: reduce) { .sports-page .sp-float { animation: none; } }

.sports-page .hero { position: relative; aspect-ratio: 976 / 700; min-height: 30rem; width: 100%; }
.sports-page .hero-title { font-size: clamp(2rem, 5.6vw, 6rem); top: 51%; }

.sports-page .panel { background: linear-gradient(180deg, #063a33, #052b26); border-radius: 1.5rem; }
.sports-page .tile { background: #ffffff0f; border-radius: .6rem; text-align: center; display: flex; flex-direction: column; justify-content: center; }
.sports-page .ball { border-radius: 9999px; aspect-ratio: 1; }

/* ---------- Mobile: stacked ---------- */
.sports-page .s-shape { display: none; }
.sports-page .s-main, .sports-page .s-side, .sports-page .s-text { padding: 1.5rem; }
.sports-page .s-tiles { display: grid; gap: .75rem; margin-top: 1.25rem; }
.sports-page .tile { padding: .9rem; }
.sports-page .s-ball { width: 7rem; margin: 0 auto; }
.sports-page .s-stadium { min-height: 13rem; border-radius: 1.5rem; background-color: #04201c; }
.sports-page .p-grid { display: grid; gap: 2rem; }

/* ---------- Desktop: screenshot jaisa ---------- */
@media (min-width: 1024px) {
  .sports-page .u { --u: calc(100cqw / 920); position: relative; }


  .sports-page .s-grid { display: block; height: calc(var(--u) * 548); }
  .sports-page .s-shape { display: block; position: absolute; inset: 0; width: 100%; height: 100%; }
  .sports-page .panel { background: none; }
  .sports-page .s-main, .sports-page .s-side, .sports-page .s-text, .sports-page .s-stadium, .sports-page .s-ball, .sports-page .s-title, .sports-page .s-tiles { position: absolute; padding: 0; margin: 0; }
  .sports-page .s-main { position: static; }
  .sports-page .s-title { left: calc(var(--u) * 28); top: calc(var(--u) * 32); font-size: calc(var(--u) * 29); gap: calc(var(--u) * 6); }
  .sports-page .s-title span { width: calc(var(--u) * 48); height: calc(var(--u) * 52); }
  .sports-page .s-tiles { left: calc(var(--u) * 30); top: calc(var(--u) * 107); grid-template-columns: repeat(2, calc(var(--u) * 200)); grid-auto-rows: calc(var(--u) * 60); column-gap: calc(var(--u) * 28); row-gap: calc(var(--u) * 22); }
  .sports-page .tile { padding: 0 calc(var(--u) * 8); font-size: calc(var(--u) * 11); }
  .sports-page .s-ball { left: calc(var(--u) * 598); top: calc(var(--u) * 70); width: calc(var(--u) * 124); }
  .sports-page .s-side { left: calc(var(--u) * 758); top: calc(var(--u) * 70); width: calc(var(--u) * 148); height: calc(var(--u) * 115); display: flex; align-items: center; font-size: calc(var(--u) * 11); }
  .sports-page .s-stadium { left: 0; top: calc(var(--u) * 296); width: calc(var(--u) * 605); height: calc(var(--u) * 252); min-height: 0; border-radius: calc(var(--u) * 28); }
  .sports-page .s-text { left: calc(var(--u) * 632); top: calc(var(--u) * 340); width: calc(var(--u) * 268); height: calc(var(--u) * 190); display: flex; align-items: center; font-size: calc(var(--u) * 11); }

  .sports-page .p-grid { grid-template-columns: 1fr 1fr; column-gap: calc(var(--u) * 106); row-gap: calc(var(--u) * 70); }
  .sports-page .card-body { min-height: calc(var(--u) * 280); padding: calc(var(--u) * 26) calc(var(--u) * 22); }
  .sports-page .card-body h3 { font-size: calc(var(--u) * 18); line-height: 1.4; max-width: calc(var(--u) * 320); }
  .sports-page .card-body p { font-size: calc(var(--u) * 12); margin-top: calc(var(--u) * 18); line-height: 1.6; }
  .sports-page .card-body a { font-size: calc(var(--u) * 13); }

}
`;

// Screen pe aate hi fade-up
function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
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
    <div ref={ref} style={{ transitionDelay: `${delay}ms` }} className={`${className} transition duration-700 ${shown ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}>
      {children}
    </div>
  );
}

export default function SportsPage() {
  return (
    <div className="sports-page overflow-hidden bg-black text-white">
      <style>{CSS}</style>

      {/* Hero */}
      <section className="hero">
        <svg aria-hidden="true" viewBox="0 0 976 700" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          <defs>
            <linearGradient id="spBeamL" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0" stopColor="#0a4a41" />
              <stop offset="0.45" stopColor="#063029" />
              <stop offset="1" stopColor="#000" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="spBeamR" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#0a4a41" />
              <stop offset="1" stopColor="#000" stopOpacity="0" />
            </linearGradient>
          </defs>
          <polygon points="0,320 390,140 450,470 0,690" fill="url(#spBeamL)" />
          <polygon points="560,130 830,0 976,0 976,270 720,420" fill="url(#spBeamR)" />
          <path d="M-4 170 L180 372 L-4 562" fill="none" stroke="#fff" strokeOpacity="0.5" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
          <path d="M980 108 L772 332 L980 552" fill="none" stroke="#fff" strokeOpacity="0.5" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        </svg>
        <div aria-hidden="true" className="fit absolute left-[34%] top-[6%] h-[92%] w-[34%]" style={bg(IMAGES.player)} />
        <h1 className="hero-title absolute inset-x-0 -translate-y-1/2 text-center font-medium uppercase drop-shadow-[0_2px_10px_black]">Sports Tech</h1>
      </section>

      {/* Transforming sports */}
      <section className="px-6 py-12 lg:p-0">
        <Reveal>
          <div className="relative mx-auto w-full max-w-7xl [container-type:inline-size]">
            <div className="lg:aspect-[1986/1026]">
              {/* Left: image + 3 cards */}
              <div className="relative mx-auto aspect-[831/900] w-full max-w-md [container-type:inline-size] lg:absolute lg:left-[3.78%] lg:top-[8.58%] lg:w-[41.84%] lg:max-w-none">
                <div
                  role="img"
                  aria-label="Digital sports illustration"
                  className="absolute left-0 top-[12.78%] h-[70.78%] w-[72.92%] rounded-[3.85cqw] bg-[#04201c] bg-cover bg-right"
                  style={bg(IMAGES.transform)}
                />

                <div className="sp-float absolute left-[60.29%] top-[5.11%] flex h-[15.33%] w-[29.08%] rotate-[32deg] flex-col items-center justify-center rounded-[4.2cqw] bg-gradient-to-b from-[#14B8A6] to-[#031f1b] text-[2.9cqw] font-bold uppercase leading-[1.75] shadow-2xl">
                  <span className="whitespace-nowrap">⚡ Real-time</span>
                  <span className="whitespace-nowrap">Sports Data</span>
                </div>

                <div className={`absolute left-[4.09%] top-[73%] z-10 flex h-[13.89%] w-[56.56%] items-center rounded-[3.85cqw] border-[0.48cqw] border-black bg-gradient-to-r from-[#14B8A6] via-[#0b554c] to-[#020f0d] font-bold`}>
                  <span className="absolute left-[3.4cqw] text-[8.4cqw] leading-none">5+</span>
                  <span className="absolute left-[28cqw] whitespace-nowrap text-[3.97cqw] uppercase leading-[1.05]">
                    Years of
                    <br />
                    Experience
                  </span>
                </div>

                <div className="sp-float absolute left-[68.35%] top-[74.1%] flex h-[15.33%] w-[29.08%] -rotate-[32deg] flex-col items-center justify-center rounded-[4.2cqw] bg-gradient-to-b from-[#14B8A6] to-[#031f1b] text-[2.9cqw] font-bold uppercase leading-[1.75] shadow-2xl [animation-delay:-2s]">
                  <span className="whitespace-nowrap">📊 Performance</span>
                  <span className="whitespace-nowrap">Analytics</span>
                </div>
              </div>

              {/* Right: heading + paragraph */}
              <h2 className="mt-8 text-[7.2cqw] font-medium uppercase leading-[1.3] tracking-[-0.03em] lg:absolute lg:left-[47.6%] lg:top-[29.8%] lg:mt-0 lg:text-[3.93cqw] lg:leading-[5.19cqw]">
                <span className="block whitespace-nowrap">Transforming Sports</span>
                <span className="block whitespace-nowrap bg-gradient-to-b from-[#0f6b61] from-30% to-[#021a17] bg-clip-text text-transparent">Through Technology</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-white/60 lg:absolute lg:left-[48.4%] lg:top-[55.6%] lg:mt-0 lg:text-[1.36cqw] lg:leading-[2.16cqw]">
                Empowering sports organizations with intelligent digital platforms <br className="hidden lg:block" />
                that streamline event management, athlete performance tracking, <br className="hidden lg:block" />
                and operational efficiency.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Sports tech softwares */}
      <section className="px-6 pt-20 lg:pt-36">
        <Reveal className="mx-auto w-full max-w-7xl [container-type:inline-size]">
          <div className="u s-grid">
            {/* Ek hi jude hue shape wala background (notch + cut) */}
            <svg aria-hidden="true" viewBox="0 0 920 548" className="s-shape">
              <defs>
                <linearGradient id="spPanel" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#063a33" />
                  <stop offset="0.8" stopColor="#063a33" />
                  <stop offset="1" stopColor="#031c18" />
                </linearGradient>
              </defs>
              <path fill="url(#spPanel)" d="M28 0H624Q650 0 643 24L622 92L660 136H720Q736 134 742 120L784 24Q794 0 820 0H892Q920 0 920 28V244Q920 272 892 272H738C706 272 706 320 738 320H892Q920 320 920 348V520Q920 548 892 548H640Q612 548 612 520V314Q612 288 586 288H28Q0 288 0 260V28Q0 0 28 0Z" />
            </svg>

            <div className="s-main panel">
              <h2 className="s-title flex items-center gap-2 text-xl font-bold">
                Sports Tech Softwares
              </h2>
              <ul className="s-tiles">
                {TILES.map((t) => (
                  <li key={t.title} className="tile">
                    <p className="font-semibold">{t.title}</p>
                    <p className="text-white/70">{t.text}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div aria-hidden="true" className="s-ball ball fill sp-float" style={{ backgroundImage: `url("${IMAGES.ball}"), radial-gradient(circle at 35% 30%, #fff, #d4d4d8 60%, #8b8b93)` }} />
            <div className="s-side panel text-center">
              <p className="w-full leading-relaxed text-white/80">“Smart digital solutions built to manage sports events, athletes, and operations efficiently.”</p>
            </div>
            <div role="img" aria-label="Stadium analytics dashboard" className="s-stadium fill" style={bg(IMAGES.stadium)} />
            <div className="s-text panel">
              <p className="leading-relaxed text-white/70">Our Sports Tech Software solutions are designed to streamline and digitize sports operations, ensuring efficient event management, athlete data handling, and seamless communication. From game scheduling and accreditation management to athlete performance tracking and ICT infrastructure, these platforms provide a smart and reliable ecosystem for modern sports organizations and events.</p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Products */}
      <section className="px-6 pt-20 lg:pt-36">
        <div className="stage max-auto w-full max-w-7xl">
          <div className="u p-grid">
            {PRODUCTS.map((p, i) => (
              <Reveal key={p.title} delay={(i % 2) * 150}>
                <article className="h-full rounded-3xl bg-gradient-to-b from-[#14B8A6]/50 to-indigo-500/40 p-px transition hover:-translate-y-2">
                  <div className="flex h-full flex-col overflow-hidden rounded-[calc(1.5rem-1px)] bg-black">
                    <div role="img" aria-label={p.title} className="fill aspect-[2/1] rounded-3xl border border-[#14B8A6]/40 bg-[#04201c]" style={bg(p.image)} />
                    <div className="card-body flex flex-1 flex-col p-6">
                      <h3 className="text-xl font-medium text-[#14B8A6]">{p.title}</h3>
                      <p className="mt-4 leading-relaxed text-xl text-white/80">{p.text}</p>
                      <Link href={p.href} className="mt-auto pt-6 font-semibold">
                        Learn More <span aria-hidden="true" className="ml-2 text-[#14B8A6]">&rarr;</span>
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Key benefits */}
      <section className="relative pb-48 pt-16 lg:p-0">
        {/* Side glow, dots aur neeche ki wave (full width) */}
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(20%_22%_at_0%_22%,#241a4a,transparent),radial-gradient(20%_22%_at_100%_22%,#05342e,transparent)]" />
        <div aria-hidden="true" className="absolute left-0 top-16 h-24 w-1/5 bg-[radial-gradient(circle,#9ca3af_1.2px,transparent_1.8px)] bg-[length:18px_18px] opacity-40 lg:top-[min(11vw,141px)]" />
        <div aria-hidden="true" className="absolute right-0 top-16 h-24 w-1/5 bg-[radial-gradient(circle,#9ca3af_1.2px,transparent_1.8px)] bg-[length:18px_18px] opacity-40 lg:top-[min(11vw,141px)]" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-44 -scale-x-100 bg-[length:100%_100%] lg:h-[min(24vw,360px)]" style={bg(IMAGES.wave)} />

        <div className="relative mx-auto w-full max-w-7xl px-6 [container-type:inline-size] lg:px-0">
          <div className="lg:relative lg:aspect-[1064/1240]">
            <h2 className="text-center text-3xl font-bold lg:absolute lg:inset-x-0 lg:top-[13.3cqw] lg:text-[3.57cqw] lg:leading-[4.4cqw]">Key Benefits</h2>
            <p className="mt-4 text-center text-sm leading-7 text-white/80 lg:absolute lg:inset-x-0 lg:top-[20.1cqw] lg:mt-0 lg:text-[1.9cqw] lg:leading-[3.67cqw]">
              Everything you need to run sports events
              <br />
              smoothly and efficiently.
            </p>

            <ul className="mt-12 space-y-3 lg:mt-0 lg:space-y-0">
              {BENEFITS.map((b, i) => (
                <li key={b.label} className={`relative w-[82%] sm:w-[60%] lg:absolute lg:h-[12.97cqw] lg:w-[45.1cqw] ${i % 2 ? "ml-auto lg:ml-0" : ""} ${b.pos.replace(/lg:pl-\S+/, "")}`}>
                  <Reveal delay={i * 120} className="h-full">
                    <div className={`relative flex h-full min-h-24 items-center gap-3 rounded-2xl bg-gradient-to-b from-[#14B8A6] via-[#0a5a50] to-[#010b09] pl-8 pr-4 font-bold lg:min-h-0 lg:gap-[1cqw] lg:rounded-[2.4cqw] lg:text-[2.44cqw] ${b.pos.match(/lg:pl-\S+/)?.[0]}`}>
                      <b.Icon aria-hidden="true" fill={b.Icon === Zap ? "currentColor" : "none"} className="h-6 w-6 shrink-0 lg:h-[2.9cqw] lg:w-[2.9cqw]" />
                      {b.label}
                      <span className={`absolute -top-2 flex h-10 w-10 items-center justify-center rounded-full bg-black text-[#14B8A6] lg:-top-[0.85cqw] lg:h-[4.7cqw] lg:w-[4.7cqw] ${i % 2 ? "-right-1" : "-left-1"}`}>
                        <Award aria-hidden="true" className="h-3/5 w-3/5" strokeWidth={2.5} />
                      </span>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="fill relative flex min-h-72 flex-col items-center justify-center bg-[#020c0b] px-6 py-20 text-center lg:min-h-[36vw] 2xl:min-h-[32rem]" style={bg(IMAGES.cta)}>
        {/* Overlay */}
        <div aria-hidden="true" className="absolute inset-0 bg-black/60" />

        <h2 className="relative text-2xl font-semibold lg:text-[2.8vw] 2xl:text-4xl">Ready to Transform Sports Operations ?</h2>
        <div className="relative mt-10 flex flex-wrap justify-center gap-8">
          <Link href="/contact" className="w-48 rounded-full bg-[#14B8A666] py-2.5 text-sm transition hover:bg-[#14B8A6] hover:text-black">Request a Demo</Link>
          <Link href="/contact" className="w-48 rounded-full border border-[#14B8A6] py-2.5 text-sm transition hover:bg-[#14B8A6]">Contact Us</Link>
        </div>
      </section>
    </div>
  );
}