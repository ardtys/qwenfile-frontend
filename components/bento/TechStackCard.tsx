'use client'

import { useState, useEffect } from 'react'

const techStack = [
  { name: 'TypeScript', icon: 'TS', color: '#3178c6', hours: 780, percent: 100 },
  { name: 'Rust', icon: '🦀', color: '#dea584', hours: 679, percent: 87 },
  { name: 'Next.js', icon: 'N', color: '#ffffff', hours: 431, percent: 55 },
  { name: 'Solidity', icon: '◆', color: '#636890', hours: 195, percent: 25 },
  { name: 'Go', icon: 'Go', color: '#00add8', hours: 150, percent: 19 },
  { name: 'Python', icon: '🐍', color: '#3776ab', hours: 143, percent: 18 },
  { name: 'Svelte', icon: 'S', color: '#ff3e00', hours: 101, percent: 13 },
]

export default function TechStackCard() {
  const [isVisible, setIsVisible] = useState(false)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="bento-item flex flex-col justify-center relative overflow-hidden group">
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-xs text-text-tertiary">Tech Stack</span>
        <span className="text-xs text-blue-400/70">2,479 hrs total</span>
      </div>

      <div className="space-y-2.5">
        {techStack.map((tech, index) => (
          <div
            key={tech.name}
            className="flex items-center gap-3 group/item cursor-pointer"
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateX(0)' : 'translateX(-20px)',
              transition: `all 0.5s ease-out ${index * 0.08}s`,
            }}
          >
            {/* Icon */}
            <div
              className={`
                w-8 h-6 flex items-center justify-center text-xs font-bold rounded
                bg-surface-overlay border border-subtle
                transition-all duration-300
                ${hoveredIndex === index ? 'scale-110 border-subtle-hover' : ''}
              `}
              style={{
                boxShadow: hoveredIndex === index ? `0 0 12px ${tech.color}30` : 'none',
              }}
            >
              {tech.icon}
            </div>

            {/* Progress bar container */}
            <div className="flex-1 h-5 bg-surface-overlay rounded overflow-hidden relative">
              {/* Animated progress bar */}
              <div
                className="h-full rounded transition-all duration-700 ease-out relative overflow-hidden"
                style={{
                  width: isVisible ? `${tech.percent}%` : '0%',
                  backgroundColor: tech.color,
                  opacity: hoveredIndex === index ? 0.9 : 0.6,
                  transitionDelay: `${index * 0.1}s`,
                }}
              >
                {/* Shimmer effect on bar */}
                <div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  style={{
                    animation: 'shimmer 2s linear infinite',
                    animationDelay: `${index * 0.2}s`,
                  }}
                />
              </div>

              {/* Glow effect on hover */}
              {hoveredIndex === index && (
                <div
                  className="absolute inset-0 transition-opacity duration-300"
                  style={{
                    background: `linear-gradient(90deg, ${tech.color}20, transparent)`,
                  }}
                />
              )}
            </div>

            {/* Hours with animation */}
            <span
              className={`
                text-xs w-12 text-right transition-all duration-300
                ${hoveredIndex === index ? 'text-text-primary scale-105' : 'text-text-secondary'}
              `}
            >
              {tech.hours}h
            </span>
          </div>
        ))}
      </div>

      {/* Decorative element */}
      <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-tl from-blue-500/10 to-transparent rounded-full blur-2xl" />

      <style jsx>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }
      `}</style>
    </div>
  )
}
