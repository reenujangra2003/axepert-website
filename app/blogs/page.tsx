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
            <section className="relative w-full overflow-hidden bg-[repeating-linear-gradient(90deg,#010807_0,#052521_8.33vw,#010807_8.33vw)]">
                <div className="relative mx-auto flex w-full max-w-7xl flex-col-reverse items-center gap-6 px-5 pb-10 pt-24 text-center sm:flex-row sm:justify-between sm:px-8 sm:pb-14 sm:text-left lg:min-h-[min(48vw,640px)] lg:px-10 lg:py-20">
                    <div className="w-full sm:w-[55%] lg:w-1/2">
                        <p className="text-lg font-semibold text-[#14B8A6] sm:text-2xl lg:text-[clamp(1.75rem,2.8vw,2.25rem)]">Our Blog-</p>
                        <h1 className="mt-2 text-3xl font-semibold leading-[1.15] lg:text-[clamp(2.25rem,3.6vw,3rem)]">
                            Where innovation meets insights and ideas turn into impact.
                        </h1>
                    </div>
                    <div
                        aria-hidden="true"
                        className="bp-float aspect-square w-[65%] max-w-[280px] shrink-0 rounded-full bg-cover bg-center sm:w-[40%] sm:max-w-none lg:w-[42%]"
                        style={bg(IMAGES.hero)}
                    />
                </div>
            </section>

            {/* ================= FEATURED BLOG ================= */}
            <section className="w-full px-5 py-10 sm:px-8 sm:py-14 lg:px-10 lg:py-16">
                <div className="mx-auto w-full max-w-7xl">
                    <h2 className="mb-6 text-2xl font-bold sm:mb-8 lg:text-4xl">Featured Blog</h2>
                    <article className="grid w-full overflow-hidden rounded-2xl border border-white/30 lg:grid-cols-[45%_1fr]">
                        <div
                            role="img"
                            aria-label={FEATURED.title}
                            className="aspect-[16/9] bg-[#0b0d1c] bg-cover bg-center lg:aspect-auto lg:min-h-[420px]"
                            style={bg(IMAGES.featured)}
                        />
                        <div className="flex flex-col items-start justify-center gap-4 p-5 sm:gap-5 sm:p-8 xl:gap-6 xl:p-10">
                            <span className="rounded-full bg-gradient-to-r from-[#0f766e] to-transparent px-5 py-2 text-sm font-semibold sm:text-base xl:px-7 xl:py-3 xl:text-xl">
                                {FEATURED.tag}
                            </span>
                            <h3 className="text-2xl font-semibold leading-tight sm:text-3xl xl:text-4xl">{FEATURED.title}</h3>
                            <p className="max-w-xl text-base leading-relaxed text-white/70 sm:text-lg xl:text-2xl">{FEATURED.text}</p>
                            <Link
                                href={FEATURED.href}
                                className="rounded-full bg-gradient-to-r from-[#0f766e] to-[#0f766e]/10 px-6 py-3 text-base font-semibold transition hover:to-[#0f766e] xl:px-7 xl:py-4 xl:text-xl"
                            >
                                Read More
                            </Link>
                        </div>
                    </article>
                </div>
            </section>

            {/* ================= CATEGORIES & POSTS ================= */}
            <section className="w-full px-5 pb-12 sm:px-8 sm:pb-16 lg:px-10 lg:pb-20">
                <div className="mx-auto w-full max-w-7xl">
                    <div className="bp-scroll flex w-full items-center gap-2 overflow-x-auto rounded-full border border-[#14B8A6]/50 p-1 lg:justify-between">
                        {CATEGORIES.map((c) => (
                            <button
                                key={c}
                                type="button"
                                aria-pressed={active === c}
                                onClick={() => setActive(c)}
                                className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition sm:px-5 sm:text-base lg:py-2.5 lg:text-xl ${active === c ? "bg-gradient-to-b from-[#14B8A6] to-[#0b4a42] lg:px-10" : "hover:bg-white/10"}`}
                            >
                                {c}
                            </button>
                        ))}
                    </div>

                    <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-7">
                        {posts.map((p) => (
                            <article
                                key={p.href}
                                className="group overflow-hidden rounded-2xl bg-gradient-to-b from-[#14B8A6]/60 to-indigo-500/50 p-px transition duration-300 hover:-translate-y-2"
                            >
                                <div className="flex h-full flex-col overflow-hidden rounded-[calc(1rem-1px)] bg-black">
                                    <div role="img" aria-label={p.title} className="aspect-[16/9] bg-[#06302b] bg-cover bg-center" style={bg(p.image)} />
                                    <div className="flex flex-1 flex-col p-4 sm:p-5 lg:p-6">
                                        <h3 className="text-lg font-semibold leading-snug text-[#14B8A6] xl:text-xl">{p.title}</h3>
                                        <p className="mt-3 text-base leading-relaxed text-white/70">{p.text}</p>
                                        <Link href={p.href} className="mt-auto flex items-center gap-2 pt-6 text-base font-semibold transition group-hover:text-[#14B8A6]">
                                            Read More
                                            <span aria-hidden="true" className="text-[#14B8A6]">→</span>
                                        </Link>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>

                    {posts.length === 0 && (
                        <p className="mt-12 text-center text-white/60">No articles in this category yet.</p>
                    )}

                    {/* ================= NEWSLETTER ================= */}
                    <div className="mt-12 border-t border-[#14B8A6]/30 pt-8 text-center sm:mt-16 sm:pt-10 lg:mt-20 lg:pt-12">
                        <h2 className="text-2xl font-bold lg:text-4xl">
                            Stay Updated With Our Latest <span className="text-[#14B8A6]">Insights</span>
                        </h2>
                        <Newsletter />
                    </div>
                </div>
            </section>
        </div>
    );
}