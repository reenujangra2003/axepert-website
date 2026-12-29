"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

type NavLink = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about-us" },
  {
    label: "Segments",
    href: "/#",
    children: [
      { label: "IT & Digital Solutions", href: "/it-digital" },
      { label: "Event Tech & Facilitation", href: "/event-tech" },
      { label: "Sports Softwares", href: "/sports-software" },
    ],
  },
  { label: "Blog", href: "/blogs" },
];

function Chevron({ className = "" }: { className?: string }) {
  return (
    <svg className={`h-3 w-3 ${className}`} viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const linkColor = (href: string) => {
    const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
    return active ? "text-[#14B8A6]" : "text-white/80 hover:text-white";
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3">
      <nav className="mx-auto max-w-4xl rounded-2xl border border-white/15 bg-black/60 px-4 py-2 backdrop-blur-md">
        <div className="flex items-center justify-between gap-6">
          <Link href="/" onClick={closeMenu} aria-label="Home">
            <Image src="/images/logo.png" alt="Logo" width={70} height={82} className=" h-12 w-auto" priority />
          </Link>

          {/* Desktop links */}
          <ul className="hidden items-center gap-10 text-sm md:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.label} className="group relative">
                <Link href={link.href} className={`flex items-center gap-1 py-2 transition text-xl ${linkColor(link.href)}`}>
                  {link.label}
                  {link.children && <Chevron className="transition group-hover:rotate-180" />}
                </Link>

                {link.children && (
                  <ul className="invisible absolute left-0 top-full w-56 rounded-xl border border-white/15 bg-black/90 p-2 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                    {link.children.map((child) => (
                      <li key={child.href}>
                        <Link href={child.href} className="block rounded-lg px-3 py-2 text-white/80 hover:bg-white/10 hover:text-white">
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>

          <Link
            href="/contact-us"
            className="hidden rounded-lg border border-white/20 bg-[#14B8A666] px-4 py-2 text-xl text-white transition hover:brightness-110 md:block"
          >
            Contact Us
          </Link>

          {/* Mobile toggle */}
          <button
            type="button"
            className="p-2 text-white md:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-label="Toggle menu"
          >
            <span className="text-xl leading-none">{menuOpen ? "✕" : "☰"}</span>
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <ul className="mt-2 space-y-1 border-t border-white/10 pt-3 text-sm md:hidden">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <Link href={link.href} onClick={closeMenu} className={`block py-2 ${linkColor(link.href)}`}>
                  {link.label}
                </Link>
                {link.children?.map((child) => (
                  <Link key={child.href} href={child.href} onClick={closeMenu} className="block py-1.5 pl-4 text-white/60">
                    {child.label}
                  </Link>
                ))}
              </li>
            ))}
            <li>
              <Link href="/contact-us" onClick={closeMenu} className="mt-2 block rounded-lg bg-[#14B8A666] py-4 text-center text-white">
                Contact Us
              </Link>
            </li>
          </ul>
        )}
      </nav>
    </header>
  );
}