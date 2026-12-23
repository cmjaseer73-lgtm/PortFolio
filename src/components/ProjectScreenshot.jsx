export default function ProjectScreenshot({ kind, index }) {
  const gradId = `g-${kind}-${index}`;

  return (
    <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4f8cff" />
          <stop offset="1" stopColor="#9b5cff" />
        </linearGradient>
      </defs>
      <rect width="320" height="200" fill="#0d1226" />
      <rect x="0" y="0" width="320" height="18" fill="#141b36" />
      <circle cx="10" cy="9" r="3" fill="#ff5f57" />
      <circle cx="21" cy="9" r="3" fill="#febc2e" />
      <circle cx="32" cy="9" r="3" fill="#28c840" />

      {kind === 'dash' && (
        <>
          <rect x="0" y="18" width="52" height="182" fill="#101730" />
          <g fill="#1b2347">
            <rect x="62" y="28" width="76" height="40" rx="6" />
            <rect x="146" y="28" width="76" height="40" rx="6" />
            <rect x="230" y="28" width="82" height="40" rx="6" />
            <rect x="62" y="78" width="160" height="112" rx="6" />
            <rect x="230" y="78" width="82" height="112" rx="6" />
          </g>
          <polyline
            points="72,170 100,140 126,152 158,112 190,124 214,96"
            fill="none"
            stroke={`url(#${gradId})`}
            strokeWidth="3"
          />
          <g fill={`url(#${gradId})`} opacity=".8">
            <rect x="68" y="40" width="30" height="5" rx="2" />
            <rect x="152" y="40" width="40" height="5" rx="2" />
            <rect x="236" y="40" width="24" height="5" rx="2" />
          </g>
        </>
      )}

      {kind === 'grid' && (
        <>
          <g fill="#1b2347">
            <rect x="14" y="30" width="92" height="74" rx="8" />
            <rect x="114" y="30" width="92" height="74" rx="8" />
            <rect x="214" y="30" width="92" height="74" rx="8" />
            <rect x="14" y="112" width="92" height="74" rx="8" />
            <rect x="114" y="112" width="92" height="74" rx="8" />
            <rect x="214" y="112" width="92" height="74" rx="8" />
          </g>
          <g fill={`url(#${gradId})`} opacity=".75">
            <rect x="22" y="38" width="76" height="34" rx="4" />
            <rect x="122" y="38" width="76" height="34" rx="4" />
            <rect x="222" y="38" width="76" height="34" rx="4" />
          </g>
        </>
      )}

      {kind !== 'dash' && kind !== 'grid' && (
        <>
          <rect x="20" y="30" width="200" height="112" rx="8" fill="#1b2347" />
          <circle cx="120" cy="86" r="22" fill={`url(#${gradId})`} />
          <path d="M114 76l16 10-16 10z" fill="#fff" />
          <rect x="20" y="152" width="200" height="5" rx="2" fill="#2a3566" />
          <rect x="20" y="152" width="80" height="5" rx="2" fill={`url(#${gradId})`} />
          <g fill="#1b2347">
            <rect x="232" y="30" width="72" height="34" rx="6" />
            <rect x="232" y="72" width="72" height="34" rx="6" />
            <rect x="232" y="114" width="72" height="34" rx="6" />
          </g>
        </>
      )}
    </svg>
  );
}
