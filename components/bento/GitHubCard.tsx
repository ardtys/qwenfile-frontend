'use client'

import { useState } from 'react'
import { ArrowUpRight, Star, GitFork } from 'lucide-react'

export default function GitHubCard() {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div
      className="bento-item relative overflow-hidden bg-surface group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-500/5 via-transparent to-gray-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

      {/* Topographic lines background (subtle) */}
      <svg
        className="absolute inset-0 w-full h-full opacity-30"
        viewBox="0 0 200 200"
        preserveAspectRatio="xMidYMid slice"
      >
        {[...Array(10)].map((_, i) => (
          <path
            key={i}
            d={`M -10 ${15 + i * 22} Q ${50 + i * 8} ${8 + i * 18}, 100 ${25 + i * 20} T 220 ${20 + i * 22}`}
            fill="none"
            stroke="rgba(255, 255, 255, 0.04)"
            strokeWidth="1.5"
            className="transition-all duration-1000"
            style={{
              animation: `flowLine ${10 + i}s ease-in-out infinite`,
              animationDelay: `${i * 0.2}s`,
            }}
          />
        ))}
      </svg>

      {/* Floating GitHub Logo */}
      <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 transition-all duration-700 ${isHovered ? 'scale-110' : 'scale-100'}`}>
        <div className="relative">
          {/* Glow effect */}
          <div className={`absolute inset-0 bg-white/20 rounded-full blur-xl transition-opacity duration-500 ${isHovered ? 'opacity-100' : 'opacity-50'}`} />

          {/* Main logo container */}
          <div className="relative w-20 h-20 bg-text-primary rounded-full flex items-center justify-center animate-float shadow-lg shadow-white/10">
            <svg viewBox="0 0 24 24" className="w-12 h-12 text-surface" fill="currentColor">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
          </div>

          {/* Orbiting elements */}
          <div className="absolute inset-0 animate-rotate" style={{ animationDuration: '15s' }}>
            <Star className="absolute -top-2 left-1/2 -translate-x-1/2 w-3 h-3 text-yellow-400/60" fill="currentColor" />
          </div>
          <div className="absolute inset-0 animate-rotate-reverse" style={{ animationDuration: '20s' }}>
            <GitFork className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3 h-3 text-cyan-400/60" />
          </div>
        </div>
      </div>

      {/* Code snippets background with typing effect */}
      <div className="absolute bottom-0 left-0 right-0 p-4 text-[10px] font-mono leading-relaxed">
        <div className="space-y-1 text-text-tertiary/50">
          <div className="flex items-center">
            <span className="text-purple-400/50">const</span>
            <span className="ml-1">qwen</span>
            <span className="mx-1 text-gray-500">=</span>
            <span className="text-cyan-400/50">new</span>
            <span className="ml-1 text-yellow-400/50">QwenFile</span>
            <span className="text-gray-500">()</span>
            <span className="w-2 h-3 bg-text-tertiary/50 ml-1 animate-pulse" />
          </div>
          <div className="truncate opacity-70">
            <span className="text-purple-400/40">await</span>
            <span className="ml-1">qwen</span>
            <span className="text-gray-500">.</span>
            <span className="text-green-400/50">encrypt</span>
            <span className="text-gray-500">(</span>
            <span className="text-orange-400/50">file</span>
            <span className="text-gray-500">)</span>
          </div>
          <div className="truncate opacity-50">
            <span className="text-gray-500">// Intelligent encryption</span>
          </div>
        </div>
      </div>

      {/* Ghost mascot with bounce */}
      <div className={`absolute bottom-4 left-4 transition-transform duration-500 ${isHovered ? 'translate-y-0' : 'translate-y-2'}`}>
        <div className="animate-bounce-soft">
          <svg viewBox="0 0 40 50" className="w-10 h-12 text-text-primary/90 drop-shadow-lg">
            <ellipse cx="20" cy="18" rx="16" ry="16" fill="currentColor"/>
            <path d="M4 18 L4 42 Q8 38 12 42 Q16 38 20 42 Q24 38 28 42 Q32 38 36 42 L36 18" fill="currentColor"/>
            <circle cx="14" cy="16" r="3" fill="#0a0a0a"/>
            <circle cx="26" cy="16" r="3" fill="#0a0a0a"/>
            {/* Blinking animation effect */}
            <ellipse cx="14" cy="16" rx="3" ry="0.5" fill="#0a0a0a" className="animate-pulse" style={{ animationDuration: '3s' }} />
            <ellipse cx="26" cy="16" rx="3" ry="0.5" fill="#0a0a0a" className="animate-pulse" style={{ animationDuration: '3s' }} />
          </svg>
        </div>
      </div>

      {/* Stats badge */}
      <div className="absolute top-4 left-4 flex items-center gap-3 text-xs text-text-tertiary">
        <div className="flex items-center gap-1">
          <Star className="w-3 h-3" />
          <span>2.4k</span>
        </div>
        <div className="flex items-center gap-1">
          <GitFork className="w-3 h-3" />
          <span>342</span>
        </div>
      </div>

      {/* Arrow link */}
      <a
        href="https://github.com/qwenfile"
        target="_blank"
        rel="noopener noreferrer"
        className="absolute bottom-4 right-4"
      >
        <div className={`
          p-2 rounded-full border border-subtle
          transition-all duration-300
          ${isHovered ? 'border-text-tertiary bg-surface-overlay' : 'hover:border-subtle-hover'}
        `}>
          <ArrowUpRight className={`w-4 h-4 transition-all duration-300 ${isHovered ? 'text-text-primary rotate-12' : 'text-text-tertiary'}`} />
        </div>
      </a>

      <style jsx>{`
        @keyframes flowLine {
          0%, 100% { opacity: 0.3; transform: translateX(0); }
          50% { opacity: 0.5; transform: translateX(5px); }
        }
      `}</style>
    </div>
  )
}
