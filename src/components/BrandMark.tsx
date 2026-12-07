interface BrandMarkProps {
  className?: string;
}

/**
 * Geometric Kufic-inspired Arabic emblem for faseehai (فصيح).
 * Designed as a bold, rounded-block calligraphic mark with crisp negative-space cuts.
 */
  export function BrandMark({ className = '' }: BrandMarkProps) {
    return (
      <svg
        viewBox="0 0 120 68"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
          {/* Top-left long horizontal bar with rounded outer top-left corner */}
      <path
          d="M4 16C4 9.37258 9.37258 4 16 4H74C78.4183 4 82 7.58172 82 12V12H4V16Z"
          fill="currentColor"
        />
          {/* Top-right accent cap with rounded top-right corner */}
      <path
          d="M88 4H104C110.627 4 116 9.37258 116 16V16H96C91.5817 16 88 12.4183 88 8V4Z"
          fill="currentColor"
        />

        {/* Left vertical stem (ا / end stroke) with rounded bottom-left */}
        <path
          d="M4 22H12C15.3137 22 18 24.6863 18 28V64H16C9.37258 64 4 58.6274 4 52V22Z"
          fill="currentColor"
        />

        {/* Loop glyph (ف / و) */}
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M36 22C28.268 22 22 28.268 22 36C22 43.732 28.268 50 36 50H46V52C46 58.6274 40.6274 64 34 64H24V56H34C36.2091 56 38 54.2091 38 52V50H36C28.268 50 22 43.732 22 36C22 28.268 28.268 22 36 22ZM36 30C32.6863 30 30 32.6863 30 36C30 39.3137 32.6863 42 36 42C39.3137 42 42 39.3137 42 36C42 32.6863 39.3137 30 36 30Z"
          fill="currentColor"
        />
        {/* Loop connector */}
        <path
          d="M46 22H54V50H46V22Z"
          fill="currentColor"
        />

          {/* Bottom-left diacritic dot */}
      <path
          d="M22 56C22 52.6863 24.6863 50 28 50H32V56C32 60.4183 28.4183 64 24 64H22V56Z"
          fill="currentColor"
        />

        {/* Main Kufic body (ص / ي / ح) */}
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M58 34C58 27.3726 63.3726 22 70 22H94V38H102C105.314 38 108 35.3137 108 32V22H116V36C116 43.732 109.732 50 102 50H58V34ZM70 30C67.7909 30 66 31.7909 66 34V42H86V30H70Z"
          fill="currentColor"
      />

        {/* Bottom-right horizontal base bar with rounded bottom-right corner */}
        <path
          d="M50 56H116V52C116 58.6274 110.627 64 104 64H42C42 59.5817 45.5817 56 50 56Z"
          fill="currentColor"
        />
      </svg>
    );
  }
