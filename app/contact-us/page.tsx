"use client";

import { useState, type FormEvent } from "react";
import { Mail, MapPin, Phone } from "lucide-react";

// ===== SAARI IMAGES / ICONS: bas yahan ka path badlo =====
const IMAGES = {
    hero: "/images/contact-hero.png", // robot wali image
    orb: "/images/contact-orb.png", // beech ka gol ball
    event: "/images/contact-event.png", // highlights: neeche left
    office: "/images/contact-office.png", // highlights: neeche right
    icon1: "/images/contact-icon1.png",
    icon2: "/images/contact-icon2.png",
    icon3: "/images/contact-icon3.png",
    icon4: "/images/contact-icon4.png",
    location: "/images/icon-location.png",
    email: "/images/icon-email.png",
    phone: "/images/icon-phone.png",
    map: "/images/contact-map.png",
};

// ===== TEXT: [ ] wale apne real content se badlo =====
const HIGHLIGHTS = {
    one: { title: "Enterprise-Grade IT Solutions", text: "Delivering scalable system integration and customized enterprise software." },
    two: { title: "Strategic Thinking, Smart Execution" },
    three: { caption: "Built on trust, transparency, and consistent delivery" },
    four: { title: "Scalable & Future-Ready Systems" },
    five: { caption: "We combine business strategy with technical precision" },
    six: { title: "Enterprise Mindset", text: "Structured processes, professional standards, measurable outcomes." },
};

const DETAILS = [
    { title: "Head Office", value: "KD-3, KD-Block, 2nd Floor, Pitampura, New Delhi-110034. Near Kohat Enclave Metro Station Gate No.1", Icon: MapPin },
    { title: "Email", value: "mail@axepertexhibits.com", Icon: Mail },
    { title: "Phone", value: "+91 9899324415", Icon: Phone },
];

const SERVICES = ["IT & Tech", "Sports", "Events"];
const ADDRESS = "KD-3, KD Block, Pitampura, New Delhi 110034";
const MAP_EMBED = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3499.7127314594627!2d77.13831241141612!3d28.69823868099185!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce3b9463c4047%3A0x9de6c1b6e2892193!2sAxepert%20Exhibits%20Private%20Limited!5e1!3m2!1sen!2sin!4v1798451086911!5m2!1sen!2sin`;

const bg = (path: string) => ({ backgroundImage: `url("${path}")` });
const contain = "bg-contain bg-center bg-no-repeat";

// Highlights grid: 840 x 587 ke design ke hisab se positions
const box = (x: number, y: number, w: number, h: number) =>
    ({ "--x": `${(x / 840) * 100}%`, "--y": `${(y / 587) * 100}%`, "--w": `${(w / 840) * 100}%`, "--h": `${(h / 587) * 100}%` }) as React.CSSProperties;

// Beech ke ball ke around gol cut (centre 420,265 aur radius 138)
const notch = (x: number, y: number) => {
    const cqw = (n: number) => `${((n / 840) * 100).toFixed(3)}cqw`;
    return { "--notch": `radial-gradient(circle at ${cqw(420 - x)} ${cqw(265 - y)}, transparent ${cqw(138)}, #000 ${cqw(139)})` } as React.CSSProperties;
};

const card = "rounded-3xl p-5 md:absolute md:left-[var(--x)] md:top-[var(--y)] md:h-[var(--h)] md:w-[var(--w)] md:overflow-hidden md:rounded-[1.9cqw] md:p-[1.6cqw]";
const cut = "md:[mask-image:var(--notch)]";
const teal = "bg-gradient-to-b from-[#0d5c52] to-[#021412]";
const purple = "border border-[#4c3b8f]/40 bg-[#130d22]";
const tealPurple = "bg-[linear-gradient(180deg,#0f8577_0%,#03110f_40%,#0b0814_70%,#4a2f8f_100%)]";
const cardTitle = "text-base font-semibold leading-snug md:text-[1.9cqw]";
const cardText = "mt-3 text-sm text-white/70 md:mt-[1.2cqw] md:text-[1.35cqw]";

function Highlights() {
    return (
        <div className="mx-auto w-full max-w-7xl md:[container-type:inline-size]">
            <div className="grid gap-4 md:relative md:block md:aspect-[840/587]">
                <div className={`${card} ${teal}`} style={box(0, 0, 179, 285)}>
                    <h3 className={cardTitle}>{HIGHLIGHTS.one.title}</h3>
                    <p className={cardText}>{HIGHLIGHTS.one.text}</p>
                    <div aria-hidden="true" className={`mx-auto mt-4 h-24 w-24 md:mt-[2cqw] md:h-[11cqw] md:w-[11cqw] ${contain}`} style={bg(IMAGES.icon1)} />
                </div>
                <div className={`${card} ${purple} flex items-center`} style={box(0, 300, 179, 160)}>
                    <h3 className={cardTitle}>{HIGHLIGHTS.two.title}</h3>
                </div>
                <div className={`${card} ${tealPurple} flex flex-col items-center justify-end text-center`} style={box(0, 473, 179, 114)}>
                    <div aria-hidden="true" className={`h-16 w-16 md:h-[6.5cqw] md:w-[6.5cqw] ${contain}`} style={bg(IMAGES.icon2)} />
                    <p className="mt-2 text-sm md:mt-[0.5cqw] md:text-[1.25cqw]">{HIGHLIGHTS.three.caption}</p>
                </div>

                {/* Beech ka hissa */}
                <div className={`${card} ${cut} bg-gradient-to-b from-[#231a3d] via-[#0d4a43] to-[#04201c] text-center`} style={{ ...box(200, 0, 440, 290), ...notch(200, 0) }}>
                    <h2 className="text-2xl font-semibold md:mt-[0.5cqw] md:text-[3.8cqw] md:leading-tight">
                        Highlights of the<br />Company
                    </h2>
                </div>
                <div aria-hidden="true" className="ct-orb mx-auto aspect-square w-52 rounded-full bg-[length:154%] bg-[position:50%_41%] bg-no-repeat md:absolute md:left-[34.5%] md:top-[22.96%] md:z-10 md:w-[31%]" style={bg(IMAGES.orb)} />
                <div role="img" aria-label="Technology event" className={`${card} ${cut} min-h-56 bg-[#06223a] bg-cover bg-center md:min-h-0`} style={{ ...box(200, 300, 214, 287), ...notch(200, 300), ...bg(IMAGES.event) }} />
                <div role="img" aria-label="Team at work" className={`${card} ${cut} min-h-56 bg-[#122a33] bg-cover bg-center md:min-h-0`} style={{ ...box(426, 300, 214, 287), ...notch(426, 300), ...bg(IMAGES.office) }} />

                <div className={`${card} ${purple} flex items-center`} style={box(661, 0, 179, 100)}>
                    <h3 className={cardTitle}>{HIGHLIGHTS.four.title}</h3>
                </div>
                <div className={`${card} ${tealPurple} flex flex-col items-center justify-between text-center`} style={box(661, 128, 179, 160)}>
                    <div aria-hidden="true" className={`h-20 w-20 md:h-[9cqw] md:w-[9cqw] ${contain}`} style={bg(IMAGES.icon3)} />
                    <p className="text-sm md:text-[1.25cqw]">{HIGHLIGHTS.five.caption}</p>
                </div>
                <div className={`${card} ${teal}`} style={box(661, 328, 179, 259)}>
                    <h3 className={`${cardTitle} md:mt-[1.5cqw]`}>{HIGHLIGHTS.six.title}</h3>
                    <p className={`${cardText} md:!mt-[4cqw]`}>{HIGHLIGHTS.six.text}</p>
                    <div aria-hidden="true" className={`mx-auto mt-4 h-24 w-24 md:mt-[2cqw] md:h-[9.5cqw] md:w-[9.5cqw] ${contain}`} style={bg(IMAGES.icon4)} />
                </div>
            </div>
        </div>
    );
}

function ProjectForm() {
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

        const field = "mt-2 w-full min-w-0 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3.5 text-base outline-none transition focus:border-[#14B8A6] focus:bg-[#14B8A6]/[0.06]";
    const label = "block min-w-0 text-sm text-white/70";

    return (
        <form id="project-form" onSubmit={handleSubmit} className="grid scroll-mt-28 gap-5 sm:grid-cols-2">
            <label className={`${label} sm:col-span-2`}>Full Name<input name="fullName" required autoComplete="name" className={field} /></label>
            <label className={label}>Email Address<input name="email" type="email" required autoComplete="email" className={field} /></label>
            <label className={label}>Phone Number<input name="phone" type="tel" required autoComplete="tel" className={field} /></label>
            <label className={`${label} sm:col-span-2`}>
                Service Interested In
                <select name="service" required defaultValue="" className={`${field} [&>option]:bg-black`}>
                    <option value="" disabled>Select a service</option>
                    {SERVICES.map((s) => <option key={s}>{s}</option>)}
                </select>
            </label>
            <div className="pt-2 sm:col-span-2">
                <button disabled={status === "sending"} className="w-full rounded-full bg-[#14B8A6] py-4 font-semibold text-black transition hover:bg-[#5eead4] disabled:opacity-50">
                    {status === "sending" ? "Sending..." : "Submit"}
                </button>
                <p role="status" className="mt-3 text-center text-sm text-white/70">
                    {status === "sent" && "Thank you! We will get back to you soon."}
                    {status === "error" && "Message could not be sent. Please try again."}
                </p>
            </div>
        </form>
    );
}

export default function ContactPage() {
    return (
        <div className="contact-page overflow-hidden bg-black text-white">
            <style>{`
        .contact-page .ct-orb, .contact-page .ct-float { animation: ct-float 5s ease-in-out infinite; }
        .contact-page .ct-orb { animation-name: ct-orb; }
        @keyframes ct-float { 50% { translate: 0 -12px; } }
        @keyframes ct-orb { 50% { scale: 1.04; } }
        @media (prefers-reduced-motion: reduce) {
          .contact-page .ct-orb, .contact-page .ct-float { animation: none; }
        }
      `}</style>

            {/* Hero */}
            <section className="relative overflow-hidden px-6 pb-20 pt-32 lg:flex lg:min-h-svh lg:items-center">
                <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-1/4 h-[36rem] w-[36rem] rounded-full bg-[#14B8A6]/20 blur-[130px]" />

                <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
                    <div>
                        <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-xs font-medium uppercase tracking-[0.25em] text-white/70">
                            <span className="h-2 w-2 animate-pulse rounded-full bg-[#14B8A6]" />
                            Contact us
                        </p>
                        <h1 className="mt-6 text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl xl:text-7xl">
                            Let&rsquo;s build something{" "}
                            <span className="font-[family-name:var(--font-accent)] font-normal italic text-[#5eead4]">exceptional</span>{" "}
                            together.
                        </h1>
                        <p className="mt-6 max-w-lg text-base leading-relaxed text-white/65 lg:text-lg">
                            Have a project in mind? Our team is ready to turn your ideas into powerful digital solutions.
                        </p>

                        <div className="mt-9 flex flex-wrap gap-3">
                            <a href="#project-form" className="group inline-flex items-center gap-3 rounded-full bg-[#14B8A6] px-7 py-3.5 text-sm font-semibold text-black transition hover:bg-[#5eead4]">
                                Start Your Project
                                <span aria-hidden="true" className="transition group-hover:translate-x-1">→</span>
                            </a>
                            <a href="tel:+919899324415" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 text-sm font-semibold transition hover:border-white">
                                <Phone aria-hidden="true" className="h-4 w-4" />
                                Call Us
                            </a>
                        </div>

                        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-white/60 sm:flex-row sm:gap-10">
                            <a href="mailto:mail@axepertexhibits.com" className="flex items-center gap-2 transition hover:text-[#5eead4]">
                                <Mail aria-hidden="true" className="h-4 w-4 text-[#14B8A6]" />
                                mail@axepertexhibits.com
                            </a>
                            <span className="flex items-center gap-2">
                                <MapPin aria-hidden="true" className="h-4 w-4 text-[#14B8A6]" />
                                Pitampura, New Delhi
                            </span>
                        </div>
                    </div>

                    <div className="relative mx-auto w-full max-w-md lg:max-w-none">
                        <div aria-hidden="true" className="absolute inset-10 rounded-full bg-[#14B8A6]/30 blur-[90px]" />
                        <div aria-hidden="true" className="absolute inset-0 translate-x-4 translate-y-4 rounded-b-[2rem] rounded-t-full border border-[#14B8A6]/40" />
                        <div
                            role="img"
                            aria-label="Robot holding a glowing sphere"
                            className="relative aspect-[4/5] w-full rounded-b-[2rem] rounded-t-full border border-white/10 bg-[#06302b] bg-cover bg-center"
                            style={bg(IMAGES.hero)}
                        />
                    </div>
                </div>
            </section>

            {/* Highlights */}
            <section className="px-6 py-12">
                <Highlights />
            </section>

            {/* Get in touch */}
            <section className="px-6 py-16 lg:py-24">
                <div className="mx-auto grid w-full max-w-7xl gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
                    <div className="lg:sticky lg:top-28 lg:self-start">
                        <p className="text-xs font-medium uppercase tracking-[0.35em] text-[#14B8A6]">Reach us</p>
                        <h2 className="mt-3 text-4xl font-bold tracking-tight lg:text-6xl">
                            Get in{" "}
                            <span className="font-[family-name:var(--font-accent)] font-normal italic text-[#5eead4]">touch.</span>
                        </h2>
                        <p className="mt-5 max-w-sm text-white/65 lg:text-lg">Partner with us to build the future of your business.</p>
                    </div>

                    <ul className="border-t border-white/15">
                        {DETAILS.map((d) => {
                            const href =
                                d.title === "Email" ? `mailto:${d.value}`
                                    : d.title === "Phone" ? `tel:${d.value.replace(/\s/g, "")}`
                                        : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`;
                            const external = href.startsWith("http");

                            return (
                                <li key={d.title} className="border-b border-white/15">
                                    <a
                                        href={href}
                                        target={external ? "_blank" : undefined}
                                        rel={external ? "noreferrer" : undefined}
                                        className="group relative flex items-center gap-4 overflow-hidden px-2 py-7 sm:gap-6 sm:px-5 lg:py-9"
                                    >
                                        <span aria-hidden="true" className="absolute inset-0 origin-left scale-x-0 bg-gradient-to-r from-[#14B8A6]/20 to-transparent transition duration-500 group-hover:scale-x-100" />
                                        <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/15 text-[#5eead4] transition group-hover:border-[#14B8A6] group-hover:bg-[#14B8A6] group-hover:text-black">
                                            <d.Icon aria-hidden="true" className="h-5 w-5" />
                                        </span>
                                        <span className="relative min-w-0 flex-1">
                                            <p className="block text-xs uppercase tracking-[0.25em] text-white/45">{d.title}</p>
                                            <span className={`mt-2 block break-words font-medium ${d.title === "Head Office" ? "text-base leading-relaxed lg:text-lg" : "text-lg sm:text-2xl lg:text-3xl"}`}>
                                                {d.value}
                                            </span>
                                        </span>
                                        <span aria-hidden="true" className="relative text-2xl text-white/40 transition duration-300 group-hover:-rotate-45 group-hover:text-[#5eead4]">→</span>
                                    </a>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            </section>

            {/* Project form + map */}
            <section className="px-4 pb-16 sm:px-8 lg:pb-24">
                <div className="mx-auto w-full max-w-7xl">
                    <div className="mb-8 text-center sm:mb-12">
                        <p className="text-xs font-medium uppercase tracking-[0.35em] text-[#14B8A6]">Start a project</p>
                        <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                            Start Your Project{" "}
                            <span className="font-[family-name:var(--font-accent)] font-normal italic text-[#5eead4]">today.</span>
                        </h2>
                        <p className="mx-auto mt-4 max-w-lg text-base text-white/65 sm:text-lg">
                            From concept to execution &mdash; we&rsquo;ve got you covered.
                        </p>
                    </div>

                    <div className="grid gap-6 lg:grid-cols-2">
                        <div className="min-w-0 rounded-3xl bg-gradient-to-br from-[#14B8A6]/60 via-white/10 to-transparent p-px">
                            <div className="h-full rounded-[calc(1.5rem-1px)] bg-[#05080a] p-5 sm:p-8 lg:p-10">
                                <ProjectForm />
                            </div>
                        </div>

                        <div className="flex min-w-0 flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03]">
                            <iframe
                                title="Axepert Exhibits office location"
                                src={MAP_EMBED}
                                className="block h-72 w-full border-0 sm:h-96 lg:h-auto lg:min-h-[24rem] lg:flex-1"
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                allowFullScreen
                            />
                            <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                                <div>
                                    <h3 className="text-lg font-semibold">Visit Our Office</h3>
                                    <p className="mt-1 text-sm text-white/60">{ADDRESS}</p>
                                </div>
                                <a
                                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="shrink-0 rounded-full border border-[#14B8A6]/50 px-5 py-2.5 text-center text-sm font-semibold transition hover:bg-[#14B8A6] hover:text-black"
                                >
                                    Get directions
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}