interface AvatarPlaceholderProps {
  size?: number;
  name?: string;
  className?: string;
}

/**
 * Default avatar SVG placeholder. Shows initials if a name is provided,
 * otherwise shows a generic person silhouette.
 */
export function AvatarPlaceholder({
  size = 40,
  name,
  className = "",
}: AvatarPlaceholderProps) {
  // Extract initials from name (supports Bangla and English)
  const initials = name
    ? name
        .split(" ")
        .map((part) => part.charAt(0))
        .slice(0, 2)
        .join("")
        .toUpperCase()
    : null;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`rounded-full ${className}`}
      aria-label={name ? `Avatar for ${name}` : "Default avatar"}
    >
      {/* Background */}
      <circle cx="20" cy="20" r="20" fill="#1e3a5f" />

      {initials ? (
        // Show initials
        <text
          x="20"
          y="20"
          textAnchor="middle"
          dominantBaseline="central"
          fill="white"
          fontSize="14"
          fontWeight="600"
          fontFamily="system-ui, sans-serif"
        >
          {initials}
        </text>
      ) : (
        // Show person silhouette
        <>
          <circle cx="20" cy="15" r="6" fill="white" opacity="0.9" />
          <path
            d="M8 34C8 26.268 13.373 20 20 20C26.627 20 32 26.268 32 34"
            fill="white"
            opacity="0.9"
          />
        </>
      )}
    </svg>
  );
}
