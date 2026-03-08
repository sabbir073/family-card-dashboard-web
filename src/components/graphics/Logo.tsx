interface LogoProps {
  size?: number;
  showText?: boolean;
  locale?: "bn" | "en";
  className?: string;
}

/**
 * Family Card 2.0 logo — shield shape with family silhouette.
 * Uses Bangladesh national colors: green (#006a4e), red (#f42a41).
 */
export function Logo({
  size = 48,
  showText = true,
  locale = "bn",
  className = "",
}: LogoProps) {
  const textContent =
    locale === "bn" ? "ফ্যামিলি কার্ড ২.০" : "Family Card 2.0";

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Family Card 2.0 Logo"
      >
        {/* Shield shape */}
        <path
          d="M32 4L8 16V32C8 46.4 18.4 59.2 32 62C45.6 59.2 56 46.4 56 32V16L32 4Z"
          fill="#006a4e"
          stroke="#004d3a"
          strokeWidth="1.5"
        />

        {/* Inner shield highlight */}
        <path
          d="M32 8L12 18V32C12 44.4 21.2 55.6 32 58.4C42.8 55.6 52 44.4 52 32V18L32 8Z"
          fill="#007a5e"
          opacity="0.6"
        />

        {/* Red circle (Bangladesh flag element) */}
        <circle cx="32" cy="30" r="10" fill="#f42a41" />

        {/* Family silhouette inside circle */}
        {/* Adult figure (center-left) */}
        <circle cx="28" cy="26" r="2.5" fill="white" />
        <path
          d="M25 30C25 30 26 29 28 29C30 29 31 30 31 30L31 36H25V30Z"
          fill="white"
        />

        {/* Adult figure (center-right) */}
        <circle cx="36" cy="26" r="2.5" fill="white" />
        <path
          d="M33 30C33 30 34 29 36 29C38 29 39 30 39 30L39 36H33V30Z"
          fill="white"
        />

        {/* Child figure (center) */}
        <circle cx="32" cy="29" r="1.8" fill="white" />
        <path
          d="M30 32C30 32 30.8 31.5 32 31.5C33.2 31.5 34 32 34 32L34 36H30V32Z"
          fill="white"
        />

        {/* Card icon at bottom */}
        <rect x="24" y="42" width="16" height="10" rx="2" fill="white" opacity="0.9" />
        <rect x="26" y="44" width="8" height="1.5" rx="0.5" fill="#006a4e" />
        <rect x="26" y="47" width="12" height="1" rx="0.5" fill="#006a4e" opacity="0.5" />
        <rect x="26" y="49" width="6" height="1" rx="0.5" fill="#006a4e" opacity="0.5" />
      </svg>

      {showText && (
        <div className="flex flex-col">
          <span className="text-lg font-bold text-white leading-tight">
            {textContent}
          </span>
          <span className="text-xs text-white/60 leading-tight">
            {locale === "bn"
              ? "সমন্বিত সামাজিক সুরক্ষা"
              : "Integrated Social Protection"}
          </span>
        </div>
      )}
    </div>
  );
}
