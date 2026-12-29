import Link from "next/link";

export default function CTA() {
  return (
    <section className="bg-black px-4 py-16 text-white lg:py-24">
      {/* Gradient border: teal se purple */}
      <div className="mx-auto max-w-7xl rounded-2xl bg-gradient-to-r from-[#14B8A6] via-[#3b82a6] to-[#6d4fd8] p-px">
        <div className="rounded-[calc(1rem-1px)] bg-[#020205] px-6 py-14 text-center lg:py-20">
          <h2 className="text-2xl font-bold sm:text-3xl lg:text-4xl">
            Let&rsquo;s Build Something Exceptional Together
          </h2>
          <p className="mx-auto mt-6 max-w-md text-base lg:text-2xl lg:leading-snug">
            Partner with us to transform your digital vision into reality.
          </p>
          <Link
            href="/contact"
            className="mt-12 inline-block rounded-full bg-[#14B8A666] px-6 py-3 text-sm font-semibold transition hover:bg-[#14B8A6] hover:text-black"
          >
            Request a Consultation
          </Link>
        </div>
      </div>
    </section>
  );
}