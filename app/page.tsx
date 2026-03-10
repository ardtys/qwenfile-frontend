'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import {
  ArrowRight,
  Github,
  Menu,
  X,
  Sparkles,
  Shield,
  Zap,
  Lock,
  Key,
  CheckCircle2,
  FileKey,
  Users
} from 'lucide-react'

import {
  TopographicCard,
  ContributionGraph,
  StatsCard,
  GitHubCard,
  TechStackCard,
  SocialCard,
} from '@/components/bento'
import QwenLogo from '@/components/QwenLogo'

export default function ClawFileLanding() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/features', label: 'Features' },
    { href: '/use-cases', label: 'Use Cases' },
    { href: '/sdk', label: 'SDK' },
  ]

  return (
    <main className="min-h-screen bg-surface text-text-primary overflow-x-hidden">
      {/* Ambient background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 dotted-grid opacity-50" />
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-purple-500/[0.03] rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-blue-500/[0.03] rounded-full blur-[100px]" />
      </div>

      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 navbar-glass border-b border-subtle">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <QwenLogo size={28} className="transition-transform group-hover:scale-110" />
            <span className="text-xl font-bold tracking-tight">Qwen File</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-text-secondary hover:text-text-primary transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="https://encrypt.qwenfile.xyz"
              target="_blank"
              className="text-sm px-4 py-2 bg-text-primary text-surface rounded-full hover:bg-text-secondary transition-colors"
            >
              Launch App
            </Link>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-text-secondary hover:text-text-primary"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-subtle bg-surface/95 backdrop-blur-lg">
            <div className="px-6 py-4 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-text-secondary hover:text-text-primary transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="https://encrypt.qwenfile.xyz"
                target="_blank"
                className="inline-block text-sm px-4 py-2 bg-text-primary text-surface rounded-full"
              >
                Launch App
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section className="relative pt-32 md:pt-40 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h1
                className={`text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight mb-6 transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                Secure file sharing for the AI era
              </h1>

              <p
                className={`text-lg text-text-secondary leading-relaxed mb-8 transition-all duration-700 delay-100 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                End-to-end encrypted file sharing with zero-knowledge architecture.
                Your files are encrypted before they leave your device.
              </p>

              <div
                className={`flex flex-wrap items-center gap-4 mb-12 transition-all duration-700 delay-200 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                <Link
                  href="https://encrypt.qwenfile.xyz"
                  target="_blank"
                  className="group inline-flex items-center gap-2 px-6 py-3 bg-text-primary text-surface rounded-full font-medium hover:bg-text-secondary transition-all"
                >
                  Start encrypting
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="/sdk"
                  className="inline-flex items-center gap-2 px-6 py-3 text-text-secondary hover:text-text-primary transition-colors"
                >
                  View SDK
                </Link>
              </div>

              <div
                className={`flex items-center gap-8 text-sm text-text-tertiary transition-all duration-700 delay-300 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                <span>AES-256 encryption</span>
                <span>Zero-knowledge</span>
                <span>No account needed</span>
              </div>
            </div>

            {/* Hero visual */}
            <div className={`relative hidden lg:flex items-center justify-center transition-all duration-1000 delay-200 ${mounted ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
              <div className="relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-72 h-72 rounded-full border border-purple-500/20 animate-rotate" style={{ animationDuration: '20s' }} />
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-56 h-56 rounded-full border border-purple-500/30 animate-rotate-reverse" style={{ animationDuration: '15s' }} />
                </div>

                <div className="relative z-10 p-8">
                  <div className="relative">
                    <div className="absolute inset-0 bg-purple-500/20 rounded-full blur-3xl" />
                    <QwenLogo size={160} className="relative z-10" />
                  </div>
                </div>

                <div className="absolute inset-0 animate-rotate" style={{ animationDuration: '12s' }}>
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-4">
                    <div className="p-2 bg-surface-raised border border-subtle rounded-lg">
                      <Lock className="w-4 h-4 text-purple-400" />
                    </div>
                  </div>
                </div>
                <div className="absolute inset-0 animate-rotate-reverse" style={{ animationDuration: '18s' }}>
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-4">
                    <div className="p-2 bg-surface-raised border border-subtle rounded-lg">
                      <Shield className="w-4 h-4 text-emerald-400" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Grid */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="bento-grid">
            <TopographicCard />
            <ContributionGraph />
            <StatsCard />
            <GitHubCard />
            <TechStackCard />
            <SocialCard />
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 px-6 border-t border-subtle">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center">
            How it works
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Encrypt',
                desc: 'Select your file and set a passphrase. Encryption happens on your device using AES-256-GCM.',
                icon: FileKey
              },
              {
                step: '02',
                title: 'Configure',
                desc: 'Set expiration time and download limits. Control exactly who can access your files.',
                icon: Key
              },
              {
                step: '03',
                title: 'Share',
                desc: 'Get a secure link. Recipients decrypt with the passphrase you share separately.',
                icon: Users
              },
            ].map((item) => {
              const Icon = item.icon
              return (
                <div key={item.step} className="group">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-full bg-surface-overlay flex items-center justify-center group-hover:bg-purple-500/10 transition-colors">
                      <Icon className="w-5 h-5 text-text-secondary group-hover:text-purple-400 transition-colors" />
                    </div>
                    <span className="text-4xl font-bold text-text-tertiary/30">{item.step}</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-text-secondary leading-relaxed">{item.desc}</p>
                </div>
              )
            })}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/features"
              className="inline-flex items-center gap-2 text-text-secondary hover:text-text-primary transition-colors"
            >
              View all features
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-20 px-6 border-t border-subtle">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Why Qwen File
              </h2>
              <div className="space-y-4 text-text-secondary leading-relaxed">
                <p>
                  Traditional file sharing stores your files on servers where they can be
                  accessed, logged, and analyzed. That&apos;s a problem when you&apos;re dealing
                  with sensitive data.
                </p>
                <p>
                  Qwen File encrypts files on your device before upload. Our servers only
                  see encrypted data that we cannot decrypt. Your privacy is guaranteed
                  by math, not policy.
                </p>
              </div>
              <Link
                href="/use-cases"
                className="inline-flex items-center gap-2 mt-6 text-text-secondary hover:text-text-primary transition-colors"
              >
                See use cases
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Code preview */}
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-purple-500/10 to-blue-500/10 rounded-2xl blur-2xl opacity-50" />
              <div className="relative bg-surface-raised border border-subtle rounded-xl overflow-hidden">
                <div className="flex items-center gap-2 px-4 py-3 border-b border-subtle">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500/20" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/20" />
                    <div className="w-3 h-3 rounded-full bg-green-500/20" />
                  </div>
                  <span className="text-xs text-text-tertiary ml-2">encrypt.ts</span>
                </div>
                <pre className="p-5 text-sm overflow-x-auto">
                  <code className="leading-loose">
                    <span className="syntax-keyword">import</span> {'{ QwenFile }'} <span className="syntax-keyword">from</span> <span className="syntax-string">&apos;@qwen/file-sdk&apos;</span>{'\n'}
                    {'\n'}
                    <span className="syntax-keyword">const</span> qwen = <span className="syntax-keyword">new</span> <span className="syntax-type">QwenFile</span>(){'\n'}
                    {'\n'}
                    <span className="syntax-keyword">const</span> result = <span className="syntax-keyword">await</span> qwen.<span className="syntax-function">encrypt</span>(file, {'{\n'}
                    {'  '}expiresIn: <span className="syntax-string">&apos;24h&apos;</span>,{'\n'}
                    {'  '}maxDownloads: <span className="syntax-number">10</span>{'\n'}
                    {'}'}){'\n'}
                    {'\n'}
                    console.<span className="syntax-function">log</span>(result.shareLink)
                  </code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <QwenLogo size={48} className="mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to secure your files?
          </h2>
          <p className="text-text-secondary mb-8 max-w-md mx-auto">
            Free to use, no account required.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="https://encrypt.qwenfile.xyz"
              target="_blank"
              className="group inline-flex items-center gap-2 px-8 py-4 bg-text-primary text-surface rounded-full font-medium hover:bg-text-secondary transition-all"
            >
              Start encrypting
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/sdk"
              className="inline-flex items-center gap-2 px-8 py-4 border border-subtle rounded-full hover:border-subtle-hover transition-colors"
            >
              Explore SDK
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-subtle">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <QwenLogo size={24} />
              <span className="font-semibold">Qwen File</span>
            </div>

            <div className="flex items-center gap-8 text-sm text-text-tertiary">
              <Link href="/features" className="hover:text-text-primary transition-colors">Features</Link>
              <Link href="/use-cases" className="hover:text-text-primary transition-colors">Use Cases</Link>
              <Link href="/sdk" className="hover:text-text-primary transition-colors">SDK</Link>
            </div>

            <div className="flex items-center gap-4">
              <a
                href="https://github.com/qwenfile"
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-tertiary hover:text-text-primary transition-colors"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://x.com/qwenfile"
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-tertiary hover:text-text-primary transition-colors"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <a
                href="https://t.me/qwenfile"
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-tertiary hover:text-text-primary transition-colors"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                </svg>
              </a>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-subtle text-center text-sm text-text-tertiary">
            <span>&copy; 2026 Qwen File</span>
          </div>
        </div>
      </footer>
    </main>
  )
}
