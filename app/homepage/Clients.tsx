// Logos public/images/ mein client1.png se client12.png tak rakho
const CLIENTS = Array.from({ length: 12 }, (_, i) => `/images/client${i + 1}.png`);

export default function Clients() {
  return (
    <section className="relative isolate overflow-hidden bg-black px-6 py-20 text-white">
      {/* peeche ki rangeen roshni, isi se glass effect dikhta hai */}
      <div aria-hidden="true" className="absolute left-[5%] top-1/3 -z-10 h-72 w-72 rounded-full bg-[#14B8A6]/50 blur-[100px]" />
      <div aria-hidden="true" className="absolute bottom-0 right-[8%] -z-10 h-72 w-72 rounded-full bg-[#6d4fd8]/40 blur-[100px]" />

      <div className="mx-auto max-w-7xl">
        <h2 className="text-center text-3xl font-bold lg:text-5xl">
          Our Day{" "}
          <span className="font-[family-name:var(--font-accent)] italic text-[#2dd4bf]">Ones</span>
        </h2>

        <ul className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {CLIENTS.map((src, i) => (
            <li key={src} className="rounded-2xl border border-white/50 bg-gradient-to-br from-white/95 to-white/100 p-3 shadow-[inset_0_1px_0_#fff,0_8px_32px_rgba(0,0,0,0.4)] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:white hover:shadow-[0_0_30px_rgba(20,184,166,0.45)]">
              <div
                role="img"
                aria-label={`Client logo ${i + 1}`}
                className="aspect-[5/2] bg-contain bg-center bg-no-repeat"
                style={{ backgroundImage: `url(${src})` }}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}