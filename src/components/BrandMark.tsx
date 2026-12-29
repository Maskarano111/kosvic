interface BrandMarkProps {
  variant?: 'light' | 'dark';
  className?: string;
}

export function BrandMark({ variant = 'dark', className = 'h-9 w-9' }: BrandMarkProps) {
  const strokeMain = variant === 'light' ? '#FAF7F2' : '#4B2410';
  const accentGold = '#C49112';

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Luxury arched canopy frame */}
      <path
        d="M8 42V22C8 13.163 15.163 6 24 6C32.837 6 40 13.163 40 22V42"
        stroke={accentGold}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Geometric pitched event tent/canopy peak silhouette */}
      <path
        d="M6 21.5L24 8.5L42 21.5"
        stroke={strokeMain}
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Finial diamond above canopy apex */}
      <path d="M24 3.5L26 6L24 8.5L22 6L24 3.5Z" fill={accentGold} />
      {/* Subtle draped canopy scallops */}
      <path
        d="M11 21.5C15 24 20 24 24 21.5C28 24 33 24 37 21.5"
        stroke={accentGold}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* Refined architectural letter K */}
      <path
        d="M18.5 26.5V39.5M18.5 33.2L29.5 26.5M22.2 31.2L30.2 39.5"
        stroke={strokeMain}
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Base rule */}
      <path d="M12 42H36" stroke={accentGold} strokeWidth="1.25" strokeLinecap="round" />
    </svg>
  );
}
