"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";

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

function Feature({ title, text, icon }: { title: string; text: string; icon: string }) {
    return (
        <Reveal className="flex gap-4">
            <div aria-hidden="true" className={`h-14 w-14 shrink-0 sm:h-20 sm:w-20 ${imgClass}`} style={bg(icon)} />
            <div className="min-w-0">
                <h3 className="text-lg font-semibold sm:text-xl 2xl:text-3xl">{title}</h3>
                <p className="mt-2 text-base leading-relaxed text-white/70 sm:text-lg">{text}</p>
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

function InfoCard({ title, border, children }: { title: string; border: string; children: React.ReactNode }) {
    return (
        <div className={`mx-auto max-w-md rounded-[2.5rem] bg-gradient-to-b p-px lg:w-[70%] lg:max-w-none lg:rounded-[3.6vw] ${border}`}>
            <div className="flex flex-col items-center justify-center rounded-[calc(2.5rem-1px)] bg-black px-6 py-10 text-center lg:aspect-[132/109] lg:rounded-[calc(3.6vw-1px)] lg:p-[2vw]">
                <h2 className="text-2xl font-bold lg:text-[3vw]">{title}</h2>
                <p className="mt-5 text-base leading-relaxed text-white/90 lg:mt-[2vw] lg:max-w-[92%] lg:text-[1.55vw] lg:leading-snug">{children}</p>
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

    const field = "mt-3 w-full rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 text-base outline-none focus:border-[#14B8A6] lg:py-4";

    return (
        <form onSubmit={handleSubmit} className="mt-8 grid max-w-4xl gap-x-[8%] gap-y-7 sm:grid-cols-2">
            <label className="text-base lg:text-xl">First Name<input name="firstName" required autoComplete="given-name" className={field} /></label>
            <label className="text-base lg:text-xl">Last Name<input name="lastName" autoComplete="family-name" className={field} /></label>
            <label className="text-base lg:text-xl">Email<input name="email" type="email" required autoComplete="email" className={field} /></label>
            <label className="text-base lg:text-xl">Message<input name="message" required className={field} /></label>
            <div className="text-center sm:col-span-2">
                <button disabled={status === "sending"} className="mt-5 rounded-full bg-[#14B8A666] px-8 py-3.5 text-base font-semibold transition hover:bg-[#14B8A6] hover:text-black disabled:opacity-50">
                    {status === "sending" ? "Sending..." : "Request a Consultation"}
                </button>
                <p role="status" className="mt-3 text-sm text-white/70">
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
                    <div aria-hidden="true" className={`ap-float mx-auto aspect-square w-full max-w-md sm:max-w-lg lg:max-w-none ${imgClass}`} style={bg(IMAGES.hero)} />
                </div>
            </section>

            {/* Who We Are */}
            <section className="px-6 py-16 lg:py-20">
                <h2 className="mb-10 text-center text-3xl font-bold lg:mb-12 lg:text-4xl">Who We Are?</h2>
                <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2 xl:grid-cols-[1fr_auto_1fr]">
                    <div className="space-y-10 xl:space-y-14">{FEATURES_LEFT.map((f) => <Feature key={f.title} {...f} />)}</div>
                    <Reveal className="order-first mx-auto w-full max-w-[23rem] md:col-span-2 xl:order-none xl:col-span-1 xl:w-[23rem]">
                        <div role="img" aria-label="Technology collaboration" className="aspect-square w-full rounded-2xl border border-[#14B8A6]/40 bg-cover bg-center" style={bg(IMAGES.whoWeAre)} />
                    </Reveal>
                    <div className="space-y-10 xl:space-y-14">{FEATURES_RIGHT.map((f) => <Feature key={f.title} {...f} />)}</div>
                </div>
            </section>

            {/* Globe divider */}
            <div className="relative flex justify-center py-10">
                <DotGrid className="left-0 top-1/2 -translate-y-1/2" />
                <div aria-hidden="true" className="ap-float h-48 w-48 drop-shadow-[0_0_40px_rgba(255,255,255,0.45)] lg:h-80 lg:w-80">
                    <div className={`h-full w-full ${imgClass}`} style={bg(IMAGES.globe)} />
                </div>
                <DotGrid className="right-0 top-1/2 -translate-y-1/2" />
            </div>

            {/* Core Values */}
            <section className="px-6 py-16">
                <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.4fr_1fr]">
                    <Reveal>
                        <h2 className="text-3xl font-bold lg:text-5xl">Our Core Values</h2>
                        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-white/90 lg:text-xl">
                            Our core values define who we are and how we work. They shape our culture, strengthen our client relationships, and drive us to deliver innovative, reliable, and high-quality solutions with integrity and commitment.
                        </p>
                        <ul className="mt-10 flex max-w-3xl flex-wrap justify-center gap-4 sm:gap-6 lg:mt-12">
                            {VALUES.map((v) => (
                                <li key={v} className="w-[calc(50%-0.5rem)] rounded-full bg-[radial-gradient(ellipse,#0b4a42,#021412)] py-4 text-center text-sm font-medium transition hover:-translate-y-1 sm:w-[calc(50%-0.75rem)] sm:text-base lg:py-5 lg:text-xl xl:py-6 xl:text-2xl">
                                    {v}
                                </li>
                            ))}
                        </ul>
                    </Reveal>

                    <div className="relative mx-auto aspect-square w-full max-w-xl">
                        <div
                            role="img"
                            aria-label="Robotic hand holding a glowing ring"
                            className="absolute left-[17%] top-[11.75%] aspect-[567/657] w-[66%] rounded-br-[23%_20%] rounded-tl-[23%_20%] bg-cover bg-center shadow-[2px_4px_8px_rgba(20,184,166,0.7)]"
                            style={bg(IMAGES.coreValues)}
                        />
                        {DOTS.map((d, i) => (
                            <span
                                key={i}
                                aria-hidden="true"
                                className="ap-dot absolute aspect-square rounded-full bg-gradient-to-b from-[#14B8A6] to-[#0b4a42]"
                                style={{ left: `${d.x}%`, top: `${d.y}%`, width: `${d.s}%`, animationDelay: `${i * -0.4}s` }}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* Mission + Vision */}
            <section className="overflow-hidden py-12 lg:py-20">
                {/* Mission: haath left, card right */}
                <div className="relative grid items-center gap-8 bg-[radial-gradient(45%_50%_at_100%_50%,#06574c,transparent)] py-6 lg:grid-cols-2 lg:gap-0">
                    <Reveal>
                        <Hand src={IMAGES.missionHand} />
                    </Reveal>
                    <Reveal className="px-6">
                        <InfoCard title="Our Mission" border="from-indigo-500 to-[#3b4a9a]">
                            To deliver high-quality, customized technology solutions that drive efficiency, growth, and long-term success for our clients.
                        </InfoCard>
                    </Reveal>
                </div>

                {/* Vision: desktop pe card left, haath right. Mobile pe haath pehle */}
                <div className="relative grid items-center gap-8 bg-[radial-gradient(45%_50%_at_0%_50%,#33246b,transparent)] py-6 lg:grid-cols-2 lg:gap-0">
                    <Reveal className="px-6">
                        <InfoCard title="Our Vision" border="from-[#14B8A6] to-[#0f6b61]">
                            To become a trusted leader in innovative IT solutions, empowering businesses with scalable and future-ready digital transformation.
                        </InfoCard>
                    </Reveal>
                    <Reveal className="order-first lg:order-none">
                        <Hand src={IMAGES.visionHand} flip />
                    </Reveal>
                </div>
            </section>

            {/* Contact */}
            <section className="relative overflow-hidden bg-gradient-to-b from-[#1a1033] via-[#070a14] to-[#020c0b] px-6 pb-24 pt-16 lg:min-h-[min(78vw,1100px)] lg:px-[4vw] lg:pb-40 lg:pt-[3vw]">
                {/* Network: image ka upar-right hissa */}
                <div aria-hidden="true" className="absolute right-0 top-0 aspect-[561/435] w-[55%] bg-[length:273.8%_auto] bg-right-top bg-no-repeat opacity-80 lg:w-[38%]" style={bg(IMAGES.contactBg)} />
                {/* Circuit: image ka neeche-left hissa */}
                <div aria-hidden="true" className="absolute bottom-0 left-0 aspect-[720/640] w-[60%] bg-[length:213.3%_auto] bg-left-bottom bg-no-repeat lg:w-[45%]" style={bg(IMAGES.contactBg)} />

                <div className="relative mx-auto grid w-full max-w-7xl gap-10 lg:grid-cols-[55fr_43fr] lg:gap-[2vw]">
                    <Reveal>
                        <h2 className="text-3xl font-bold lg:text-[clamp(36px,3.3vw,64px)]">
                            Let&rsquo;s Start a{" "}
                            <span className="bg-gradient-to-r from-[#3b82a6] to-[#6d4fd8] bg-clip-text text-transparent">Conversation</span>
                        </h2>
                        <span className="mt-4 block h-0.5 w-40 bg-gradient-to-r from-[#6d4fd8] to-[#14B8A6] lg:w-[14vw]" />
                        <p className="mt-5 text-base lg:text-[clamp(18px,1.8vw,34px)]">We&rsquo;d love to hear about your next big idea.</p>
                        <h3 className="mt-12 text-lg font-semibold lg:mt-[7vw] lg:text-[clamp(20px,1.9vw,36px)]">Join us in Creating Something Great.</h3>
                        <ContactForm />
                    </Reveal>

                    {/* Brain: transparent space crop kiya hai */}
                    <div className="mx-auto w-full max-w-xl self-end lg:max-w-none lg:self-center lg:pt-[min(28vw,360px)]">
                        <div aria-hidden="true" className="ap-float aspect-[800/720] w-full bg-[length:192%_auto] bg-[position:59.8%_55.9%] bg-no-repeat" style={bg(IMAGES.contactBrain)} />
                    </div>
                </div>
            </section>
        </div>
    );
}