export function BrandLogo({
  size = 'md',
  light = false,
  showText = true,
}: {
  size?: 'sm' | 'md' | 'lg';
  light?: boolean;
  showText?: boolean;
}) {
  const dims =
    size === 'sm'
      ? 'h-9 w-24'
      : size === 'lg'
      ? 'h-16 w-44'
      : 'h-11 w-32';

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <svg
        viewBox="0 0 220 96"
        className={dims}
        aria-label="Abhyudaya Logo"
        role="img"
      >
        <defs>
          <linearGradient id="abhyudayaBlobGrad" x1="0%" y1="45%" x2="100%" y2="55%">
            <stop offset="0%" stopColor="#F7A61C" />
            <stop offset="38%" stopColor="#F15A24" />
            <stop offset="72%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#1D6AE5" />
          </linearGradient>
        </defs>
        {/* Organic fluid blob matching Clay Inc. creative plan */}
        <path
          d="M28,22 C54,4 95,24 128,16 C162,7 192,4 205,26 C218,48 200,82 162,86 C125,90 105,74 72,82 C36,90 8,74 8,50 C8,34 16,30 28,22 Z"
          fill="url(#abhyudayaBlobGrad)"
        />
        <circle cx="18" cy="78" r="6.5" fill="#F7A61C" />
        <ellipse cx="164" cy="10" rx="8" ry="4.5" transform="rotate(-18 164 10)" fill="#1D6AE5" />
        <text
          x="108"
          y="53"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="30"
          fontWeight="800"
          fontFamily="Plus Jakarta Sans, system-ui, sans-serif"
          letterSpacing="-0.5"
        >
          abhyuday
        </text>
        <path
          d="M44,64 Q98,55 135,64 T192,31"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M185,31 L194,29 L192,38"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {showText && (
        <div className="hidden sm:flex flex-col leading-tight">
          <span
            className={`text-xs font-bold tracking-wider uppercase ${
              light ? 'text-amber-300' : 'text-saffron-500'
            }`}
          >
            Naye Kal Ka Yuva Sankalp
          </span>
          <span
            className={`text-[11px] font-medium ${
              light ? 'text-slate-300' : 'text-slate-600'
            }`}
          >
            ISKCON Navi Mumbai • IIYC
          </span>
        </div>
      )}
    </div>
  );
}
