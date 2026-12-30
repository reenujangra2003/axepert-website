"use client";

import { useEffect, useRef, useState } from "react";

// Apni images public/images/ mein in naamon se rakho
const IMAGES = {
  ai: "/images/about1.png",
  code: "/images/about2.png",
  sphere: "/images/circle.png",
};

// Positions 850 x 900 ke artboard pe hain (desktop design ke hisab se)
const W = 850;
const H = 900;
const pos = (x: number, y: number, w: number) => ({
  left: `${(x / W) * 100}%`,
  top: `${(y / H) * 100}%`,
  width: `${(w / W) * 100}%`,
});

// Static lines (inme animation nahi hai)
const LINES = [
  { d: "M118 787 H104 Q56 787 56 739 L55 568 Q55 520 103 520 H118" }, // left
  { d: "M273 356 V111 Q273 63 321 63 H492 Q540 63 540 111 V230" }, // upar wala
  { d: "M382 585 H407" }, // dono cards ke beech
  // neeche right: card ke neeche se ghoom kar card ki right side tak (poora loop)
  { d: "M430 745 V780 Q430 828 478 828 H746 Q794 828 794 780 V476 Q794 428 746 428 H671" },
];

// Ek hi band loop: upar -> right -> neeche -> right loop -> neeche left -> left loop -> wapas upar
// (cards wale hisse mein ball card ke peeche se guzarti hai)
const LOOP =
  "M273 472 V111 Q273 63 321 63 H492 Q540 63 540 111 V380 Q540 428 588 428 H746 Q794 428 794 476 " +
  "V780 Q794 828 746 828 H478 Q430 828 430 780 V633 Q430 585 382 585 H321 Q273 585 273 633 V739 Q273 787 225 787 " +
  "H104 Q56 787 56 739 V568 Q56 520 104 520 H225 Q273 520 273 472 Z";
const LOOP_TIME = 30; // seconds mein ek poora chakkar (kam = tez)

// start: loop ka kitna hissa pehle se tay ho chuka hai (0 se 1)
const BALLS = [
  { size: 124, start: 0.09 }, // chhoti, upar se shuru
  { size: 150, start: 0.43 }, // badi, right side se shuru
];

const STARS = [
  { x: 184, y: 3, size: 56, tilt: -22, delay: 0 },
  { x: 387, y: 1, size: 36, tilt: -25, delay: 0.6 },
  { x: 638, y: 127, size: 76, tilt: 0, delay: 1.2 },
  { x: 141, y: 245, size: 58, tilt: 0, delay: 0.9 },
  { x: 777, y: 334, size: 38, tilt: 0, delay: 0.4 },
  { x: 2, y: 524, size: 46, tilt: 15, delay: 1.5 },
  { x: 803, y: 603, size: 46, tilt: 0, delay: 0.2 },
  { x: 47, y: 804, size: 54, tilt: 15, delay: 0.7 },
  { x: 702, y: 848, size: 50, tilt: 18, delay: 1.1 },
];

const Hl = ({ children }: { children: React.ReactNode }) => (
  <span className="text-[#14B8A6]">{children}</span>
);

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const ballsRef = useRef<SVGSVGElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Section dikhe to animation start, bahar jaye to reset
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Balls sirf tab chalein jab section screen par ho
  useEffect(() => {
    const svg = ballsRef.current;
    if (!svg) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (inView && !reduced) svg.unpauseAnimations();
    else svg.pauseAnimations();
  }, [inView]);

  const reveal = `transition duration-1000 ${inView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`;

  return (
    <section ref={ref} data-inview={inView} className="about flex items-center overflow-hidden bg-black px-6 py-20 text-white lg:min-h-svh lg:px-[2.6vw] lg:pb-4 lg:pt-20">
      <style>{`
        .about .star { animation: about-twinkle 2.4s ease-in-out infinite paused; }
        .about[data-inview="true"] .star { animation-play-state: running; }
        @keyframes about-twinkle {
          0%, 100% { transform: scale(0.75) rotate(var(--tilt)); opacity: 0.4; }
          50% { transform: scale(1.1) rotate(calc(var(--tilt) + 45deg)); opacity: 1; }
        }
        @media (prefers-reduced-motion: reduce) {
          .about .star { animation: none !important; }
          }
      `}</style>

      <div className="mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-[4vw]">
        <div className={reveal}>
          <h2 className="mb-4 text-3xl font-bold sm:text-4xl lg:mb-[5vw] lg:text-[clamp(32px,3vw,58px)]">Who We Are ?</h2>
          <div className="max-w-[865px] space-y-5 text-sm leading-relaxed text-white sm:text-base lg:space-y-[1.45em] lg:text-[clamp(14px,1.15vw,22px)] lg:leading-[1.45]">
            <p>
              <Hl>Axepert Exhibits (P) Ltd.</Hl> is a New Delhi-based IT system integration and software
              development company providing <Hl>IT consultancy, custom software, and web application
              solutions</Hl>. With a focus on quality user experience and timely delivery, the company helps
              enterprises implement and <Hl>manage complex IT systems</Hl> efficiently and gain a competitive edge.
            </p>
            <p>
              Backed by technical expertise and innovative strategies, Axepert delivers{" "}
              <Hl>tailored solutions</Hl> that adapt to evolving business needs. Their commitment to reliability,
              performance, and <Hl>long-term client partnerships</Hl> ensures <Hl>sustainable growth</Hl> and
              operational excellence for organizations.
            </p>
          </div>
        </div>

        <div className="relative mx-auto aspect-[850/900] w-full max-w-[850px] lg:mr-0 lg:w-[min(100%,calc((100svh-6rem)*0.944))]" aria-hidden="true">
          {/* Lines */}
          <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" fill="none">
            {LINES.map((line) => (
              <path
                key={line.d}
                d={line.d}
                stroke="#14B8A6"
                strokeWidth="2"
              />
            ))}
          </svg>

          {/* Moving balls: same viewBox, isliye har screen size par line par hi rahengi. Cards se pehle likha hai, isliye images ke peeche jaati hain */}
          <svg
            ref={ballsRef}
            viewBox={`0 0 ${W} ${H}`}
            className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          >
            {BALLS.map((ball) => (
              <image
                key={ball.size}
                href={IMAGES.sphere}
                x={-ball.size / 2}
                y={-ball.size / 2}
                width={ball.size}
                height={ball.size}
                preserveAspectRatio="xMidYMid slice"
                style={{ clipPath: "circle(50%)" }}
              >
                <animateMotion
                  path={LOOP}
                  dur={`${LOOP_TIME}s`}
                  begin={`-${ball.start * LOOP_TIME}s`}
                  repeatCount="indefinite"
                />
              </image>
            ))}
          </svg>

          {/* Image cards */}
          {[
            { src: IMAGES.ai, style: pos(118, 354, 264), delay: "200ms" },
            { src: IMAGES.code, style: pos(407, 227, 264), delay: "400ms" },
          ].map((card) => (
            <div
              key={card.src}
              className={`absolute aspect-[264/518] rounded-[12%/6%] bg-cover bg-right ${reveal}`}
              style={{
                ...card.style,
                transitionDelay: card.delay,
                backgroundImage: `url(${card.src}), linear-gradient(160deg, #0b3b5c, #022c22)`,
              }}
            />
          ))}

          {/* Stars */}
          {STARS.map((s) => (
            <svg
              key={`${s.x}-${s.y}`}
              viewBox="0 0 24 24"
              className="star absolute aspect-square fill-[#14B8A6]"
              style={{ ...pos(s.x, s.y, s.size), animationDelay: `${s.delay}s`, "--tilt": `${s.tilt}deg` } as React.CSSProperties}
            >
              <path d="M12 0C13.500 7 17 10.500 24 12C17 13.500 13.500 17 12 24C10.500 17 7 13.500 0 12C7 10.500 10.500 7 12 0Z" />
            </svg>
          ))}
        </div>
      </div>
    </section>
  );
}