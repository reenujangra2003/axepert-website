"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import AELogo, { AEName } from "./AELogo";

const INTRO_MS = 3400;
const FADE_MS = 900;
const KEY = "ae-intro-time";
const ONE_HOUR = 60 * 60 * 1000;

// Page paint hone se pehle chalta hai: 1 ghante ke andar reload par intro nahi dikhega
const CHECK = `try {
  if (Date.now() - Number(localStorage.getItem("${KEY}")) < ${ONE_HOUR}) document.documentElement.classList.add("intro-seen");
  else localStorage.setItem("${KEY}", String(Date.now()));
} catch (e) {}`;

const links = [
  { href: "/", label: "Home" },
  { href: "/about-us", label: "About" },
  {
    href: "/#",
    label: "Segments",
    children: [
      { href: "/it-technology", label: "IT & Technology" },
      { href: "/event-facilitation", label: "Event Facilitation" },
      { href: "/sports-tech", label: "Sports Tech" },
    ],
  },
  { href: "/blogs", label: "Blog" },
];

export default function Header() {
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const pathname = usePathname();
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const current = links.find((l) => isActive(l.href))?.href;

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const root = document.documentElement;
    if (root.classList.contains("intro-seen")) {
      setLoading(false);
      return;
    }
    const hide = setTimeout(() => setLoading(false), INTRO_MS);
    // fade poora hone ke baad mark karo, taaki agle page par intro na aaye
    const mark = setTimeout(() => root.classList.add("intro-seen"), INTRO_MS + FADE_MS);
    return () => { clearTimeout(hide); clearTimeout(mark); };
  }, []);

  useEffect(() => {
    const lock = loading && !document.documentElement.classList.contains("intro-seen");
    document.body.style.overflow = lock ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [loading]);

  // header ka logo aur menu intro ke saath-saath fade in hote hain
  const fadeIn = `intro-fade transition-opacity duration-[900ms] ${loading ? "opacity-0" : "opacity-100"}`;

  return (
    <MotionConfig reducedMotion="user">
      <style>{`
        .intro-seen .intro-only { display: none; }
        .intro-seen .intro-fade { opacity: 1; }
      `}</style>
      <script dangerouslySetInnerHTML={{ __html: CHECK }} />

      {/* Intro: logo center mein banta hai aur wahin fade out hota hai */}
      <AnimatePresence>
        {loading && (
          <motion.div
            className="intro-only fixed inset-0 z-[80] grid place-items-center bg-black"
            exit={{ opacity: 0 }}
            transition={{ duration: FADE_MS / 1000, ease: "easeInOut" }}
          >
            <div className="flex w-60 flex-col items-center gap-4">
              <div className="aspect-[300/200] w-full">
                <AELogo draw />
              </div>
              <AEName />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <header className="absolute inset-x-0 top-0 z-[70] flex flex-col items-center gap-3 px-6 py-6 md:flex-row md:justify-between md:px-12">
        <Link href="/" aria-label="Axepert Exhibits home" className={`block aspect-[366/240] w-24 md:w-[120px] ${fadeIn}`}>
          <AELogo />
        </Link>

        <nav className={`flex flex-wrap items-center justify-center gap-3 ${fadeIn}`}>
          <div
            onMouseLeave={() => setHovered(null)}
            className="flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] p-1.5 backdrop-blur-md"
          >
            {links.map((l) => {
              const style = `relative rounded-full px-3 py-2 text-sm transition-colors md:px-5 ${isActive(l.href) ? "text-white" : "text-white/65 hover:text-white"}`;
              // highlight jo hover ke saath slide karta hai
              const pill = (hovered ?? current) === l.href && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-full bg-white/10"
                  transition={{ type: "spring", stiffness: 400, damping: 35 }}
                />
              );

              if (!l.children) {
                return (
                  <Link key={l.href} href={l.href} className={style} onMouseEnter={() => setHovered(l.href)}>
                    {pill}
                    <span className="relative">{l.label}</span>
                  </Link>
                );
              }

              return (
                <div
                  key={l.href}
                  className="relative"
                  onMouseEnter={() => setHovered(l.href)}
                  onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
                  onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
                  onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
                  onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
                >
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpen((v) => (window.matchMedia("(hover: hover)").matches ? true : !v))}
                    className={`flex items-center gap-1.5 ${style}`}
                  >
                    {pill}
                    <span className="relative">{l.label}</span>
                    <svg viewBox="0 0 12 12" className={`relative h-2.5 w-2.5 transition-transform ${open ? "rotate-180" : ""}`}>
                      <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
                    </svg>
                  </button>

                  <AnimatePresence>
                    {open && (
                      <div className="absolute left-1/2 top-full -translate-x-1/2 pt-3">
                        <motion.ul
                          initial={{ opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.2 }}
                          className="w-56 rounded-xl border border-white/10 bg-[#0a0f14]/95 p-2 backdrop-blur-xl"
                        >
                          {l.children.map((c) => (
                            <li key={c.href}>
                              <Link
                                href={c.href}
                                onClick={() => setOpen(false)}
                                className={`block rounded-lg px-3 py-2.5 text-sm hover:bg-white/5 hover:text-teal-300 ${pathname === c.href ? "text-teal-300" : "text-white/75"}`}
                              >
                                {c.label}
                              </Link>
                            </li>
                          ))}
                        </motion.ul>
                      </div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          <Link
            href="/contact-us"
            className="rounded-full bg-white px-5 py-2.5 text-sm font-medium text-black transition-colors hover:bg-teal-300"
          >
            Contact Us
          </Link>
        </nav>
      </header>
    </MotionConfig>
  );
}