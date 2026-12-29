// Logos public/images/ mein client1.png se client12.png tak rakho
// x, y = logo box ka centre, 582 x 482 wale design ke px mein
const W = 582;
const H = 482;

const CLIENTS = [
  { x: 232, y: 78 },
  { x: 384, y: 78 },
  { x: 97, y: 135 },
  { x: 500, y: 135 },
  { x: 77, y: 229 },
  { x: 493, y: 223 },
  { x: 120, y: 323 },
  { x: 475, y: 323 },
  { x: 77, y: 415 },
  { x: 523, y: 415 },
  { x: 232, y: 435 },
  { x: 384, y: 435 },
];

export default function Clients() {
  return (
    <section className="clients overflow-hidden bg-black px-4 py-12 text-white">
      <style>{`
        .clients .client-ring { animation: client-spin 8s linear infinite; }
        .clients .logo { animation: client-float 4s ease-in-out infinite; }
        @keyframes client-spin { from { transform: perspective(900px) rotateY(0deg); }  to { transform: perspective(900px) rotateY(360deg); } }
        @keyframes client-float { 50% { transform: translateY(-5px); } }
        @media (prefers-reduced-motion: reduce) {
          .clients .logo { animation: none; }
        }
      `}</style>

      <div className="relative mx-auto max-w-7xl md:aspect-[582/482] md:[container-type:inline-size]">
        {/* Centre: ghoomti image + title */}
        <div className="relative mx-auto aspect-square w-full max-w-xs md:absolute md:left-[28.5%] md:top-[23.9%] md:w-[42%] md:max-w-none">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-contain bg-center bg-no-repeat"
            style={{ backgroundImage: "url(/images/client-bg.png)" }}
          />
          <h2 className="absolute left-1/2 top-1/2 flex h-24 w-full -translate-x-1/2 -translate-y-1/2 items-center justify-center whitespace-nowrap rounded-2xl border border-[#14B8A6]/30 bg-[#0f4a40]/80 text-lg font-bold uppercase backdrop-blur-md md:h-[13.4cqw] md:w-[96%] md:rounded-[2.1cqw] md:text-[2.4cqw]">
            Clients Who Trust Us
          </h2>
        </div>

        {/* Logos: mobile pe grid, md se upar design wali positions */}
        <ul className="mt-8 grid grid-cols-3 gap-3 md:static md:mt-0 md:block">
          {CLIENTS.map((c, i) => (
            <li
              key={i}
              className="md:absolute md:left-[var(--x)] md:top-[var(--y)] md:w-[19.4%] md:-translate-x-1/2 md:-translate-y-1/2"
              style={{ "--x": `${(c.x / W) * 100}%`, "--y": `${(c.y / H) * 100}%` } as React.CSSProperties}
            >
              <div
                className="logo flex aspect-[113/39] items-center justify-center rounded-xl border border-[#14B8A6]/30 bg-[#05070d] p-1.5 shadow-[0_0_25px_rgba(70,60,200,0.3)] md:rounded-[1.4cqw] md:p-[0.9cqw]"
                style={{ animationDelay: `${i * -0.35}s` }}
              >
                <div
                  role="img"
                  aria-label={`Client logo ${i + 1}`}
                  className="h-full w-full bg-contain bg-center bg-no-repeat"
                  style={{ backgroundImage: `url(/images/client${i + 1}.png)` }}
                />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}