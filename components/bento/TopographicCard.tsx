'use client'

import { useEffect, useState } from 'react'

export default function TopographicCard() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setMousePos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    })
  }

  return (
    <div
      className="bento-item bento-tall relative overflow-hidden bg-surface p-0 group"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Animated gradient glow on hover */}
      <div
        className="absolute w-64 h-64 rounded-full pointer-events-none transition-opacity duration-500"
        style={{
          background: 'radial-gradient(circle, rgba(120, 119, 198, 0.15) 0%, transparent 70%)',
          left: `${mousePos.x}%`,
          top: `${mousePos.y}%`,
          transform: 'translate(-50%, -50%)',
          opacity: isHovered ? 1 : 0,
        }}
      />

      {/* Animated glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl animate-pulse-glow" />
      <div className="absolute bottom-1/3 right-1/4 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl animate-pulse-glow" style={{ animationDelay: '1s' }} />

      {/* Topographic Pattern SVG */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 200 400"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(255, 255, 255, 0.08)" />
            <stop offset="50%" stopColor="rgba(255, 255, 255, 0.15)" />
            <stop offset="100%" stopColor="rgba(255, 255, 255, 0.08)" />
          </linearGradient>
        </defs>

        {/* Animated contour lines */}
        <g className="contour-group">
          {[...Array(18)].map((_, i) => (
            <path
              key={`contour-${i}`}
              d={generateContourPath(i)}
              fill="none"
              stroke="url(#lineGradient)"
              strokeWidth={1 + (i % 3) * 0.3}
              opacity={0.3 + (i % 4) * 0.15}
              className="transition-all duration-1000"
              style={{
                animation: `contourFlow ${8 + i * 0.5}s ease-in-out infinite`,
                animationDelay: `${i * 0.15}s`,
              }}
            />
          ))}
        </g>

        {/* Glowing accent lines */}
        {[3, 7, 12].map((i) => (
          <path
            key={`glow-${i}`}
            d={generateContourPath(i)}
            fill="none"
            stroke="rgba(167, 139, 250, 0.3)"
            strokeWidth="2"
            className="animate-pulse"
            style={{
              filter: 'blur(2px)',
              animationDelay: `${i * 0.3}s`,
            }}
          />
        ))}
      </svg>

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <div
            key={`particle-${i}`}
            className="absolute w-1 h-1 bg-white/20 rounded-full"
            style={{
              left: `${15 + i * 15}%`,
              top: `${20 + (i % 3) * 25}%`,
              animation: `float ${4 + i}s ease-in-out infinite`,
              animationDelay: `${i * 0.5}s`,
            }}
          />
        ))}
      </div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-surface/90" />
      <div className="absolute inset-0 bg-gradient-to-t from-transparent via-transparent to-surface/50" />

      {/* Bottom content */}
      <div className="absolute bottom-6 left-6 right-6">
        <div className="text-xs text-text-tertiary mb-1 flex items-center gap-2">
          <span className="w-2 h-2 bg-green-500/50 rounded-full animate-pulse" />
          <span>System Online</span>
        </div>
        <div className="text-sm text-text-secondary">
          Qwen encryption network
        </div>
      </div>

      <style jsx>{`
        @keyframes contourFlow {
          0%, 100% {
            stroke-dashoffset: 0;
            opacity: 0.3;
          }
          50% {
            stroke-dashoffset: 50;
            opacity: 0.6;
          }
        }
      `}</style>
    </div>
  )
}

// Generate organic contour-like paths
function generateContourPath(index: number): string {
  const baseY = 25 + index * 22
  const amplitude = 12 + (index % 4) * 6
  const frequency = 0.018 + (index % 5) * 0.004

  let path = `M -10 ${baseY}`

  for (let x = 0; x <= 220; x += 8) {
    const y = baseY +
      Math.sin(x * frequency + index * 0.8) * amplitude +
      Math.sin(x * frequency * 2.2 + index * 0.4) * (amplitude * 0.4) +
      Math.cos(x * frequency * 0.6 + index * 1.5) * (amplitude * 0.25)
    path += ` L ${x} ${y}`
  }

  return path
}
