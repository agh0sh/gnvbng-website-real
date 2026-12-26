/**
 * Decorative divider inspired by alpana — the rice-paste floor art drawn
 * for Bengali festivals: a central lotus medallion with radiating petals,
 * flanked by dotted vines.
 */
export default function AlpanaDivider() {
  const petals = Array.from({ length: 8 }, (_, i) => i * 45);
  return (
    <div className="alpana" aria-hidden="true">
      <svg
        viewBox="0 0 340 64"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        <line
          x1="0"
          y1="32"
          x2="118"
          y2="32"
          strokeDasharray="1 7"
          strokeLinecap="round"
          strokeWidth="2.4"
        />
        <line
          x1="222"
          y1="32"
          x2="340"
          y2="32"
          strokeDasharray="1 7"
          strokeLinecap="round"
          strokeWidth="2.4"
        />
        <g transform="translate(170 32)">
          <circle r="27" opacity="0.55" />
          <circle r="19" opacity="0.8" />
          {petals.map((deg) => (
            <path
              key={deg}
              d="M0 -25 C 5 -16, 5 -8, 0 -3 C -5 -8, -5 -16, 0 -25 Z"
              transform={`rotate(${deg})`}
              fill="currentColor"
              fillOpacity="0.18"
            />
          ))}
          <circle r="4.5" fill="currentColor" stroke="none" />
        </g>
        <circle cx="128" cy="32" r="3" fill="currentColor" stroke="none" />
        <circle cx="212" cy="32" r="3" fill="currentColor" stroke="none" />
      </svg>
    </div>
  );
}
