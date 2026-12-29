const TEXT = "Innovation in action, excellence in execution.";

function Track({ reverse = false }: { reverse?: boolean }) {
  return (
    <div className={`strip-track flex w-max ${reverse ? "strip-reverse" : ""}`}>
      {/* Do same groups, taaki loop bina jhatke ke chale */}
      {[0, 1].map((group) => (
        <div key={group} className="flex shrink-0" aria-hidden={group === 1}>
          {Array.from({ length: 6 }, (_, i) => (
            <span key={i} className="whitespace-nowrap px-10 text-base font-medium sm:text-xl lg:text-3xl">
              {TEXT}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

export default function StripSection() {
  return (
    <section className="strips relative h-48 overflow-hidden bg-black text-white sm:h-64 lg:h-[26rem]">
      <style>{`
        .strips .strip-track { animation: strip-move 40s linear infinite; }
        .strips .strip-reverse { animation-direction: reverse; }
        @keyframes strip-move { to { transform: translateX(-50%); } }
        @media (prefers-reduced-motion: reduce) {
          .strips .strip-track { animation: none; }
        }
      `}</style>

      {/* Peeche wali strip */}
      <div className="absolute left-1/2 top-1/2 w-[120%] -translate-x-1/2 -translate-y-1/2 -rotate-[10deg] overflow-hidden bg-gradient-to-r from-[#14B8A6] via-[#0f766e] to-[#042f2e] py-2 lg:py-4">
        <Track reverse />
      </div>

      {/* Aage wali strip */}
      <div className="absolute left-1/2 top-1/2 w-[120%] -translate-x-1/2 -translate-y-1/2 rotate-[6deg] overflow-hidden bg-[#14B8A6] py-2 shadow-lg shadow-black/50 lg:py-4">
        <Track />
      </div>
    </section>
  );
}