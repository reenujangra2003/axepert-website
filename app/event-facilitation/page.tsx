import Link from "next/link";
import { BarChart3, Bookmark, KeyRound, Lock, MonitorSmartphone, ShieldCheck, Ticket, User, Zap } from "lucide-react";

// ===== BACKGROUND IMAGES =====
// Files public/images/ mein rakho. Naam ya extension alag ho to yahin badlo.
const IMAGES = {
    hero: "/images/event-hero.png",
    heading: "/images/event-circuit.png", // "Comprehensive..." text ke peeche
    features: [1, 2, 3, 4, 5].map((n) => `/images/event-feature${n}.png`), // side wale diamonds
    network: "/images/event-network.png", // hexagons ke peeche
    cta: "/images/event-cta.png", // aakhri section
};

// Image na mile to peeche wala gradient dikhta hai
const img = (path: string, fallback = "linear-gradient(135deg,#0b3d3a,#010807)") => ({
    backgroundImage: `url("${path}"), ${fallback}`,
});

// [left, top]: barabar gap wala grid
const TILES = [
    "left-[55.5%] top-[12.9cqw]", // 1: checklist
    "left-[38.8%] top-[29.6cqw]", // 2: clock + chart
    "left-[72.2%] top-[29.6cqw]", // 3: megaphone
    "left-[55.5%] top-[46.3cqw]", // 4: magnifier
    "left-[38.8%] top-[63cqw]", // 5: QR code
];

const FEATURES = [
    { title: "Visitor Management", Icon: Ticket, text: "Seamlessly register guests, issue entry passes, and manage event check-ins with a fast and organized digital system." },
    { title: "Delegate Management", Icon: User, text: "Efficiently manage official delegates, technical staff, and representatives with streamlined registration and coordination tools." },
    { title: "Access Management", Icon: KeyRound, text: "Secure restricted areas using smart technologies like QR codes, digital badges, and RFID authentication." },
    { title: "Security & Surveillance", Icon: ShieldCheck, text: "Enhance event safety with integrated monitoring systems and real-time security management tools." },
    { title: "Accreditation Management", Icon: Bookmark, text: "Generate and control accreditation badges for athletes, media personnel, officials, and event staff." },
];

const REASONS = [
    { title: "Multi-Platform Access", Icon: MonitorSmartphone, text: "Manage operations from any device, anywhere.", pos: "lg:left-[17%] lg:top-[5.2cqw]" },
    { title: "Efficient Operations", Icon: Zap, text: "Reduce manual work with automated event management.", pos: "lg:left-[58%] lg:top-0" },
    { title: "High Security", Icon: Lock, text: "Protect venues with verified access for authorized users.", pos: "lg:left-[19.8%] lg:top-[32.6cqw]" },
    { title: "Data Analytics", Icon: BarChart3, text: "Real-time insights into event performance.", pos: "lg:left-[61.4%] lg:top-[29.3cqw]" },
];

const wrap = "relative mx-auto max-w-7xl [container-type:inline-size]";
const primary = "inline-block rounded-full bg-gradient-to-r from-[#0d5a52] to-[#06302c] px-10 py-2.5 text-sm font-medium transition hover:from-[#14B8A6] hover:to-[#14B8A6] hover:text-black";
const hex = "[clip-path:polygon(25%_0,75%_0,100%_50%,75%_100%,25%_100%,0_50%)]";

export default function EventFacilitationPage() {
    return (
        <div className="overflow-hidden bg-black text-white">
            {/* HERO */}
            <section className="relative flex min-h-svh flex-col justify-end overflow-hidden bg-[#030808] text-white">
                <style>{`
                    @keyframes ev-rise { from { opacity: 0; translate: 0 28px; } to { opacity: 1; translate: 0 0; } }
                    @keyframes ev-sway { from { rotate: var(--from); } to { rotate: var(--to); } }
                    .ev-rise { animation: ev-rise .9s cubic-bezier(.22,1,.36,1) both; }
                    .ev-beam { transform-origin: top center; rotate: var(--from); animation: ev-sway 7s ease-in-out infinite alternate; }
                    @media (prefers-reduced-motion: reduce) { .ev-rise, .ev-beam { animation: none; } }
                `}</style>

                {/* BACKGROUND */}
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
                    {/* light beams */}
                    {[
                        { left: "12%", from: "-34deg", to: "-18deg", delay: "0s" },
                        { left: "38%", from: "-10deg", to: "6deg", delay: "-3s" },
                        { left: "62%", from: "10deg", to: "-6deg", delay: "-5s" },
                        { left: "88%", from: "34deg", to: "18deg", delay: "-2s" },
                    ].map((b) => (
                        <div
                            key={b.left}
                            className="ev-beam absolute -top-10 h-[95%] w-48 -translate-x-1/2 blur-2xl sm:w-72"
                            style={{ left: b.left, animationDelay: b.delay, "--from": b.from, "--to": b.to } as React.CSSProperties}
                        >
                            <div className="h-full w-full bg-gradient-to-b from-[#5eead4]/45 via-[#14B8A6]/12 to-transparent [clip-path:polygon(46%_0,54%_0,100%_100%,0_100%)]" />
                        </div>
                    ))}

                    {/* stage floor grid */}
                    <div className="absolute inset-x-[-50%] bottom-0 h-1/2 bg-[linear-gradient(rgba(94,234,212,.18)_1px,transparent_1px),linear-gradient(90deg,rgba(94,234,212,.18)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:linear-gradient(to_top,black,transparent)] [transform:perspective(500px)_rotateX(60deg)] [transform-origin:bottom]" />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                </div>

                {/* CONTENT */}
                <div className="relative mx-auto w-full max-w-7xl px-5 pb-8 pt-32 sm:px-8 lg:pb-12">
                    <p className="ev-rise inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/40 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.25em] text-white/80 backdrop-blur-md">
                        <span className="h-2 w-2 rounded-full bg-[#14B8A6]" />
                        Our Segment
                    </p>

                    <h1 className="ev-rise mt-6 text-4xl font-bold leading-[1.05] tracking-tight [animation-delay:.12s] sm:text-6xl lg:text-8xl">
                        Event{" "}
                        <span className="font-[family-name:var(--font-accent)] font-normal italic text-[#5eead4]">Facilitation</span>
                    </h1>

                    <p className="ev-rise mt-5 max-w-xl text-base leading-relaxed text-white/75 [animation-delay:.24s] lg:text-lg">
                        Smart technology designed to simplify sports event management and enhance operational efficiency.
                    </p>

                    <div className="ev-rise mt-8 flex flex-wrap gap-3 [animation-delay:.36s]">
                        <Link href="/contact" className="rounded-full bg-[#14B8A6] px-7 py-3.5 text-sm font-semibold text-black transition hover:bg-[#5eead4]">
                            Book A Demo
                        </Link>
                        <a href="#features" className="rounded-full border border-white/25 px-7 py-3.5 text-sm font-semibold backdrop-blur-md transition hover:border-white">
                            Explore Features ↓
                        </a>
                    </div>

                    <ul className="ev-rise mt-12 grid grid-cols-2 gap-x-4 gap-y-5 border-t border-white/15 pt-6 [animation-delay:.48s] sm:grid-cols-3 lg:grid-cols-5">
                        {FEATURES.map(({ title, Icon }) => (
                            <li key={title} className="flex items-center gap-3 text-sm text-white/75">
                                <Icon aria-hidden="true" className="h-5 w-5 shrink-0 text-[#5eead4]" />
                                {title}
                            </li>
                        ))}
                    </ul>
                </div>
            </section>


            {/* DIAMOND COLLAGE */}
           <section className="relative mx-auto w-full max-w-6xl px-4 py-16">
    <style>{`
        @keyframes ft-flow { to { stroke-dashoffset: -100; } }
        .ft-flow { stroke-dasharray: 12 88; animation: ft-flow 3s linear infinite; }
        @media (prefers-reduced-motion: reduce) { .ft-flow { animation: none; opacity: 0; } }
    `}</style>

    {/* Heading */}
    <div className="text-center">
        <h2 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            Comprehensive Event Management{" "}
            <span className="font-[family-name:var(--font-accent)] font-normal italic text-[#5eead4]">Features</span>
        </h2>
        <span aria-hidden="true" className="mx-auto mt-5 block h-px w-32 bg-gradient-to-r from-transparent via-[#5eead4] to-transparent" />
    </div>

    <div className="relative mt-10 lg:mt-14 lg:aspect-[1000/620]">
        {/* Connecting lines */}
        <svg aria-hidden="true" viewBox="0 0 1000 620" className="absolute inset-0 hidden h-full w-full lg:block" fill="none">
            {["M500 320V70", "M500 320L850 235", "M500 320L720 540", "M500 320L280 540", "M500 320L150 235"].map((d) => (
                <g key={d}>
                    <path d={d} stroke="#14B8A6" strokeOpacity=".3" />
                    <path d={d} pathLength={100} stroke="#5eead4" strokeWidth="2.5" strokeLinecap="round" className="ft-flow" />
                </g>
            ))}
        </svg>

        {/* Center hub */}
        <div aria-hidden="true" className="absolute left-1/2 top-[51.6%] hidden w-[22%] -translate-x-1/2 -translate-y-1/2 lg:block">
            <div className="aspect-square rotate-45 overflow-hidden rounded-3xl border border-[#5eead4]/60 shadow-[0_0_80px_rgba(20,184,166,.4)]">
                <div className="h-full w-full -rotate-45 scale-150 bg-cover bg-center" style={img(IMAGES.heading)} />
            </div>
        </div>

        {/* Feature cards */}
        <ul className="grid gap-4 sm:grid-cols-2 lg:absolute lg:inset-0 lg:block">
            {FEATURES.slice(0, 5).map(({ title, Icon }, i) => {
                const [x, y] = [["50%", "11.3%"], ["85%", "37.9%"], ["72%", "87.1%"], ["28%", "87.1%"], ["15%", "37.9%"]][i];
                return (
                    <li
                        key={title}
                        className="lg:absolute lg:left-[var(--x)] lg:top-[var(--y)] lg:w-60 lg:-translate-x-1/2 lg:-translate-y-1/2"
                        style={{ "--x": x, "--y": y } as React.CSSProperties}
                    >
                        <div className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-[#041211]/90 p-4 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-[#5eead4]/70 hover:shadow-[0_0_40px_rgba(94,234,212,.25)]">
                            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-[#14B8A6]/15 text-[#5eead4] transition group-hover:bg-[#14B8A6] group-hover:text-black">
                                <Icon aria-hidden="true" className="h-6 w-6" />
                            </span>
                            <div>
                                <p className="text-xs text-white/40">0{i + 1}</p>
                                <h3 className="text-sm font-semibold leading-snug">{title}</h3>
                            </div>
                        </div>
                    </li>
                );
            })}
        </ul>
    </div>
</section>

            {/* HEXAGON FEATURES */}
            <section
                className="relative isolate bg-cover bg-bottom px-4 py-14"
                style={img(IMAGES.network, "radial-gradient(90% 40% at 50% 90%,#0d948840,transparent)")}
            >
                {/* Dark overlay */}
                <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-black via-black/80 to-black" />

                <div className="mx-auto max-w-7xl">
                    <ul className="mx-auto flex max-w-4xl flex-wrap justify-center gap-x-[5%] gap-y-6">
                        {FEATURES.map(({ title, text, Icon }) => (
                            <li key={title} className={`aspect-[400/340] w-full max-w-[400px] bg-[#14B8A6]/25 p-px md:w-[45%] ${hex}`}>
                                <div className={`flex h-full flex-col items-center justify-center bg-black px-[13%] text-center ${hex}`}>
                                    <Icon aria-hidden="true" className="h-9 w-9 text-[#14B8A6]" />
                                    <h3 className="mt-3 text-base font-semibold">{title}</h3>
                                    <p className="mt-2 text-xs leading-relaxed text-[#14B8A6] sm:text-[13px]">{text}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                    <div className="mt-10 text-center">
                        <Link href="/contact" className={primary}>Learn More</Link>
                    </div>
                </div>
            </section>

            {/* WHY USE */}
            <section className="px-6 py-20">
                <div className="mx-auto max-w-7xl">
                    <h2 className="text-center text-2xl font-bold lg:text-4xl">Why use our system ?</h2>
                    <p className="mx-auto mt-4 max-w-md text-center text-sm leading-7 text-white/75">
                        Smart technology designed to simplify sports event management and enhance operational efficiency.
                    </p>

                    <div className={`${wrap} mt-10 lg:h-[46cqw]`}>
                        <svg aria-hidden="true" viewBox="0 0 100 100" className="mx-auto w-56 lg:absolute lg:left-[29%] lg:top-[2.3cqw] lg:w-[43%]">
                            <defs>
                                <linearGradient id="globe" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0" stopColor="#14B8A6" />
                                    <stop offset="1" stopColor="#000" />
                                </linearGradient>
                            </defs>
                            <circle cx="50" cy="50" r="50" fill="url(#globe)" />
                            <path d="M7 47 Q10 28 28 14 Q48 19 61 32 Q30 32 7 47Z M64 11 Q84 20 90 37 Q78 32 68 32 Q68 20 64 11Z M69 40 Q85 55 89 70 Q72 92 52 93 Q68 70 69 40Z" />
                        </svg>

                        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-0 lg:block">
                            {REASONS.map(({ title, text, Icon, pos }) => (
                                <li key={title} className={`flex flex-col items-center justify-center rounded-xl border-b-4 border-[#14B8A6]/50 bg-gradient-to-b from-[#12a594] to-[#021210] p-4 text-center lg:absolute lg:h-[12cqw] lg:w-[24.2%] lg:p-[1cqw] ${pos}`}>
                                    <h3 className="flex items-center gap-2 text-sm font-semibold lg:text-[1.25cqw]">
                                        <Icon aria-hidden="true" className="h-4 w-4 shrink-0" /> {title}
                                    </h3>
                                    <p className="mt-2 text-xs leading-relaxed text-white/85 lg:text-[1.05cqw]">{text}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section
                className="bg-cover bg-center px-6 py-20 text-center"
                style={img(IMAGES.cta, "radial-gradient(30% 25% at 12% 50%,#0d948855,transparent),radial-gradient(30% 25% at 85% 80%,#0d948855,transparent),linear-gradient(#021413,#021413)")}
            >
                <div className="mx-auto max-w-7xl">
                    <h2 className="text-2xl font-bold lg:text-4xl lg:leading-[1.25]">
                        Ready to Simplify Event Access
                        <br />
                        &amp; Management?
                    </h2>
                    <div className="mt-10 flex flex-wrap justify-center gap-5">
                        <Link href="/contact" className={primary}>Book A Demo</Link>
                        <Link href="/contact" className="rounded-full border border-[#14B8A6]/50 px-10 py-2.5 text-sm font-medium transition hover:bg-[#14B8A6]/20">Contact Us</Link>
                    </div>
                </div>
            </section>
        </div>
    );
}