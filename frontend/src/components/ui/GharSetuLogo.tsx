interface GharSetuLogoProps {
  inverted?: boolean;
}

export function GharSetuLogo({ inverted = false }: GharSetuLogoProps) {
  return (
    <div className="flex items-center gap-2.5">
      <svg
        width="36"
        height="36"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="40" height="40" rx="11" fill={inverted ? '#2563EB' : '#142B4A'} />
        {/* Modern House Roof */}
        <path
          d="M9 19.5L20 10.5L31 19.5"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* House Pillars */}
        <path
          d="M12.5 18V28.5M27.5 18V28.5"
          stroke="#FFFFFF"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* Bridge / Setu Arch connecting home & pro */}
        <path
          d="M12.5 26.5C15.5 22 24.5 22 27.5 26.5"
          stroke="#10B981"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle cx="20" cy="18.5" r="2" fill="#60A5FA" />
      </svg>
      <div className="leading-none">
        <span
          className={`font-display text-xl font-extrabold tracking-tight ${
            inverted ? 'text-white' : 'text-navy'
          }`}
        >
          Ghar<span className={inverted ? 'text-sky-300' : 'text-royal'}>Setu</span>
        </span>
      </div>
    </div>
  );
}
