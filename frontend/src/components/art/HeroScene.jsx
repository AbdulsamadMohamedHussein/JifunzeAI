/**
 * Decorative scene shown on the learning home: a sunny Kenyan hill, an acacia
 * tree and a small stack of books. Pure SVG so it stays sharp, weighs almost
 * nothing and works with no internet connection.
 */
export default function HeroScene({ className = "" }) {
  return (
    <svg
      className={`hero-scene ${className}`}
      viewBox="0 0 520 340"
      role="img"
      aria-label="A sunny hill with an acacia tree and a stack of books"
    >
      <defs>
        <linearGradient id="scene-hill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5fd3a0" />
          <stop offset="100%" stopColor="#2f9e76" />
        </linearGradient>
        <linearGradient id="scene-sun" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffe08a" />
          <stop offset="100%" stopColor="#ffbf3c" />
        </linearGradient>
      </defs>

      {/* soft glow behind the scene so it sits on the navy card without a box */}
      <circle cx="300" cy="200" r="150" fill="#ffffff" opacity="0.06" />

      {/* sun */}
      <circle cx="410" cy="80" r="44" fill="url(#scene-sun)" />
      <circle
        cx="410"
        cy="80"
        r="60"
        fill="none"
        stroke="#ffca51"
        strokeWidth="2"
        strokeDasharray="4 10"
        opacity="0.7"
      />

      {/* distant hill */}
      <path
        d="M0 296c62-40 124-56 186-44 62 12 108 40 166 50 58 10 116 2 168-14v52H0z"
        fill="#8fc4ff"
        opacity="0.28"
      />

      {/* near hill */}
      <path
        d="M0 322c74-34 138-46 198-38 70 9 116 32 172 40 50 7 100 4 150-6v22H0z"
        fill="url(#scene-hill)"
      />

      {/* acacia tree */}
      <g>
        <path d="M148 316c1-28 4-48 8-62" stroke="#8a5a2b" strokeWidth="8" strokeLinecap="round" fill="none" />
        <path d="M154 266c-9-5-18-12-21-19M152 272c9-5 19-10 24-17" stroke="#8a5a2b" strokeWidth="5" strokeLinecap="round" fill="none" />
        <ellipse cx="152" cy="234" rx="58" ry="24" fill="#2f9e76" />
        <ellipse cx="122" cy="242" rx="32" ry="15" fill="#3fbf7f" />
        <ellipse cx="184" cy="244" rx="28" ry="13" fill="#39b177" />
      </g>

      {/* book stack */}
      <g transform="translate(286 268)">
        <rect x="0" y="34" width="124" height="18" rx="6" fill="#0f3f74" />
        <rect x="6" y="16" width="112" height="18" rx="6" fill="#7fb6ff" />
        <rect x="2" y="-2" width="118" height="18" rx="6" fill="#ffffff" />
        <rect x="14" y="3" width="42" height="7" rx="3.5" fill="#dbe8fb" />
        <rect x="18" y="21" width="48" height="7" rx="3.5" fill="#eaf2ff" />
        <rect x="12" y="39" width="36" height="7" rx="3.5" fill="#2f6fed" opacity="0.65" />
      </g>

      {/* floating letters and numbers */}
      <g fontFamily="Segoe UI, Helvetica, Arial, sans-serif" fontWeight="800" textAnchor="middle">
        <circle cx="272" cy="104" r="25" fill="#ffffff" opacity="0.95" />
        <text x="272" y="113" fontSize="23" fill="#2f6fed">A</text>
        <circle cx="326" cy="146" r="20" fill="#ffca51" />
        <text x="326" y="154" fontSize="19" fill="#5a3d06">1</text>
        <circle cx="232" cy="150" r="17" fill="#ffffff" opacity="0.85" />
        <text x="232" y="157" fontSize="16" fill="#3fbf7f">b</text>
      </g>
    </svg>
  );
}
