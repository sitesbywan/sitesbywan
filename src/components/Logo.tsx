import React from 'react';

interface LogoProps {
  variant?: 'icon' | 'full';
  isLight?: boolean;
  className?: string;
  iconSize?: number;
}

export const Logo: React.FC<LogoProps> = ({
  variant = 'full',
  isLight = false,
  className = '',
  iconSize = 36,
}) => {
  // Main W stroke color: Navy on light background, Pure White / Slate on dark background
  const strokeColor = isLight ? '#101a2c' : '#ffffff';
  const textColor = isLight ? '#101a2c' : '#ffffff';
  const tealColor = '#2ad6c5';

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      {/* The Iconic Geometric 'W' with Teal Growth Arrow */}
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 transition-transform duration-300 group-hover:scale-105"
        aria-label="Sites By Wan Logo Icon"
      >
        {/* Left Vertical Bar */}
        <rect x="2" y="4" width="20" height="84" rx="1.5" fill={strokeColor} />

        {/* Central Connecting V Notch Bar */}
        <path
          d="M 22 88 L 50 60 L 78 88 L 98 88 L 50 40 L 2 88 Z"
          fill={strokeColor}
        />

        {/* Right Lower Navy Bar with 45-deg Bevel Top */}
        <path
          d="M 78 52 L 98 32 L 98 88 L 78 88 Z"
          fill={strokeColor}
        />

        {/* Teal Middle Chevron Step */}
        <path
          d="M 78 38 L 91 25 L 98 32 L 85 45 Z"
          fill={tealColor}
        />

        {/* Teal Arrowhead at Top-Right pointing at 45 degrees */}
        <path
          d="M 78 22 L 98 2 L 98 22 L 91 22 L 91 10 L 79 22 Z"
          fill={tealColor}
        />
      </svg>

      {/* Text Brand: SITES BY WAN */}
      {variant === 'full' && (
        <span className="font-headline font-bold text-lg sm:text-xl tracking-[0.08em] whitespace-nowrap">
          <span style={{ color: textColor }}>SITES BY </span>
          <span style={{ color: tealColor }}>WAN</span>
        </span>
      )}
    </div>
  );
};
