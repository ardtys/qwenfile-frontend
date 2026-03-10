'use client'

import { useMemo, useState, useEffect } from 'react'

export default function ContributionGraph() {
  const [isVisible, setIsVisible] = useState(false)
  const [hoveredCell, setHoveredCell] = useState<string | null>(null)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  // Generate random contribution data
  const contributions = useMemo(() => {
    const data: number[][] = []
    const weeks = 17
    const days = 7

    for (let w = 0; w < weeks; w++) {
      const week: number[] = []
      for (let d = 0; d < days; d++) {
        const rand = Math.random()
        let value: number
        if (rand < 0.3) value = 0
        else if (rand < 0.5) value = 1
        else if (rand < 0.7) value = 2
        else if (rand < 0.85) value = 3
        else value = 4
        week.push(value)
      }
      data.push(week)
    }
    return data
  }, [])

  const getColor = (level: number): string => {
    const colors = [
      'bg-surface-overlay',
      'bg-emerald-900/50',
      'bg-emerald-700/60',
      'bg-emerald-500/70',
      'bg-emerald-400/80',
    ]
    return colors[level] || colors[0]
  }

  const getGlow = (level: number): string => {
    if (level === 0) return ''
    const glows = [
      '',
      'shadow-[0_0_6px_rgba(16,185,129,0.2)]',
      'shadow-[0_0_8px_rgba(16,185,129,0.3)]',
      'shadow-[0_0_10px_rgba(16,185,129,0.4)]',
      'shadow-[0_0_12px_rgba(52,211,153,0.5)]',
    ]
    return glows[level] || ''
  }

  return (
    <div className="bento-item bento-wide flex flex-col justify-center relative overflow-hidden group">
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 via-transparent to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

      {/* Animated corner accent */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-emerald-500/10 to-transparent opacity-50" />

      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
          <span className="text-xs text-text-tertiary">Encryption Activity</span>
        </div>
        <span className="text-xs text-emerald-500/70">Last 17 weeks</span>
      </div>

      {/* Contribution grid */}
      <div className="flex justify-center overflow-hidden">
        <div className="flex gap-[3px]">
          {contributions.map((week, weekIndex) => (
            <div key={weekIndex} className="flex flex-col gap-[3px]">
              {week.map((level, dayIndex) => {
                const cellId = `${weekIndex}-${dayIndex}`
                const isHovered = hoveredCell === cellId
                return (
                  <div
                    key={cellId}
                    className={`
                      w-[14px] h-[14px] rounded-[3px]
                      ${getColor(level)}
                      ${getGlow(level)}
                      transition-all duration-300 cursor-pointer
                      ${isHovered ? 'scale-150 z-10' : 'scale-100'}
                      ${isVisible ? 'opacity-100' : 'opacity-0'}
                    `}
                    style={{
                      transitionDelay: isVisible ? `${(weekIndex * 7 + dayIndex) * 8}ms` : '0ms',
                    }}
                    onMouseEnter={() => setHoveredCell(cellId)}
                    onMouseLeave={() => setHoveredCell(null)}
                    title={`${level * 12} encryptions`}
                  />
                )
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-3 mt-5">
        <span className="text-xs text-text-tertiary">Less</span>
        <div className="flex gap-[3px]">
          {[0, 1, 2, 3, 4].map((level) => (
            <div
              key={level}
              className={`
                w-[12px] h-[12px] rounded-[2px]
                ${getColor(level)}
                ${getGlow(level)}
                transition-transform duration-200 hover:scale-125
              `}
            />
          ))}
        </div>
        <span className="text-xs text-text-tertiary">More</span>
      </div>

      {/* Stats row */}
      <div className="flex items-center justify-center gap-6 mt-4 pt-4 border-t border-subtle">
        <div className="text-center">
          <div className="text-lg font-semibold text-text-primary">2,847</div>
          <div className="text-xs text-text-tertiary">Total</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-semibold text-emerald-400">+127</div>
          <div className="text-xs text-text-tertiary">This week</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-semibold text-text-primary">98.2%</div>
          <div className="text-xs text-text-tertiary">Success</div>
        </div>
      </div>
    </div>
  )
}
