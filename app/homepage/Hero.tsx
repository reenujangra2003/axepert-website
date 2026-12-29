type HeroProps = {
  videoSrc?: string;
  posterSrc?: string;
};

const HEADING_LINES = ["Building", "TECHNOLOGY", "That Moves", "BUSINESSES", "Forward"];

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

      {/* Dark overlay taaki text readable rahe */}
      <div className="absolute inset-0 bg-black/30" />

      <h1 className="relative z-10 px-6 text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-7xl">
        {HEADING_LINES.map((line) => (
          <span
            key={line}
            className="block bg-gradient-to-r from-white/50 to-white to-40% bg-clip-text text-transparent"
          >
            {line}{" "}
          </span>
        ))}
      </h1>
    </section>
  );
}