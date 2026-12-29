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
            <section
                className="flex min-h-[420px] items-center justify-center bg-cover bg-center px-5 lg:min-h-[min(67vw,800px)] lg:items-start lg:pt-[min(27vw,330px)]"
                style={img(IMAGES.hero, "radial-gradient(60% 45% at 85% 25%,#0d948855,transparent),radial-gradient(70% 50% at 15% 95%,#0d948844,transparent)")}
            >
                <h1 className="mx-auto w-full max-w-7xl text-center text-3xl font-medium uppercase sm:text-5xl lg:text-[min(4.3vw,56px)]">Event Facilitation</h1>
            </section>

            {/* DIAMOND COLLAGE */}
            <section className="relative mx-auto aspect-[550/586] w-full max-w-7xl [container-type:inline-size]">
                {/* Bada circuit diamond */}
                <div
                    aria-hidden="true"
                    className="absolute left-[-15.3%] top-[30.8cqw] h-[53.2cqw] w-[53.2cqw] rotate-45 overflow-hidden"
                >
                    <div className="absolute -inset-1/4 -rotate-45 bg-cover bg-center" style={img(IMAGES.heading)} />
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-[#011514]/60" />
                </div>

                <h2 className="absolute left-0 top-[52cqw] w-[45%] text-center text-[3.7cqw] font-semibold leading-[5.45cqw]">
                    Comprehensive Event
                    <br />
                    Management Features
                </h2>

                {/* 5 chhote diamonds */}
                <div aria-hidden="true">
                    {TILES.map((pos, i) => (
                        <div
                            key={pos}
                            className={`absolute h-[22.25cqw] w-[22.25cqw] rotate-45 overflow-hidden rounded-[0.7cqw] border border-[#14B8A6]/70 bg-black ${pos}`}
                        >
                            <div
                                className="h-full w-full -rotate-90 scale-[0.9] bg-contain bg-center bg-no-repeat"
                                style={{ backgroundImage: `url("${IMAGES.features[i]}")` }}
                            />
                        </div>
                    ))}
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