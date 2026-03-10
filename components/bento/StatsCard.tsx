'use client'

import { useState, useEffect } from 'react'
import { Lock, ArrowUpRight, Shield, Sparkles } from 'lucide-react'

export default function StatsCard() {
  const [isHovered, setIsHovered] = useState(false)
  const [currentFile, setCurrentFile] = useState(0)

  const recentFiles = [
    { name: 'report.pdf', agent: 'User-7X2', time: '2m ago' },
    { name: 'contract.docx', agent: 'User-4KL', time: '5m ago' },
    { name: 'data.xlsx', agent: 'User-9MN', time: '12m ago' },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentFile((prev) => (prev + 1) % recentFiles.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  const file = recentFiles[currentFile]

  return (
    <div
      className="bento-item relative overflow-hidden flex flex-col group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-violet-500/5 via-transparent to-fuchsia-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

      {/* Decorative animated circles */}
      <div className="absolute top-4 right-4">
        <svg width="70" height="70" viewBox="0 0 70 70" className="text-text-tertiary/20">
          <circle
            cx="35"
            cy="35"
            r="32"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            className="animate-rotate"
            style={{ transformOrigin: '35px 35px' }}
          />
          <circle
            cx="35"
            cy="35"
            r="24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="4 4"
            className="animate-rotate-reverse"
            style={{ transformOrigin: '35px 35px' }}
          />
          {/* Orbiting dot */}
          <circle
            cx="35"
            cy="3"
            r="3"
            fill="rgba(167, 139, 250, 0.5)"
            className="animate-rotate"
            style={{ transformOrigin: '35px 35px' }}
          />
        </svg>
      </div>

      {/* Glowing icon container */}
      <div className="relative w-32 h-24 rounded-lg mb-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-500/20 to-fuchsia-500/20" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative">
            <Lock className={`w-10 h-10 text-violet-400/80 transition-all duration-500 ${isHovered ? 'scale-110' : 'scale-100'}`} />
            {/* Pulse rings */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 border border-violet-400/30 rounded-full animate-ping" style={{ animationDuration: '2s' }} />
            </div>
          </div>
        </div>
        {/* Shimmer effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-shimmer" />
      </div>

      {/* Content with animation */}
      <div className="relative">
        <div className="flex items-center gap-2 text-xs text-text-tertiary mb-2">
          <div className="flex gap-[3px]">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="w-1 h-3 bg-violet-400/60 rounded-full"
                style={{
                  animation: `wave 1s ease-in-out infinite`,
                  animationDelay: `${i * 0.15}s`,
                }}
              />
            ))}
          </div>
          <span>Last encrypted...</span>
          <Sparkles className="w-3 h-3 text-violet-400/50 animate-pulse" />
        </div>

        {/* Animated file name */}
        <div className="relative h-7 overflow-hidden">
          <h3
            className="text-lg font-medium text-text-primary transition-all duration-500"
            style={{
              transform: `translateY(${isHovered ? -2 : 0}px)`,
            }}
          >
            {file.name}
          </h3>
        </div>

        <div className="space-y-1 mt-1">
          <div className="text-sm text-text-secondary flex items-center gap-1">
            <span className="text-text-tertiary">by</span>
            <span className="text-violet-400/80">{file.agent}</span>
          </div>
          <div className="text-sm text-text-secondary flex items-center gap-1">
            <span className="text-text-tertiary">via</span>
            <span>Qwen File</span>
            <span className="text-xs text-text-tertiary ml-2">{file.time}</span>
          </div>
        </div>
      </div>

      {/* File indicator dots */}
      <div className="flex items-center gap-2 mt-4">
        {recentFiles.map((_, i) => (
          <div
            key={i}
            className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
              i === currentFile ? 'bg-violet-400 scale-125' : 'bg-text-tertiary/30'
            }`}
          />
        ))}
      </div>

      {/* Arrow link with hover effect */}
      <div className="absolute bottom-4 right-4">
        <div className={`
          p-2 rounded-full border border-subtle
          transition-all duration-300 cursor-pointer
          ${isHovered ? 'border-violet-400/50 bg-violet-500/10' : 'hover:border-subtle-hover'}
        `}>
          <ArrowUpRight className={`w-4 h-4 transition-all duration-300 ${isHovered ? 'text-violet-400' : 'text-text-tertiary'}`} />
        </div>
      </div>

      <style jsx>{`
        @keyframes wave {
          0%, 100% { transform: scaleY(1); }
          50% { transform: scaleY(1.8); }
        }
      `}</style>
    </div>
  )
}
