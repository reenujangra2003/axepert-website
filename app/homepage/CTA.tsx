import Link from "next/link";

export default function CTA() {
  return (
    <section className="cta bg-black px-4 py-16 text-white lg:py-24">
      <style>{`
        .cta .beam { transform: translate(-50%, -50%); animation: cta-spin 7s linear infinite; }
        .cta .floor { animation: cta-floor 2.5s linear infinite; }
        @keyframes cta-spin { to { transform: translate(-50%, -50%) rotate(360deg); } }
        @keyframes cta-floor { to { background-position: 0 48px; } }
        @media (prefers-reduced-motion: reduce) { .cta .beam, .cta .floor { animation: none; } }
      `}</style>

      {/* Border par ghoomti roshni */}
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[36px] bg-white/10 p-[2px]">
        <div
          aria-hidden="true"
          className="beam absolute left-1/2 top-1/2 aspect-square w-[150%] bg-[conic-gradient(transparent_0_60%,#14B8A6_75%,#5eead4_80%,#6d4fd8_90%,transparent_100%)]"
        />

        <div className="relative isolate overflow-hidden rounded-[34px] bg-[#020807] px-6 py-20 text-center lg:py-28">
          {/* Upar se glow */}
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_0%,#14B8A655,transparent_60%)]" />
          {/* Niche 3D grid jo aage badhta hai */}
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-1/2 overflow-hidden [mask-image:linear-gradient(transparent,#000)]">
            <div className="floor absolute -inset-x-1/2 bottom-0 h-[200%] origin-bottom bg-[linear-gradient(#14B8A655_1px,transparent_1px),linear-gradient(90deg,#14B8A655_1px,transparent_1px)] bg-[length:48px_48px] [transform:perspective(400px)_rotateX(60deg)]" />
          </div>

          <h2 className="mx-auto max-w-4xl text-3xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            Let&rsquo;s Build Something{" "}
            <span className="bg-gradient-to-r from-[#5eead4] via-[#14B8A6] to-[#a78bfa] bg-clip-text text-transparent">
              Exceptional Together
            </span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base text-white/75 lg:text-xl">
            Partner with us to transform your digital vision into reality.
          </p>
          <Link
            href="/contact"
            className="mt-10 inline-block rounded-full bg-[#14B8A6] px-9 py-4 text-base font-semibold text-black shadow-[0_0_40px_-5px_#14B8A6] transition duration-300 hover:scale-105 hover:bg-[#5eead4]"
          >
            Request a Consultation
          </Link>
        </div>
      </div>
    </section>
  );
}