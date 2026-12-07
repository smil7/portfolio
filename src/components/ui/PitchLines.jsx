// Chalk pitch markings drawn as SVG. Purely decorative (aria-hidden).
// variant: "full"   a whole pitch seen from above (landscape), for the hero
//          "circle" the centre circle and halfway line, for section backdrops
//          "box"    a penalty box with its arc, for section backdrops
export const PitchLines = ({ variant = "circle", className = "", opacity = 0.12 }) => {
  if (variant === "full") return <FullPitch className={className} opacity={opacity} />;
  if (variant === "box") {
    return (
      <svg viewBox="0 0 600 300" className={className} aria-hidden="true" focusable="false" style={{ opacity }}>
        <g className="chalk-line" strokeWidth="3">
          <path d="M60 0 V180 H540 V0" />
          <path d="M190 0 V70 H410 V0" />
          <path d="M228 180 A 90 90 0 0 0 372 180" />
          <circle cx="300" cy="120" r="3" fill="currentColor" />
        </g>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 600 600" className={className} aria-hidden="true" focusable="false" style={{ opacity }}>
      <g className="chalk-line" strokeWidth="3">
        <line x1="0" y1="300" x2="600" y2="300" />
        <circle cx="300" cy="300" r="120" />
        <circle cx="300" cy="300" r="4" fill="var(--color-chalk)" />
      </g>
    </svg>
  );
};

// Landscape pitch, 1600 x 1000. White chalk plus a second set of sunset-painted lines,
// like a concrete cage that has been re-lined for another game.
const FullPitch = ({ className, opacity }) => (
  <svg
    viewBox="0 0 1600 1000"
    preserveAspectRatio="xMidYMid slice"
    className={className}
    aria-hidden="true"
    focusable="false"
  >
    <defs>
      <filter id="chalk-rough" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale="2.5" />
      </filter>
    </defs>
    <g className="chalk-line" strokeWidth="4" filter="url(#chalk-rough)" style={{ opacity }}>
      <rect x="80" y="80" width="1440" height="840" />
      <line x1="800" y1="80" x2="800" y2="920" />
      <circle cx="800" cy="500" r="130" />
      <circle cx="800" cy="500" r="5" fill="var(--color-chalk)" />
      {/* left box, goal area, spot and arc */}
      <path d="M80 260 H320 V740 H80" />
      <path d="M80 390 H160 V610 H80" />
      <circle cx="240" cy="500" r="4" fill="var(--color-chalk)" />
      <path d="M320 410 A 130 130 0 0 1 320 590" />
      {/* right box */}
      <path d="M1520 260 H1280 V740 H1520" />
      <path d="M1520 390 H1440 V610 H1520" />
      <circle cx="1360" cy="500" r="4" fill="var(--color-chalk)" />
      <path d="M1280 410 A 130 130 0 0 0 1280 590" />
      {/* corner arcs */}
      <path d="M80 110 A 30 30 0 0 0 110 80" />
      <path d="M1490 80 A 30 30 0 0 0 1520 110" />
      <path d="M80 890 A 30 30 0 0 1 110 920" />
      <path d="M1490 920 A 30 30 0 0 1 1520 890" />
      {/* goals */}
      <path d="M80 450 H52 V550 H80" />
      <path d="M1520 450 H1548 V550 H1520" />
    </g>
    <g fill="none" stroke="var(--color-sunset)" strokeWidth="5" strokeLinecap="round" filter="url(#chalk-rough)" style={{ opacity: opacity * 0.9 }}>
      <path d="M-40 1000 Q 520 640 1180 1060" />
      <circle cx="800" cy="500" r="60" />
    </g>
  </svg>
);
