import type { SVGProps } from 'react';

interface CelestialOrbitProps extends SVGProps<SVGSVGElement> {
  tone?: 'dark' | 'light' | 'gold';
  size?: number;
}

/**
 * Signature Celestial Orbit identity mark:
 * A delicate orbital curve surrounding a tiny glowing pearl/star.
 */
export function CelestialOrbit({
  tone = 'dark',
  size = 36,
  className = '',
  ...props
}: CelestialOrbitProps) {
  const ringColor =
    tone === 'light'
      ? '#F8F3F3'
      : tone === 'gold'
      ? '#D9C398'
      : '#30283E';
  const orbitColor = tone === 'dark' ? '#A99BBF' : '#D9C398';
  const pearlColor = tone === 'light' ? '#FBF7F4' : '#30283E';
  const starColor = tone === 'light' ? '#E8D8B8' : '#C9AE7A';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <circle
        cx="32"
        cy="32"
        r="19"
        stroke={ringColor}
        strokeOpacity={tone === 'light' ? 0.25 : 0.16}
        strokeWidth="0.9"
      />
      <ellipse
        cx="32"
        cy="32"
        rx="26"
        ry="10.5"
        transform="rotate(-24 32 32)"
        stroke={orbitColor}
        strokeOpacity="0.85"
        strokeWidth="1.25"
      />
      <circle cx="32" cy="32" r="4.5" fill={pearlColor} />
      <circle
        cx="32"
        cy="32"
        r="8"
        stroke={orbitColor}
        strokeOpacity="0.28"
        strokeWidth="0.8"
      />
      <circle cx="53" cy="22.5" r="2.5" fill={starColor} />
    </svg>
  );
}

/**
 * Editorial section divider with golden hairline and centered Celestial Orbit mark.
 */
export function OrbitDivider({
  tone = 'light',
  className = '',
}: {
  tone?: 'light' | 'dark';
  className?: string;
}) {
  return (
    <div
      className={`flex items-center justify-center gap-5 ${className}`}
      aria-hidden="true"
    >
      <span
        className={`h-px flex-1 max-w-[200px] ${
          tone === 'dark'
            ? 'bg-gradient-to-r from-transparent via-[#D9C398]/50 to-[#D9C398]/80'
            : 'bg-gradient-to-r from-transparent via-[#B69D9B]/35 to-[#D9C398]/70'
        }`}
      />
      <CelestialOrbit
        size={26}
        tone={tone === 'dark' ? 'light' : 'gold'}
        className="opacity-85 shrink-0"
      />
      <span
        className={`h-px flex-1 max-w-[200px] ${
          tone === 'dark'
            ? 'bg-gradient-to-l from-transparent via-[#D9C398]/50 to-[#D9C398]/80'
            : 'bg-gradient-to-l from-transparent via-[#B69D9B]/35 to-[#D9C398]/70'
        }`}
      />
    </div>
  );
}
