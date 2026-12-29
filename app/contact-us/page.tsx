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

    const field = "mt-3 w-full rounded-xl border border-[#14B8A6]/30 bg-transparent px-4 py-3 outline-none focus:border-[#14B8A6]";

    return (
        <form id="project-form" onSubmit={handleSubmit} className="scroll-mt-28 space-y-7 rounded-3xl border border-[#14B8A6]/30 bg-gradient-to-b from-[#0a4f46] via-[#052621] to-black p-6 lg:p-[3vw]">
            <label className="block font-medium lg:text-lg">Full Name<input name="fullName" required autoComplete="name" className={field} /></label>
            <label className="block font-medium lg:text-lg">Email Address<input name="email" type="email" required autoComplete="email" className={field} /></label>
            <label className="block font-medium lg:text-lg">Phone Number<input name="phone" type="tel" required autoComplete="tel" className={field} /></label>
            <label className="block font-medium lg:text-lg">
                Service Interested In
                <select name="service" required defaultValue="" className={`${field} [&>option]:bg-black`}>
                    <option value="" disabled>Select a service</option>
                    {SERVICES.map((s) => <option key={s}>{s}</option>)}
                </select>
            </label>
            <div className="pt-4 text-center">
                <button disabled={status === "sending"} className="w-3/4 rounded-xl bg-gradient-to-r from-[#0f766e] to-[#0f766e]/10 py-3 font-semibold transition hover:to-[#0f766e] disabled:opacity-50">
                    {status === "sending" ? "Sending..." : "Submit"}
                </button>
                <p role="status" className="mt-3 text-sm text-white/70">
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
            <section className="bg-[radial-gradient(50%_60%_at_0%_40%,#06443c,transparent)] px-6 pb-16 pt-32 lg:pb-[8vw] lg:pt-[12vw]">
                <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.3fr_1fr]">
                    <div>
                        <h1 className="text-4xl font-semibold leading-tight lg:text-[4vw]">
                            Let&rsquo;s Build Something<br className="hidden sm:block" /> Exceptional Together
                        </h1>
                        <p className="mt-5 max-w-2xl text-[#14B8A6] lg:text-[1.4vw]">
                            Have a project in mind ? Our team is ready to turn your ideas into powerful digital solutions.
                        </p>
                        <a href="#project-form" className="mt-10 inline-block rounded-full bg-[#14B8A666] px-8 py-3 font-medium transition hover:bg-[#14B8A6] hover:text-black">
                            Start Your Project
                        </a>
                    </div>
                    <div role="img" aria-label="Robot holding a glowing sphere" className="ct-float aspect-[315/285] w-full max-w-xl justify-self-end rounded-bl-[18%] rounded-tr-[18%] border-b border-l border-[#14B8A6]/60 bg-[#06302b] bg-cover bg-center" style={bg(IMAGES.hero)} />
                </div>
            </section>

            {/* Highlights */}
            <section className="px-6 py-12">
                <Highlights />
            </section>

            {/* Get in touch */}
            <section className="px-6 py-16">
                <div className="mx-auto w-full max-w-7xl">
                    <h2 className="text-3xl font-bold lg:text-5xl">Get In Touch</h2>
                    <p className="mt-4 max-w-xl text-white/70 lg:text-xl">Partner with us to build the future of your business.</p>
                    <ul className="mt-10 grid gap-6 md:grid-cols-3 lg:gap-12">
                        {DETAILS.map((d) => (
                            <li key={d.title} className="rounded-2xl bg-gradient-to-b from-[#14B8A6]/50 to-indigo-500/40 p-px">
                                <div className="h-full min-h-40 rounded-[calc(1rem-1px)] bg-black p-6">
                                    <div className="flex items-center gap-3">
                                        <d.Icon aria-hidden="true" className="h-7 w-7 shrink-0 text-[#14B8A6]" />
                                        <h3 className="font-semibold lg:text-xl">{d.title}</h3>
                                    </div>
                                    <p className="mt-3 break-words pl-10 text-white/70">{d.value}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* Project form + map */}
            <section className="px-5 pb-16 sm:px-8 lg:pb-24">
                <div className="mx-auto grid w-full max-w-7xl gap-10 lg:grid-cols-2 lg:gap-8 xl:gap-12">
                    <div className="flex min-w-0 flex-col text-center lg:text-left">
                        <h2 className="text-2xl font-bold sm:text-3xl xl:text-4xl">Start Your Project Today!!</h2>
                        <p className="mx-auto mt-3 max-w-lg text-base text-white/70 sm:mt-4 sm:text-lg lg:mx-0 xl:text-2xl">
                            From concept to execution &mdash; we&rsquo;ve got you covered.
                        </p>


                        <h3 className="mb-4 mt-8 text-xl font-semibold sm:text-2xl lg:mb-5 lg:mt-14 xl:text-3xl">
                            Visit Our Office
                        </h3>

                        <div
                            className="relative w-full min-w-0 overflow-hidden rounded-2xl"
                            style={{
                                height: "clamp(280px, 45vw, 450px)",
                            }}
                        >
                            <iframe
                                title="Axepert Exhibits office location"
                                src={MAP_EMBED}
                                width="100%"
                                height="100%"
                                style={{
                                    width: "100%",
                                    height: "100%",
                                    border: 0,
                                    display: "block",
                                }}
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                allowFullScreen
                            />
                        </div>

                    </div>
                    <div className="mx-auto w-full min-w-0 max-w-2xl lg:max-w-none lg:pt-[min(9vw,120px)]">
                        <ProjectForm />
                    </div>
                </div>
            </section>
        </div>
    );
}