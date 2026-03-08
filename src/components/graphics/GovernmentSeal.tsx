interface GovernmentSealProps {
  size?: number;
  className?: string;
}

/**
 * Placeholder government seal SVG.
 * Styled to evoke the official Bangladesh government emblem motif.
 */
export function GovernmentSeal({ size = 64, className = "" }: GovernmentSealProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Government Seal"
    >
      {/* Outer circle border */}
      <circle cx="40" cy="40" r="38" stroke="#c8a951" strokeWidth="2" fill="none" />
      <circle cx="40" cy="40" r="35" stroke="#c8a951" strokeWidth="1" fill="none" />

      {/* Inner fill */}
      <circle cx="40" cy="40" r="33" fill="#1e3a5f" />

      {/* Water lily (national flower) simplified */}
      {/* Center */}
      <circle cx="40" cy="36" r="4" fill="#c8a951" />

      {/* Petals */}
      <ellipse cx="40" cy="28" rx="3" ry="6" fill="#c8a951" opacity="0.8" />
      <ellipse
        cx="47" cy="31" rx="3" ry="6"
        fill="#c8a951" opacity="0.8"
        transform="rotate(60 47 31)"
      />
      <ellipse
        cx="47" cy="41" rx="3" ry="6"
        fill="#c8a951" opacity="0.8"
        transform="rotate(120 47 41)"
      />
      <ellipse cx="40" cy="44" rx="3" ry="6" fill="#c8a951" opacity="0.8" />
      <ellipse
        cx="33" cy="41" rx="3" ry="6"
        fill="#c8a951" opacity="0.8"
        transform="rotate(60 33 41)"
      />
      <ellipse
        cx="33" cy="31" rx="3" ry="6"
        fill="#c8a951" opacity="0.8"
        transform="rotate(120 33 31)"
      />

      {/* Wheat stalks on sides */}
      <path d="M16 55 Q20 45 22 35" stroke="#c8a951" strokeWidth="1.5" fill="none" />
      <path d="M64 55 Q60 45 58 35" stroke="#c8a951" strokeWidth="1.5" fill="none" />

      {/* Small leaves on stalks */}
      <ellipse cx="19" cy="48" rx="3" ry="1.5" fill="#c8a951" opacity="0.7" transform="rotate(-30 19 48)" />
      <ellipse cx="20" cy="42" rx="3" ry="1.5" fill="#c8a951" opacity="0.7" transform="rotate(-20 20 42)" />
      <ellipse cx="61" cy="48" rx="3" ry="1.5" fill="#c8a951" opacity="0.7" transform="rotate(30 61 48)" />
      <ellipse cx="60" cy="42" rx="3" ry="1.5" fill="#c8a951" opacity="0.7" transform="rotate(20 60 42)" />

      {/* Stars */}
      <circle cx="30" cy="58" r="1.5" fill="#c8a951" />
      <circle cx="40" cy="60" r="1.5" fill="#c8a951" />
      <circle cx="50" cy="58" r="1.5" fill="#c8a951" />
    </svg>
  );
}
