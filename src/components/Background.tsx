import Globe from "@/components/Globe";

const BAR_COUNT = 64;

// Deterministic values so server and client render the same markup.
const bars = Array.from({ length: BAR_COUNT }, (_, i) => ({
  height: 18 + ((i * 37) % 64),
  duration: 2.8 + ((i * 13) % 7) * 0.55,
  delay: -((i * 29) % 23) * 0.3,
}));

export default function Background() {
  return (
    <div className="bg" aria-hidden="true">
      <div className="bg-grid" />
      <div className="bg-scan" />
      <div className="bg-globe">
        <Globe />
      </div>
      <div className="bg-bars">
        {bars.map((bar, i) => (
          <span
            key={i}
            style={{
              height: `${bar.height}%`,
              animationDuration: `${bar.duration}s`,
              animationDelay: `${bar.delay}s`,
            }}
          />
        ))}
      </div>
      <div className="bg-vignette" />
    </div>
  );
}
