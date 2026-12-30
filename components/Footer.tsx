import Image from "next/image";
import Link from "next/link";

const COLUMNS = [
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Our Segments", href: "/segments" },
      { label: "Blog", href: "/blog" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    title: "Segments",
    links: [
      { label: "Sports", href: "/segments/sports" },
      { label: "Events", href: "/segments/events" },
      { label: "IT & Tech", href: "/segments/it-tech" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Help Centre", href: "/help" },
      { label: "Documentation", href: "/docs" },
      { label: "FAQ\u2019s", href: "/faqs" },
      { label: "Technical Support", href: "/support" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-black via-[#042b27] to-black px-6 pt-20 text-white">
      {/* Upar glowing line */}
      <div className="absolute inset-x-0 top-0 mx-auto h-px max-w-4xl bg-gradient-to-r from-transparent via-[#14B8A6] to-transparent" />

      <div className="relative mx-auto max-w-6xl">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-3 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <Image src="/images/logo1.png" alt="Axepert Exhibits" width={64} height={48} className="h-12 w-auto" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/70">
              Innovation in action, excellence in execution.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#14B8A6] px-5 py-2.5 text-sm font-medium transition hover:bg-[#14B8A666]"
            >
              Request a Consultation <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>

          {COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="text-base font-semibold">{col.title}</h3>
              <span className="mt-2 block h-0.5 w-8 rounded-full bg-[#14B8A6]" />
              <ul className="mt-5 space-y-3 text-sm">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-block text-white/60 transition hover:translate-x-1 hover:text-[#14B8A6]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 py-7 text-sm text-white/70 md:flex-row">
          <p className="text-center">
            Copyright &copy; 2026 Axepert Exhibits. All Rights Reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link href="/terms" className="transition hover:text-[#14B8A6]">Terms &amp; Conditions</Link>
            <Link href="/privacy" className="transition hover:text-[#14B8A6]">Privacy Policy</Link>
            <a
              href="#top"
              aria-label="Back to top"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 transition hover:border-[#14B8A6] hover:text-[#14B8A6]"
            >
              &uarr;
            </a>
          </div>
        </div>
      </div>

      {/* Bada watermark */}
      <p
        aria-hidden="true"
        className="pointer-events-none select-none bg-gradient-to-b from-white/10 to-white/5 bg-clip-text text-center text-[17vw] font-extrabold leading-[0.85] tracking-tight text-transparent"
      >
        AXEPERT
      </p>
    </footer>
  );
}