export function LogoMark({ size = 32 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width="36" height="36" rx="7" fill="var(--brand)" />
      <path
        d="M9 23.5L15.5 16L20 20.5L27 12"
        stroke="#FFFFFF"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22.5 12H27V16.5"
        stroke="#FFFFFF"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Logo({ compact = false, showTagline = true }) {
  return (
    <div className="flex items-center gap-2.5 select-none">
      <LogoMark size={compact ? 30 : 34} />
      {!compact && (
        <div className="leading-tight">
          <div className="text-[17px] font-semibold tracking-tight text-[var(--text)]">
            Fin<span className="text-[var(--brand)]">Track</span>
          </div>
          {showTagline && (
            <div className="text-[11px] font-medium tracking-wide text-[var(--text-muted)]">
              Personal Finance
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default Logo;
