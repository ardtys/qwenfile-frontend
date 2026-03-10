'use client'

interface QwenLogoProps {
  size?: number
  className?: string
}

export default function QwenLogo({ size = 32, className = '' }: QwenLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        {/* Main gradient */}
        <linearGradient id="qwenGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8B7CF7" />
          <stop offset="50%" stopColor="#7C6EE6" />
          <stop offset="100%" stopColor="#6359D1" />
        </linearGradient>

        {/* Darker gradient for depth */}
        <linearGradient id="qwenGradientDark" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#5B4FC7" />
          <stop offset="100%" stopColor="#7B6BE5" />
        </linearGradient>

        {/* Lighter accent */}
        <linearGradient id="qwenGradientLight" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9D8FF8" />
          <stop offset="100%" stopColor="#8578F0" />
        </linearGradient>
      </defs>

      {/* Outer hexagon shape */}
      <path
        d="M50 5 L85 25 L85 65 L50 85 L15 65 L15 25 Z"
        fill="url(#qwenGradient)"
      />

      {/* Left face (darker) */}
      <path
        d="M15 25 L50 15 L50 50 L15 65 Z"
        fill="url(#qwenGradientDark)"
        opacity="0.9"
      />

      {/* Top notch cutout */}
      <path
        d="M50 5 L50 25 L35 35 L15 25 Z"
        fill="#0a0a0a"
      />

      {/* Rotating square element - top right */}
      <path
        d="M75 20 L95 35 L80 55 L60 40 Z"
        fill="url(#qwenGradientLight)"
      />

      {/* Rotating square element - bottom */}
      <path
        d="M35 70 L55 85 L75 70 L55 55 Z"
        fill="url(#qwenGradient)"
        opacity="0.85"
      />

      {/* Inner cutout (black) */}
      <path
        d="M30 35 L50 25 L70 35 L70 55 L50 65 L30 55 Z"
        fill="#0a0a0a"
      />

      {/* Center triangle */}
      <path
        d="M50 32 L62 52 L38 52 Z"
        fill="url(#qwenGradient)"
      />

      {/* Triangle highlight */}
      <path
        d="M50 32 L56 42 L44 42 Z"
        fill="url(#qwenGradientLight)"
        opacity="0.5"
      />
    </svg>
  )
}
