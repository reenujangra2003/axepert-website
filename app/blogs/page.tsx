"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";

// ===== IMAGES =====
const IMAGES = {
    hero: "/images/blog-hero.png",
    featured: "/images/blog-feature.png",
    post1: "/images/blog1.png",
    post2: "/images/blog2.png",
    post3: "/images/blog3.png",
};

const CATEGORIES = ["All", "Technology", "Design", "Development", "Marketing", "Business"];

const FEATURED = {
    tag: "Artificial Intelligence",
    title: "The Rise Of AI: What You Need To Know",
    text: "Discover the latest advancements in artificial intelligence and how they are transforming industries worldwide.",
    href: "/blog/rise-of-ai",
};

const POSTS = [
    {
        title: "AI Integration: Transforming Modern Software Solutions",
        text: "Technology is making events smarter, more interactive, and data-driven through digital platforms and real-time engagement tools.",
        category: "Technology",
        image: IMAGES.post1,
        href: "/blog/post-1",
    },
    {
        title: "How Data-Driven Marketing Boosts ROI",
        text: "Using analytics and customer insights helps businesses target better, convert faster, and maximize returns.",
        category: "Design",
        image: IMAGES.post2,
        href: "/blog/post-2",
    },
    {
        title: "How Technology is Transforming Modern Events",
        text: "AI enhances software with automation, smarter decisions, and scalable performance.",
        category: "Development",
        image: IMAGES.post3,
        href: "/blog/post-3",
    },
];

const bg = (path: string) => ({ backgroundImage: `url("${path}")` });

// ===== NEWSLETTER =====
function Newsletter() {
    const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const form = e.currentTarget;
        setStatus("sending");
        try {
            const res = await fetch("/api/subscribe", {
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

    return (
        <form onSubmit={handleSubmit} className="mx-auto mt-6 w-full max-w-md">
            <div className="flex flex-col gap-3 sm:flex-row">
                <input
                    name="email"
                    type="email"
                    required
                    aria-label="Email address"
                    placeholder="Enter your email"
                    className="w-full min-w-0 rounded-full border border-[#14B8A6]/40 bg-transparent px-6 py-3 text-base outline-none transition focus:border-[#14B8A6] sm:flex-1"
                />
                <button
                    disabled={status === "sending"}
                    className="rounded-full border border-[#14B8A6]/50 px-8 py-3 text-sm font-medium transition hover:bg-[#14B8A6]/20 disabled:opacity-50"
                >
                    {status === "sending" ? "Sending..." : "Subscribe"}
                </button>
            </div>
            <p role="status" className="mt-3 text-sm text-white/70">
                {status === "sent" && "Thank you for subscribing!"}
                {status === "error" && "Could not subscribe. Please try again."}
            </p>
        </form>
    );
}

// ===== MAIN BLOG PAGE =====
export default function BlogPage() {
    const [active, setActive] = useState("All");
    const posts = active === "All" ? POSTS : POSTS.filter((p) => p.category === active);

    return (
        <div className="blog-page w-full overflow-hidden bg-black text-white">
            <style>{`
        .blog-page .bp-float { animation: bp-float 6s ease-in-out infinite; }
        @keyframes bp-float { 50% { translate: 0 -12px; } }
        .blog-page .bp-scroll { scrollbar-width: none; }
        .blog-page .bp-scroll::-webkit-scrollbar { display: none; }
        @media (prefers-reduced-motion: reduce) {
          .blog-page .bp-float { animation: none; }
        }
      `}</style>

            {/* ================= HERO ================= */}
            <section className="relative w-full overflow-hidden bg-black">
                <style>{`
                    @keyframes bp-rise { from { opacity: 0; translate: 0 24px; } to { opacity: 1; translate: 0 0; } }
                    @keyframes bp-orbit { to { rotate: 360deg; } }
                    .bp-rise { animation: bp-rise .9s cubic-bezier(.22,1,.36,1) both; }
                    @media (prefers-reduced-motion: reduce) { .bp-rise, .bp-orbit { animation: none !important; } }
                `}</style>

                {/* background: grid + glow */}
                <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[length:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
                <div aria-hidden="true" className="absolute -right-32 top-0 h-[36rem] w-[36rem] rounded-full bg-[#14B8A6]/20 blur-[120px]" />

                <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-5 pb-16 pt-32 sm:px-8 lg:min-h-[85svh] lg:grid-cols-[1.15fr_1fr] lg:px-10">
                    <div className="text-center lg:text-left">
                        <p className="bp-rise inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-xs font-medium uppercase tracking-[0.25em] text-white/70">
                            <span className="h-2 w-2 rounded-full bg-[#14B8A6]" />
                            Our Blog
                        </p>
                        <h1 className="bp-rise mt-6 text-4xl font-bold leading-[1.1] tracking-tight [animation-delay:.12s] sm:text-5xl xl:text-6xl">
                            Where innovation meets{" "}
                            <span className="font-[family-name:var(--font-accent)] font-normal italic text-[#5eead4]">insights</span>{" "}
                            and ideas turn into{" "}
                            <span className="font-[family-name:var(--font-accent)] font-normal italic text-[#5eead4]">impact.</span>
                        </h1>
                        <div className="bp-rise mt-9 [animation-delay:.28s]">
                            <Link href={FEATURED.href} className="group inline-flex items-center gap-3 rounded-full bg-[#14B8A6] px-7 py-3.5 text-sm font-semibold text-black transition hover:bg-[#5eead4]">
                                Read featured story
                                <span aria-hidden="true" className="transition group-hover:translate-x-1">→</span>
                            </Link>
                        </div>
                    </div>

                    <div aria-hidden="true" className="bp-rise relative mx-auto flex aspect-square w-full max-w-[20rem] items-center justify-center [animation-delay:.2s] sm:max-w-md lg:max-w-lg">
                        <div className="bp-orbit absolute inset-0 rounded-full border border-[#14B8A6]/30 [animation:bp-orbit_20s_linear_infinite]">
                            <span className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#5eead4] shadow-[0_0_16px_4px_rgba(94,234,212,0.7)]" />
                        </div>
                        <div className="bp-orbit absolute inset-[6%] rounded-full border border-dashed border-white/15 [animation:bp-orbit_32s_linear_infinite_reverse]">
                            <span className="absolute bottom-0 left-1/2 h-2 w-2 -translate-x-1/2 translate-y-1/2 rounded-full bg-white shadow-[0_0_12px_3px_rgba(255,255,255,0.6)]" />
                        </div>
                        <div className="bp-float h-[78%] w-[78%] rounded-full bg-cover bg-center shadow-[0_40px_100px_-30px_rgba(20,184,166,0.7)]" style={bg(IMAGES.hero)} />
                    </div>
                </div>
            </section>

            {/* ================= FEATURED BLOG ================= */}
            <section className="w-full px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
                <div className="mx-auto w-full max-w-7xl">
                    <div className="flex items-center gap-4">
                        <h2 className="text-sm font-medium uppercase tracking-[0.3em] text-[#5eead4]">Featured Blog</h2>
                        <span className="h-px flex-1 bg-white/15" />
                    </div>

                    <article className="group grid items-center gap-10 border-b border-white/15 py-10 lg:grid-cols-2 lg:gap-16 lg:py-14">
                        <div className="order-2 lg:order-1">
                            <p className="text-sm text-white/50">{FEATURED.tag}</p>
                            <h3 className="mt-4 font-[family-name:var(--font-accent)] text-4xl leading-[1.05] sm:text-5xl xl:text-7xl">
                                {FEATURED.title}
                            </h3>
                            <p className="mt-6 max-w-lg text-base leading-relaxed text-white/65 lg:text-lg">{FEATURED.text}</p>
                            <Link href={FEATURED.href} className="mt-8 inline-block border-b border-[#5eead4] pb-1 text-base font-semibold transition hover:text-[#5eead4]">
                                Read the article →
                            </Link>
                        </div>

                        <Link href={FEATURED.href} aria-label={FEATURED.title} className="order-1 block overflow-hidden rounded-2xl lg:order-2">
                            <div
                                className="aspect-[4/3] bg-[#0b0d1c] bg-cover bg-center transition duration-700 group-hover:scale-[1.04]"
                                style={bg(IMAGES.featured)}
                            />
                        </Link>
                    </article>
                </div>
            </section>

            {/* ================= CATEGORIES & POSTS ================= */}
            <section className="w-full px-5 py-12 sm:px-8 lg:px-10 lg:py-20">
                <style>{`
        @keyframes bp-card { from { opacity: 0; translate: 0 20px; } to { opacity: 1; translate: 0 0; } }
        .bp-card { animation: bp-card .6s cubic-bezier(.22,1,.36,1) both; }
        @media (prefers-reduced-motion: reduce) { .bp-card { animation: none; } }
    `}</style>

                <div className="mx-auto w-full max-w-7xl">
                    <h2 className="text-3xl font-bold tracking-tight lg:text-5xl">
                        Latest{" "}
                        <span className="font-[family-name:var(--font-accent)] font-normal italic text-[#5eead4]">articles</span>
                    </h2>

                    <div className="bp-scroll mt-8 flex gap-2 overflow-x-auto pb-1">
                        {CATEGORIES.map((c) => {
                            const count = c === "All" ? POSTS.length : POSTS.filter((p) => p.category === c).length;
                            return (
                                <button
                                    key={c}
                                    type="button"
                                    aria-pressed={active === c}
                                    onClick={() => setActive(c)}
                                    className={`shrink-0 rounded-full border px-5 py-2.5 text-sm font-medium transition ${active === c ? "border-white bg-white text-black" : "border-white/15 text-white/70 hover:border-white/50 hover:text-white"}`}
                                >
                                    {c}
                                </button>
                            );
                        })}
                    </div>

                    <div className="mt-10 grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                        {posts.map((p, i) => (
                            <article key={`${active}-${p.href}`} className="bp-card" style={{ animationDelay: `${i * 0.1}s` }}>
                                <Link href={p.href} className="group flex h-full flex-col">
                                    <div className="relative overflow-hidden rounded-3xl">
                                        <div role="img" aria-label={p.title} className="aspect-[4/3] bg-[#06302b] bg-cover bg-center transition duration-700 group-hover:scale-105" style={bg(p.image)} />
                                        <span className="absolute left-4 top-4 rounded-full bg-black/60 px-3 py-1 text-xs font-medium backdrop-blur-md">{p.category}</span>
                                        <span aria-hidden="true" className="absolute bottom-4 right-4 flex h-11 w-11 translate-y-3 items-center justify-center rounded-full bg-[#5eead4] text-black opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">→</span>
                                    </div>
                                    <h3 className="mt-5 text-xl font-semibold leading-snug transition group-hover:text-[#5eead4]">{p.title}</h3>
                                    <p className="mt-3 text-sm leading-relaxed text-white/60 sm:text-base">{p.text}</p>
                                    <span className="mt-auto pt-5 text-sm font-semibold text-[#14B8A6]">Read More</span>
                                </Link>
                            </article>
                        ))}
                    </div>

                    {posts.length === 0 && (
                        <p className="mt-10 rounded-3xl border border-dashed border-white/15 py-16 text-center text-white/60">No articles in this category yet.</p>
                    )}

                    {/* ================= NEWSLETTER ================= */}
                    <div className="relative mt-20 overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#06302b] via-[#041513] to-black px-6 py-14 text-center lg:py-20">
                        <div aria-hidden="true" className="absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-[#14B8A6]/30 blur-[90px]" />
                        <div className="relative">
                            <h2 className="mx-auto max-w-2xl text-2xl font-bold tracking-tight lg:text-4xl">
                                Stay Updated With Our Latest{" "}
                                <span className="font-[family-name:var(--font-accent)] font-normal italic text-[#5eead4]">Insights</span>
                            </h2>
                            <Newsletter />
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}