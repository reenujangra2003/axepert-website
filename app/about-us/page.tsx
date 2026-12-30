"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import CubeStack from "@/components/CubeStack";

// ===== SAARI IMAGES: bas yahan ka path badlo =====
// Files public/ folder mein honi chahiye ("/images/x.png" = public/images/x.png)
const IMAGES = {
    hero: "/images/about-hero.png", // hero ke right wale cubes
    whoWeAre: "/images/about-center.png", // "Who We Are" ke beech ki image
    icon1: "/images/icon1.png", // Strategic Problem Solvers
    icon2: "/images/icon2.png", // Innovation-Focused Team
    icon3: "/images/icon3.png", // Trusted Industry Professionals
    icon4: "/images/icon4.png", // Growth-Enabling Partners
    globe: "/images/segment-globe.png", // beech ka globe
    coreValues: "/images/about-core.png", // robotic hand + ring
    missionHand: "/images/about-hand.png",
    visionHand: "/images/about-hand.png",
    contactBg: "/images/about-contact-bg.png", // network (upar) + circuit (neeche), ek hi image
    contactBrain: "/images/about-contact.png", // brain
};

// [ ] wale text design screenshot mein padhe nahi ja rahe the, apna real content daalo
const FEATURES_LEFT = [
    { title: "Strategic Problem Solvers", text: "We analyze complex challenges and deliver practical, results-oriented technology solutions.", icon: IMAGES.icon1 },
    { title: "Innovation-Focused Team", text: "Continuously evolving with emerging technologies to stay ahead in a fast-changing digital world.", icon: IMAGES.icon2 },
];
const FEATURES_RIGHT = [
    { title: "Trusted Industry Professionals", text: "Built on integrity, transparency, and long-term client relationships.", icon: IMAGES.icon3 },
    { title: "Growth-Enabling Partners", text: "We empower businesses with scalable systems that support long-term expansion and success.", icon: IMAGES.icon4 },
];
const VALUES = ["Integrity", "Innovation", "Excellence", "Accountability", "Collaboration"];

// Core values image ke aas-paas ke dots (% mein)
const DOTS = [
    { x: 12, y: 10, s: 10 }, { x: 70, y: 3, s: 9 }, { x: 40, y: 17, s: 3 }, { x: 92, y: 13, s: 3 },
    { x: 0, y: 43, s: 8 }, { x: 18, y: 47, s: 3 }, { x: 93, y: 58, s: 5 }, { x: 16, y: 72, s: 6 },
    { x: 9, y: 93, s: 3 }, { x: 52, y: 90, s: 12 }, { x: 86, y: 88, s: 3 },
];

const bg = (path: string) => ({ backgroundImage: `url("${path}")` });
const imgClass = "bg-contain bg-center bg-no-repeat";

function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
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
        <div ref={ref} className={`${className} transition duration-700 ${shown ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}>
            {children}
        </div>
    );
}

function Feature({ title, text, icon, no }: { title: string; text: string; icon: string; no: string }) {
    return (
        <Reveal className="h-full">
            <div className="group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-transparent p-6 transition duration-500 hover:-translate-y-1 hover:border-[#14B8A6]/50 hover:shadow-[0_20px_60px_-20px_rgba(20,184,166,0.45)] lg:p-8">
                <span aria-hidden="true" className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#14B8A6] to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
                <span aria-hidden="true" className="absolute right-6 top-4 text-5xl font-bold text-white/[0.06] transition duration-500 group-hover:text-[#14B8A6]/20">{no}</span>
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#14B8A6]/30 bg-[#14B8A6]/10">
                    <div aria-hidden="true" className={`h-10 w-10 ${imgClass}`} style={bg(icon)} />
                </div>
                <h3 className="mt-5 text-lg font-semibold lg:text-xl">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60 lg:text-base">{text}</p>
            </div>
        </Reveal>
    );
}

function DotGrid({ className }: { className: string }) {
    return (
        <div
            aria-hidden="true"
            className={`absolute hidden h-48 w-24 bg-[radial-gradient(circle,#14B8A6_3px,transparent_3.5px)] bg-[length:32px_32px] opacity-60 sm:block md:w-48 lg:h-72 lg:w-[32vw] lg:bg-[length:48px_48px] ${className}`}
        />
    );
}

// Ek hi haath wali image: ghumaake crop ki hai, flip se right wala banta hai
function Hand({ src, flip = false }: { src: string; flip?: boolean }) {
    return (
        <div aria-hidden="true" className={`relative aspect-[855/630] w-[94%] max-w-xl overflow-hidden lg:max-w-none ${flip ? "ml-auto -scale-x-100" : ""}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
                src={src}
                alt=""
                className="absolute left-[19.18%] top-[54.29%] w-[119.77%] max-w-none -translate-x-1/2 -translate-y-1/2 rotate-[46deg]"
            />
        </div>
    );
}

function InfoCard({ title, accent, tags, children }: { title: string; accent: string; tags: string[]; children: React.ReactNode }) {
    return (
        <div
            style={{ "--accent": accent } as React.CSSProperties}
            className="group mx-auto max-w-xl rounded-[2rem] bg-gradient-to-br from-[var(--accent)] via-white/10 to-transparent p-px shadow-[0_30px_100px_-40px_var(--accent)] transition duration-500 hover:-translate-y-1"
        >
            <div className="rounded-[calc(2rem-1px)] bg-[#05080a]/95 p-8 backdrop-blur-xl lg:p-12">
                <span aria-hidden="true" className="block h-1 w-12 rounded-full bg-[var(--accent)] transition-all duration-500 group-hover:w-24" />
                <h2 className="mt-6 text-3xl font-bold tracking-tight lg:text-5xl">
                    Our{" "}
                    <span className="font-[family-name:var(--font-accent)] font-normal italic text-[var(--accent)]">{title}</span>
                </h2>
                <p className="mt-5 text-base leading-relaxed text-white/75 lg:text-xl">{children}</p>
                <ul className="mt-8 flex flex-wrap gap-2">
                    {tags.map((t) => (
                        <li key={t} className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-xs text-white/70 lg:text-sm">{t}</li>
                    ))}
                </ul>
            </div>
        </div>
    );
}

function ContactForm() {
    const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const form = e.currentTarget;
        setStatus("sending");
        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(Object.fromEntries(new FormData(form))),
            });
            if (!res.ok) throw new Error("Request failed");
            form.reset();
            setStatus("sent");
        } catch {
            setStatus("error");
        }
    }
    const field = "mt-2 w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3.5 text-base outline-none transition focus:border-[#14B8A6] focus:bg-[#14B8A6]/[0.06]";
    const label = "block text-sm text-white/70";

    return (
        <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
            <label className={label}>First Name<input name="firstName" required autoComplete="given-name" className={field} /></label>
            <label className={label}>Last Name<input name="lastName" autoComplete="family-name" className={field} /></label>
            <label className={`${label} sm:col-span-2`}>Email<input name="email" type="email" required autoComplete="email" className={field} /></label>
            <label className={`${label} sm:col-span-2`}>Message<textarea name="message" required rows={4} className={`${field} resize-none`} /></label>
            <div className="sm:col-span-2">
                <button disabled={status === "sending"} className="w-full rounded-full bg-[#14B8A6] py-4 text-base font-semibold text-black transition hover:bg-[#5eead4] disabled:opacity-50">
                    {status === "sending" ? "Sending..." : "Request a Consultation"}
                </button>
                <p role="status" className="mt-3 text-center text-sm text-white/70">
                    {status === "sent" && "Thank you! We will get back to you soon."}
                    {status === "error" && "Message could not be sent. Please try again."}
                </p>
            </div>
        </form>
    );
}

export default function AboutPage() {
    return (
        <div className="about-page overflow-hidden bg-black text-white">
            <style>{`
        .about-page .ap-float { animation: ap-float 5s ease-in-out infinite; }
        .about-page .ap-dot { animation: ap-float 4s ease-in-out infinite; }
        @keyframes ap-float { 50% { translate: 0 -14px; } }
        @media (prefers-reduced-motion: reduce) {
          .about-page .ap-float, .about-page .ap-dot { animation: none; }
        }
      `}</style>

            {/* Hero */}
            <section className="relative flex min-h-svh items-center bg-[radial-gradient(ellipse_at_85%_100%,#14B8A6_0%,#06302b_35%,#000_70%)] px-6 pb-16 pt-28">
                <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[length:82px_82px]" />
                <div className="relative mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-2">
                    <Reveal>
                        <p className="text-2xl font-semibold text-[#14B8A6] lg:text-3xl">About -</p>
                        <h1 className="mt-2 text-4xl font-semibold leading-tight sm:text-5xl xl:text-6xl">
                            Driving Innovation.<br />Delivering<br />Excellence.
                        </h1>
                        <p className="mt-5 max-w-md text-lg text-white/70 sm:text-xl">We design and develop intelligent digital ecosystem combining innovation, precision, and performance to deliver measurable results.</p>
                        <div className="mt-8 flex flex-wrap gap-4">
                            <Link href="/contact" className="rounded-full bg-[#14B8A666] px-6 py-2.5 text-sm font-medium transition hover:bg-[#14B8A6]">Get In Touch</Link>
                            <Link href="/segments" className="rounded-full border border-[#14B8A6] px-6 py-2.5 text-sm font-medium transition hover:bg-[#14B8A666]">Our Segments</Link>
                        </div>
                    </Reveal>
                    <CubeStack className="mx-auto w-full max-w-md sm:max-w-lg" />
                </div>
            </section>

            {/* who we are */}
            <section className="relative px-6 py-20 lg:py-28">
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(45%_45%_at_50%_55%,rgba(20,184,166,0.14),transparent)]" />

                <div className="relative mb-14 text-center">
                    <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-white/70">
                        <span className="h-2 w-2 rounded-full bg-[#14B8A6]" />
                        the people behind it
                    </p>
                    <h2 className="mt-5 text-4xl font-bold tracking-tight lg:text-5xl">
                        Meet the{" "}
                        <span className="font-[family-name:var(--font-accent)] font-normal italic text-[#5eead4]">crew.</span>
                    </h2>
                </div>

                <div className="relative mx-auto grid max-w-7xl items-stretch gap-6 md:grid-cols-2 xl:grid-cols-[1fr_1.1fr_1fr] xl:gap-8">
                    <div className="grid gap-6 xl:grid-rows-2">
                        {FEATURES_LEFT.map((f, i) => <Feature key={f.title} {...f} no={`0${i + 1}`} />)}
                    </div>

                    <Reveal className="order-first mx-auto w-full max-w-md md:col-span-2 xl:order-none xl:col-span-1 xl:max-w-none">
                        <div className="h-full rounded-[2rem] bg-gradient-to-b from-[#14B8A6]/70 via-white/10 to-transparent p-px shadow-[0_30px_90px_-30px_rgba(20,184,166,0.55)]">
                            <div className="h-full rounded-[calc(2rem-1px)] bg-black p-2">
                                <div role="img" aria-label="Technology collaboration" className="aspect-square h-full w-full rounded-[1.5rem] bg-cover bg-center xl:aspect-auto xl:min-h-[30rem]" style={bg(IMAGES.whoWeAre)} />
                            </div>
                        </div>
                    </Reveal>

                    <div className="grid gap-6 xl:grid-rows-2">
                        {FEATURES_RIGHT.map((f, i) => <Feature key={f.title} {...f} no={`0${i + 3}`} />)}
                    </div>
                </div>
            </section>

            {/* Globe divider */}
            <div className="relative flex items-center justify-center py-20 lg:py-28">
                <style>{`
                    @keyframes ap-orbit { to { rotate: 360deg; } }
                    @media (prefers-reduced-motion: reduce) { .ap-orbit { animation: none !important; } }
                `}</style>

                {/* side dots: kinaron se fade */}
                <DotGrid className="left-0 top-1/2 -translate-y-1/2 [mask-image:linear-gradient(to_right,black,transparent)]" />
                <DotGrid className="right-0 top-1/2 -translate-y-1/2 [mask-image:linear-gradient(to_left,black,transparent)]" />

                {/* globe tak aati lines */}
                <span aria-hidden="true" className="absolute left-[8%] right-1/2 top-1/2 mr-48 hidden h-px bg-gradient-to-r from-transparent to-[#14B8A6]/60 lg:block" />
                <span aria-hidden="true" className="absolute left-1/2 right-[8%] top-1/2 ml-48 hidden h-px bg-gradient-to-l from-transparent to-[#14B8A6]/60 lg:block" />

                <div aria-hidden="true" className="relative flex h-72 w-72 items-center justify-center lg:h-[26rem] lg:w-[26rem]">
                    <div className="absolute inset-6 rounded-full bg-[#14B8A6]/25 blur-3xl" />

                    {/* orbit rings */}
                    <div className="ap-orbit absolute inset-0 rounded-full border border-[#14B8A6]/30 [animation:ap-orbit_18s_linear_infinite]">
                        <span className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#5eead4] shadow-[0_0_16px_4px_rgba(94,234,212,0.7)]" />
                    </div>
                    <div className="ap-orbit absolute inset-6 rounded-full border border-dashed border-white/15 [animation:ap-orbit_28s_linear_infinite_reverse] lg:inset-8">
                        <span className="absolute bottom-0 left-1/2 h-2 w-2 -translate-x-1/2 translate-y-1/2 rounded-full bg-white shadow-[0_0_12px_3px_rgba(255,255,255,0.6)]" />
                    </div>

                    <div className="ap-float relative h-48 w-48 drop-shadow-[0_0_40px_rgba(94,234,212,0.4)] lg:h-72 lg:w-72">
                        <div className={`h-full w-full ${imgClass}`} style={bg(IMAGES.globe)} />
                    </div>
                </div>
            </div>

            {/* Core Values */}
            <section className="relative px-6 py-20 lg:py-28">
                <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
                    <Reveal>
                        <p className="text-xs font-medium uppercase tracking-[0.35em] text-[#14B8A6]">What we stand for</p>
                        <h2 className="mt-3 text-4xl font-bold tracking-tight lg:text-6xl">
                            Our Core{" "}
                            <span className="font-[family-name:var(--font-accent)] font-normal italic text-[#5eead4]">Values</span>
                        </h2>
                        <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/65 lg:text-lg">
                            Our core values define who we are and how we work. They shape our culture, strengthen our client relationships, and drive us to deliver innovative, reliable, and high-quality solutions with integrity and commitment.
                        </p>

                        <ul className="mt-10 grid gap-3 sm:grid-cols-2">
                            {VALUES.map((v, i) => (
                                <li key={v} className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-5 transition duration-300 last:sm:col-span-2 hover:border-[#14B8A6]/60">
                                    <span aria-hidden="true" className="absolute inset-0 origin-left scale-x-0 bg-gradient-to-r from-[#14B8A6]/30 to-transparent transition duration-500 group-hover:scale-x-100" />
                                    <div className="relative flex items-center gap-4">
                                        <span className="text-xs font-medium text-[#14B8A6]">0{i + 1}</span>
                                        <span className="text-lg font-semibold lg:text-xl">{v}</span>
                                        <span aria-hidden="true" className="ml-auto -translate-x-2 text-[#5eead4] opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:opacity-100">→</span>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </Reveal>

                    <div className="relative mx-auto aspect-square w-full max-w-xl">
                        <div aria-hidden="true" className="absolute inset-[12%] rounded-full bg-[#14B8A6]/25 blur-3xl" />
                        <div aria-hidden="true" className="absolute left-[22%] top-[7%] aspect-[567/657] w-[66%] rounded-br-[23%_20%] rounded-tl-[23%_20%] border border-[#14B8A6]/50" />
                        <div
                            role="img"
                            aria-label="Robotic hand holding a glowing ring"
                            className="absolute left-[17%] top-[11.75%] aspect-[567/657] w-[66%] rounded-br-[23%_20%] rounded-tl-[23%_20%] bg-cover bg-center shadow-[0_30px_80px_-20px_rgba(20,184,166,0.6)]"
                            style={bg(IMAGES.coreValues)}
                        />
                        {DOTS.map((d, i) => (
                            <span
                                key={i}
                                aria-hidden="true"
                                className="ap-dot absolute aspect-square rounded-full bg-gradient-to-b from-[#5eead4] to-[#0b4a42] shadow-[0_0_14px_rgba(20,184,166,0.6)]"
                                style={{ left: `${d.x}%`, top: `${d.y}%`, width: `${d.s * 0.7}%`, animationDelay: `${i * -0.4}s` }}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* Mission + Vision */}
            <section className="overflow-hidden py-16 lg:py-24">
                {[
                    {
                        title: "Mission", accent: "#2dd4bf", src: IMAGES.missionHand, flip: false,
                        tags: ["Efficiency", "Growth", "Long-term success"],
                        text: "To deliver high-quality, customized technology solutions that drive efficiency, growth, and long-term success for our clients.",
                    },
                    {
                        title: "Vision", accent: "#8b7cf6", src: IMAGES.visionHand, flip: true,
                        tags: ["Trusted", "Scalable", "Future-ready"],
                        text: "To become a trusted leader in innovative IT solutions, empowering businesses with scalable and future-ready digital transformation.",
                    },
                ].map((item) => (
                    <div key={item.title} className="relative grid items-center gap-8 py-8 lg:grid-cols-2 lg:gap-0">
                        {/* bada outline word */}
                        <span
                            aria-hidden="true"
                            className={`pointer-events-none absolute top-0 select-none text-[18vw] font-extrabold uppercase leading-none text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.07)] ${item.flip ? "left-4" : "right-4"}`}
                        >
                            {item.title}
                        </span>

                        <Reveal className={`relative ${item.flip ? "lg:order-2" : ""}`}>
                            <div
                                aria-hidden="true"
                                className="absolute inset-y-0 left-1/4 right-1/4 rounded-full opacity-25 blur-[90px]"
                                style={{ background: item.accent }}
                            />
                            <Hand src={item.src} flip={item.flip} />
                        </Reveal>

                        <Reveal className="relative px-6 lg:px-12">
                            <InfoCard title={item.title} accent={item.accent} tags={item.tags}>{item.text}</InfoCard>
                        </Reveal>
                    </div>
                ))}
            </section>

            {/* Contact */}
            <section className="relative overflow-hidden bg-gradient-to-b from-black via-[#070a14] to-[#020c0b] px-6 py-20 lg:py-28">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute right-0 top-0 aspect-[561/435] w-[45%] bg-[length:273.8%_auto] bg-right-top bg-no-repeat opacity-20 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]"
                    style={bg(IMAGES.contactBg)}
                />

                <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
                    <Reveal>
                        <p className="text-xs font-medium uppercase tracking-[0.35em] text-[#14B8A6]">Contact us</p>
                        <h2 className="mt-3 text-4xl font-bold tracking-tight lg:text-6xl">
                            Let&rsquo;s start a{" "}
                            <span className="font-[family-name:var(--font-accent)] font-normal italic text-[#5eead4]">conversation.</span>
                        </h2>
                        <p className="mt-5 max-w-md text-base text-white/65 lg:text-lg">
                            We&rsquo;d love to hear about your next big idea. Join us in creating something great.
                        </p>
                        <div
                            aria-hidden="true"
                            className="ap-float mx-auto mt-10 hidden aspect-[800/720] w-full max-w-sm bg-[length:192%_auto] bg-[position:59.8%_55.9%] bg-no-repeat lg:block"
                            style={bg(IMAGES.contactBrain)}
                        />
                    </Reveal>

                    <Reveal>
                        <div className="rounded-[2rem] bg-gradient-to-br from-[#14B8A6]/60 via-white/10 to-[#6d4fd8]/50 p-px shadow-[0_40px_120px_-50px_rgba(20,184,166,0.6)]">
                            <div className="rounded-[calc(2rem-1px)] bg-[#05080a] p-6 sm:p-10">
                                <ContactForm />
                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>
        </div>
    );
}