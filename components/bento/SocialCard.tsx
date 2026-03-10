'use client'

import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'

export default function SocialCard() {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div
      className="bento-item relative overflow-hidden bg-surface group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-sky-500/5 via-transparent to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

      {/* Decorative animated circles - top right */}
      <div className="absolute top-4 right-4">
        <svg width="90" height="90" viewBox="0 0 90 90" className="text-text-tertiary/15">
          {/* Outer ring - slow rotation */}
          <circle
            cx="45"
            cy="45"
            r="42"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            className="animate-rotate"
            style={{ transformOrigin: '45px 45px', animationDuration: '25s' }}
          />
          {/* Middle ring - reverse rotation */}
          <circle
            cx="45"
            cy="45"
            r="32"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="8 4"
            className="animate-rotate-reverse"
            style={{ transformOrigin: '45px 45px', animationDuration: '18s' }}
          />
          {/* Inner ring - fast rotation */}
          <circle
            cx="45"
            cy="45"
            r="22"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="3 3"
            className="animate-rotate"
            style={{ transformOrigin: '45px 45px', animationDuration: '12s' }}
          />
          {/* Orbiting dots */}
          <g className="animate-rotate" style={{ transformOrigin: '45px 45px', animationDuration: '8s' }}>
            <circle cx="45" cy="3" r="2" fill="rgba(56, 189, 248, 0.5)" />
          </g>
          <g className="animate-rotate-reverse" style={{ transformOrigin: '45px 45px', animationDuration: '12s' }}>
            <circle cx="87" cy="45" r="2" fill="rgba(56, 189, 248, 0.3)" />
          </g>
        </svg>
      </div>

      {/* Twitter/X Logo with effects */}
      <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-all duration-500 ${isHovered ? 'scale-110' : 'scale-100'}`}>
        <div className="relative">
          {/* Glow effect */}
          <div className={`absolute inset-0 bg-sky-400/30 rounded-full blur-2xl transition-all duration-500 ${isHovered ? 'opacity-100 scale-150' : 'opacity-30 scale-100'}`} />

          {/* Main logo */}
          <svg viewBox="0 0 24 24" className="relative w-20 h-20 text-text-primary drop-shadow-lg" fill="currentColor">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
          </svg>

          {/* Pulse ring */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className={`w-28 h-28 border border-sky-400/30 rounded-full transition-all duration-500 ${isHovered ? 'scale-125 opacity-100' : 'scale-100 opacity-0'}`} />
          </div>
        </div>
      </div>

      {/* Decorative animated circles - bottom left */}
      <div className="absolute bottom-4 left-4">
        <svg width="70" height="70" viewBox="0 0 70 70" className="text-text-tertiary/15">
          {/* Outer ring */}
          <circle
            cx="35"
            cy="35"
            r="32"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            className="animate-rotate-reverse"
            style={{ transformOrigin: '35px 35px', animationDuration: '20s' }}
          />
          {/* Inner ring */}
          <circle
            cx="35"
            cy="35"
            r="22"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="5 5"
            className="animate-rotate"
            style={{ transformOrigin: '35px 35px', animationDuration: '15s' }}
          />
          {/* Orbiting dot */}
          <g className="animate-rotate" style={{ transformOrigin: '35px 35px', animationDuration: '10s' }}>
            <circle cx="35" cy="3" r="2" fill="rgba(56, 189, 248, 0.4)" />
          </g>
        </svg>
      </div>

      {/* Followers count */}
      <div className="absolute top-4 left-4">
        <div className="text-xs text-text-tertiary">Followers</div>
        <div className="text-lg font-semibold text-text-primary">12.4K</div>
      </div>

      {/* Arrow link with hover effect */}
      <a
        href="https://x.com/qwenfile"
        target="_blank"
        rel="noopener noreferrer"
        className="absolute bottom-4 right-4"
      >
        <div className={`
          p-2 rounded-full border border-subtle
          transition-all duration-300 cursor-pointer
          ${isHovered ? 'border-sky-400/50 bg-sky-500/10' : 'hover:border-subtle-hover'}
        `}>
          <ArrowUpRight className={`w-4 h-4 transition-all duration-300 ${isHovered ? 'text-sky-400 rotate-12' : 'text-text-tertiary'}`} />
        </div>
      </a>

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-sky-400/30 rounded-full animate-float"
            style={{
              left: `${20 + i * 20}%`,
              top: `${30 + (i % 2) * 40}%`,
              animationDelay: `${i * 0.7}s`,
              animationDuration: `${4 + i}s`,
            }}
          />
        ))}
      </div>
    </div>
  )
}
