type HeroProps = {
  videoSrc?: string;
  posterSrc?: string;
};

const italic = "font-[family-name:var(--font-accent)] italic text-[1.2em] font-normal";
const caps = "font-bold uppercase tracking-[0.08em]";

const HEADING_LINES = [
  { text: "Building", style: italic },
  { text: "Technology", style: caps },
  { text: "That Moves", style: italic },
  { text: "Businesses", style: caps },
  { text: "Forward", style: italic },
];

export default function Hero({ videoSrc = "/videos/hero.mp4", posterSrc }: HeroProps) {
  return (
    <section className="relative flex min-h-svh items-center justify-center overflow-hidden bg-black">
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src={videoSrc}
        poster={posterSrc}
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
      />

      <div className="absolute inset-0 bg-black/15" />

      <h1 className="relative z-10 px-6 text-center text-[clamp(2.75rem,4.4vw,4.25rem)] leading-[1.2] [text-shadow:0_2px_24px_rgba(0,0,0,0.9)]">
        {HEADING_LINES.map((line) => (
          <span key={line.text} className={`block text-white ${line.style}`}>
            {line.text}
          </span>
        ))}
      </h1>
    </section>
  );
}