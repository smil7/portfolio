// A simple drawn football: a central pentagon with five seams running to edge patches.
export const Ball = ({ className = "", title }) => (
  <svg
    viewBox="0 0 100 100"
    className={className}
    role={title ? "img" : undefined}
    aria-hidden={title ? undefined : "true"}
    focusable="false"
  >
    {title && <title>{title}</title>}
    <circle cx="50" cy="50" r="47" fill="#F2F0E9" stroke="#0E0F0C" strokeWidth="4" />
    <polygon points="50,32 67,44 61,64 39,64 33,44" fill="#0E0F0C" />
    <g stroke="#0E0F0C" strokeWidth="4" strokeLinecap="round">
      <line x1="50" y1="32" x2="50" y2="12" />
      <line x1="67" y1="44" x2="85" y2="37" />
      <line x1="61" y1="64" x2="73" y2="80" />
      <line x1="39" y1="64" x2="27" y2="80" />
      <line x1="33" y1="44" x2="15" y2="37" />
    </g>
    <g fill="#0E0F0C">
      <path d="M40 6 Q50 3 60 6 L56 14 L44 14 Z" />
      <path d="M90 30 Q95 40 95 50 L87 46 L84 37 Z" />
      <path d="M80 86 Q72 93 63 95 L67 86 L74 80 Z" />
      <path d="M20 86 Q28 93 37 95 L33 86 L26 80 Z" />
      <path d="M10 30 Q5 40 5 50 L13 46 L16 37 Z" />
    </g>
  </svg>
);
