"use client";

interface BrandLogoProps {
  variant?: "light" | "dark";
  className?: string;
}

export function BrandLogo({
  variant = "light",
  className = "h-11 w-auto md:h-[52px]",
}: BrandLogoProps) {
  const isDark = variant === "dark";
  const topBlue = isDark ? "#7c95ff" : "#273b8f";
  const botRed = isDark ? "#ef4444" : "#d3282e";
  const lineBlue = isDark ? "#7c95ff" : "#273b8f";
  const inlineStroke = isDark ? "#0b0b0f" : "#ffffff";
  const vanBody = isDark ? "#f8fafc" : "#ffffff";
  const vanStroke = isDark ? "#93a8ff" : "#273b8f";
  const staffColor = "#ffffff";

  return (
    <svg
      viewBox="0 0 462 112"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Ambulance Service BD 24"
    >
      <defs>
        {/* Top half clip for split blue/red Star of Life */}
        <clipPath id={`star-top-${variant}`}>
          <rect x="0" y="0" width="120" height="56" />
        </clipPath>
        {/* Bottom half clip for split blue/red Star of Life */}
        <clipPath id={`star-bot-${variant}`}>
          <rect x="0" y="56" width="120" height="60" />
        </clipPath>
      </defs>

      {/* ==========================================================
          1. SPLIT BLUE & RED STAR OF LIFE (Left Emblem)
         ========================================================== */}
      <g transform="translate(56, 56)">
        {/* Top half — Royal Navy Blue */}
        <g clipPath={`url(#star-top-${variant})`} transform="translate(-56, -56)">
          <g transform="translate(56, 56)" fill={topBlue}>
            <rect x="-13" y="-48" width="26" height="96" rx="1.5" />
            <rect
              x="-13"
              y="-48"
              width="26"
              height="96"
              rx="1.5"
              transform="rotate(60)"
            />
            <rect
              x="-13"
              y="-48"
              width="26"
              height="96"
              rx="1.5"
              transform="rotate(120)"
            />
          </g>
        </g>

        {/* Bottom half — Emergency Crimson Red */}
        <g clipPath={`url(#star-bot-${variant})`} transform="translate(-56, -56)">
          <g transform="translate(56, 56)" fill={botRed}>
            <rect x="-13" y="-48" width="26" height="96" rx="1.5" />
            <rect
              x="-13"
              y="-48"
              width="26"
              height="96"
              rx="1.5"
              transform="rotate(60)"
            />
            <rect
              x="-13"
              y="-48"
              width="26"
              height="96"
              rx="1.5"
              transform="rotate(120)"
            />
          </g>
        </g>

        {/* Crisp white horizon seam across Star of Life with mini heartbeat */}
        <path
          d="M-44 0 L10 0 L14 -5 L18 7 L22 -10 L26 5 L30 0 L46 0"
          stroke={inlineStroke}
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />

        {/* White Rod of Asclepius (Staff + Coiled Serpent) */}
        <g fill="none" stroke={staffColor} strokeLinecap="round" strokeLinejoin="round">
          {/* Vertical Staff */}
          <path
            d="M0 -34 L0 36"
            strokeWidth="4.2"
          />
          <circle cx="0" cy="-35.5" r="3.2" fill={staffColor} stroke="none" />
          {/* Coiled Serpent around Staff */}
          <path
            d="M-4 -29 C-11 -26, -11 -16, 0 -13 C10 -10, 10 -1, 0 3 C-9 6, -9 14, 0 18 C7 21, 6 27, 0 31"
            strokeWidth="3.2"
          />
          {/* Serpent Head */}
          <ellipse cx="-5.5" cy="-29.5" rx="3.4" ry="2.2" fill={staffColor} stroke="none" />
        </g>
      </g>

      {/* ==========================================================
          2. ECG HORIZONTAL DIVIDER LINE (Connecting Star to Right)
         ========================================================== */}
      <path
        d="M100 56 L112 56 L116 49 L120 65 L125 38 L129 63 L133 56 L450 56"
        stroke={lineBlue}
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* ==========================================================
          3. TOP LINE TEXT: "AMBULANCE" (Navy Blue Bold Inline)
         ========================================================== */}
      <text
        x="136"
        y="48"
        fill={topBlue}
        style={{
          fontFamily: "var(--font-archivo), 'Arial Black', system-ui, sans-serif",
          fontWeight: 800,
          fontSize: "29px",
          letterSpacing: "0.025em",
        }}
      >
        AMBULANCE
      </text>
      {/* Subtle inline highlight mimicking the reference split-line typography */}
      <text
        x="136"
        y="48"
        fill="none"
        stroke={inlineStroke}
        strokeWidth="0.85"
        strokeOpacity="0.65"
        style={{
          fontFamily: "var(--font-archivo), 'Arial Black', system-ui, sans-serif",
          fontWeight: 800,
          fontSize: "29px",
          letterSpacing: "0.025em",
        }}
      >
        AMBULANCE
      </text>

      {/* ==========================================================
          4. MINI AMBULANCE ICON WITH ROOF SIREN RAYS (Top Right)
         ========================================================== */}
      <g transform="translate(366, 13)">
        {/* Siren light rays */}
        <g stroke={botRed} strokeWidth="1.5" strokeLinecap="round">
          <line x1="41" y1="0" x2="41" y2="5" />
          <line x1="35" y1="2" x2="37.5" y2="6" />
          <line x1="47" y1="2" x2="44.5" y2="6" />
        </g>
        {/* Siren beacon */}
        <path
          d="M37 10 C37 7.5, 45 7.5, 45 10 Z"
          fill={botRed}
        />
        {/* Ambulance Van Shell */}
        <path
          d="M3 36 L3 15 C3 11.5, 6 9.5, 10 9.5 L42 9.5 C46 9.5, 48.5 11.5, 51 15.5 L57 22 C61.5 23, 64 25.5, 64 29.5 L64 36 C64 37.5, 62.5 38.5, 60.5 38.5 L5.5 38.5 C4 38.5, 3 37.5, 3 36 Z"
          fill={vanBody}
          stroke={vanStroke}
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        {/* Side red stripe */}
        <rect x="4" y="27.5" width="59" height="3.2" fill={botRed} />
        {/* Cab windshield */}
        <path
          d="M42 13 L48.5 13 L55 22 L42 22 Z"
          fill="none"
          stroke={vanStroke}
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        {/* Side compartment window */}
        <rect
          x="25"
          y="13"
          width="13"
          height="9"
          rx="1.5"
          fill="none"
          stroke={vanStroke}
          strokeWidth="1.6"
        />
        {/* Red Cross Badge */}
        <circle cx="14" cy="18" r="5.5" fill={botRed} />
        <path
          d="M14 14.8 L14 21.2 M10.8 18 L17.2 18"
          stroke="#ffffff"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Wheels */}
        <circle cx="16" cy="39" r="5.8" fill={vanStroke} />
        <circle cx="16" cy="39" r="2.4" fill={vanBody} />
        <circle cx="51" cy="39" r="5.8" fill={vanStroke} />
        <circle cx="51" cy="39" r="2.4" fill={vanBody} />
      </g>

      {/* ==========================================================
          5. BOTTOM LINE TEXT: "SERVICE BD 24" (Emergency Crimson Red)
         ========================================================== */}
      <text
        x="136"
        y="88"
        fill={botRed}
        style={{
          fontFamily: "var(--font-archivo), 'Arial Black', system-ui, sans-serif",
          fontWeight: 800,
          fontSize: "29.5px",
          letterSpacing: "0.035em",
        }}
      >
        SERVICE BD 24
      </text>
      <text
        x="136"
        y="88"
        fill="none"
        stroke={inlineStroke}
        strokeWidth="0.8"
        strokeOpacity="0.55"
        style={{
          fontFamily: "var(--font-archivo), 'Arial Black', system-ui, sans-serif",
          fontWeight: 800,
          fontSize: "29.5px",
          letterSpacing: "0.035em",
        }}
      >
        SERVICE BD 24
      </text>

      {/* ==========================================================
          6. RED HEARTBEAT PULSE TAIL (Bottom Right)
         ========================================================== */}
      <path
        d="M386 78 L404 78 L409 70 L415 92 L421 63 L427 84 L432 78 L450 78"
        stroke={botRed}
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
