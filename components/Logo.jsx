'use client';

// Vector recreation of the PARROT — Good English logo (red/green parrot head + wordmark).
// `dark` (default true) makes the wordmark + mark outline light so it reads on dark backgrounds.
// Drop the original artwork at /public/logo.png if you prefer the raster file.
export default function Logo({ withText = true, className = '', mark = 44, dark = true }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`} aria-label="PARROT Good English">
      <ParrotMark size={mark} outline={dark ? '#E8EEF8' : '#232B3E'} />
      {withText && (
        <span className="leading-none">
          <span className="block font-display font-extrabold tracking-tight text-parrot-red text-2xl">
            PARROT
          </span>
          <span className={`block font-display font-semibold text-[0.72rem] tracking-wide ${dark ? 'text-slate-200' : 'text-parrot-navy'}`}>
            Good English
            <span className="text-parrot-green font-bold"> ✓</span>
          </span>
        </span>
      )}
    </span>
  );
}

export function ParrotMark({ size = 44, outline = '#232B3E' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="PARROT"
    >
      {/* Body / tail curl */}
      <path
        d="M50 8c23.2 0 42 18.8 42 42 0 12-5 22.8-13 30.5-1.6 1.6-4.2 1.4-5.6-.3-1.3-1.6-1-3.9.5-5.4 6.4-6.3 10.3-15.1 10.3-24.8C84.7 31.8 69.2 16.3 50 16.3c-2.3 0-4.1-1.8-4.1-4.1S47.7 8 50 8Z"
        fill={outline}
        opacity="0.9"
      />
      {/* Green upper-right of head */}
      <path
        d="M50 20c16.6 0 30 13.4 30 30 0 .9 0 1.8-.1 2.7L50 50V20Z"
        fill="#43B649"
      />
      {/* Red face (left + lower) */}
      <path
        d="M50 20v30l29.9 2.7C78.4 67.7 65.6 80 50 80 33.4 80 20 66.6 20 50S33.4 20 50 20Z"
        fill="#E2231A"
      />
      {/* Dividing strokes */}
      <path d="M50 20v60M20 50h60" stroke={outline} strokeWidth="3" strokeLinecap="round" opacity="0.85" />
      <circle cx="50" cy="50" r="30" stroke={outline} strokeWidth="4" />
      {/* Eye */}
      <circle cx="44" cy="38" r="8.5" fill="#fff" stroke={outline} strokeWidth="2.4" />
      <circle cx="46" cy="38" r="3.6" fill="#232B3E" />
      <circle cx="44.6" cy="36.6" r="1.2" fill="#fff" />
      {/* Beak */}
      <path
        d="M32 50c-7 .4-12 4.2-12 8.8 0 4.3 4.6 7.2 10.4 7.2 4.4 0 8-2.4 9.6-6-3.6-2.2-6.2-5.6-8-10Z"
        fill="#E2231A"
        stroke={outline}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}
