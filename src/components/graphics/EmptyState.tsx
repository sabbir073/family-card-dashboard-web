interface EmptyStateProps {
  size?: number;
  className?: string;
  message?: string;
}

/**
 * Empty state illustration — shows a document/folder with no content.
 */
export function EmptyState({
  size = 200,
  className = "",
  message,
}: EmptyStateProps) {
  return (
    <div className={`flex flex-col items-center justify-center gap-4 py-12 ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="No data"
      >
        {/* Background circle */}
        <circle cx="100" cy="100" r="80" fill="#f1f5f9" />

        {/* Folder back */}
        <rect x="50" y="70" width="100" height="75" rx="6" fill="#cbd5e1" />

        {/* Folder tab */}
        <path
          d="M50 76C50 72.6863 52.6863 70 56 70H85L92 60H56C52.6863 60 50 62.6863 50 66V76Z"
          fill="#94a3b8"
        />

        {/* Folder front */}
        <rect x="45" y="80" width="110" height="65" rx="6" fill="#e2e8f0" />

        {/* Document lines (faded) */}
        <rect x="65" y="95" width="50" height="4" rx="2" fill="#cbd5e1" />
        <rect x="65" y="105" width="70" height="4" rx="2" fill="#cbd5e1" />
        <rect x="65" y="115" width="40" height="4" rx="2" fill="#cbd5e1" />

        {/* Magnifying glass */}
        <circle
          cx="135"
          cy="120"
          r="18"
          stroke="#64748b"
          strokeWidth="4"
          fill="white"
          opacity="0.9"
        />
        <line
          x1="148"
          y1="133"
          x2="160"
          y2="148"
          stroke="#64748b"
          strokeWidth="4"
          strokeLinecap="round"
        />

        {/* Question mark inside magnifying glass */}
        <text
          x="135"
          y="126"
          textAnchor="middle"
          fill="#94a3b8"
          fontSize="18"
          fontWeight="bold"
        >
          ?
        </text>
      </svg>

      {message && (
        <p className="text-gray-500 text-sm text-center max-w-xs">{message}</p>
      )}
    </div>
  );
}
