'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import {
  ArrowRight,
  Github,
  Menu,
  X,
  Shield,
  Zap,
  Lock,
  Eye,
  Server,
  Key,
  Globe,
  FileKey,
  CheckCircle2,
  Cpu,
  Clock,
  RefreshCw,
  Fingerprint,
  HardDrive,
  Network,
  ShieldCheck,
  Timer,
  Layers
} from 'lucide-react'
import QwenLogo from '@/components/QwenLogo'

export default function FeaturesPage() {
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

  const coreFeatures = [
    {
      icon: Lock,
      title: 'AES-256-GCM Encryption',
      description: 'Military-grade encryption standard used by governments and financial institutions worldwide. Your files are protected with the strongest encryption available.',
      details: [
        'Authenticated encryption with associated data (AEAD)',
        '256-bit key length for maximum security',
        'Galois/Counter Mode for performance and security',
        'NIST-approved cryptographic standard'
      ]
    },
    {
      icon: Eye,
      title: 'Zero-Knowledge Architecture',
      description: 'We never see your files. Encryption happens on your device before upload. Even our servers cannot access your original data.',
      details: [
        'Client-side encryption before upload',
        'No access to encryption keys on server',
        'Mathematically impossible to decrypt',
        'Full privacy guaranteed by design'
      ]
    },
    {
      icon: Key,
      title: 'Per-File Unique Keys',
      description: 'Each file gets its own cryptographic key. Compromising one file never affects others. Defense in depth at its finest.',
      details: [
        'Unique key derivation per file',
        'Isolated encryption domains',
        'Forward secrecy protection',
        'Key rotation support'
      ]
    }
  ]

  const performanceFeatures = [
    {
      icon: Zap,
      title: 'Lightning Fast Processing',
      description: 'Optimized encryption algorithms ensure minimal latency. Large files process in seconds, not minutes.',
      stat: '< 1s',
      statLabel: 'for 100MB files'
    },
    {
      icon: Server,
      title: 'Distributed Storage',
      description: 'Encrypted files are stored across multiple secure data centers with automatic failover.',
      stat: '99.99%',
      statLabel: 'availability SLA'
    },
    {
      icon: Globe,
      title: 'Global CDN Delivery',
      description: 'Recipients download files from the nearest edge location. Fast, reliable access worldwide.',
      stat: '200+',
      statLabel: 'edge locations'
    }
  ]

  const securityFeatures = [
    {
      icon: Fingerprint,
      title: 'Passphrase Protection',
      description: 'Your passphrase is the key. We use PBKDF2 with 100,000 iterations to derive encryption keys from your passphrase.'
    },
    {
      icon: Timer,
      title: 'Expiration Controls',
      description: 'Set files to automatically expire after 1 hour to 30 days. Expired links become permanently inaccessible.'
    },
    {
      icon: RefreshCw,
      title: 'Download Limits',
      description: 'Restrict downloads from 1 to 100. Once the limit is reached, the file becomes unavailable.'
    },
    {
      icon: ShieldCheck,
      title: 'Password Protection',
      description: 'Add an extra password layer on top of encryption. Recipients need both the link and password.'
    },
    {
      icon: HardDrive,
      title: 'Secure Deletion',
      description: 'When files expire or reach download limits, they are cryptographically shredded from our servers.'
    },
    {
      icon: Network,
      title: 'TLS 1.3 Transport',
      description: 'All data in transit is protected with TLS 1.3, the latest transport security protocol.'
    }
  ]

  const enterpriseFeatures = [
    {
      title: 'Team Management',
      description: 'Organize users into teams with role-based access controls.'
    },
    {
      title: 'Audit Logs',
      description: 'Complete audit trail of all encryption, sharing, and access events.'
    },
    {
      title: 'SSO Integration',
      description: 'SAML 2.0 and OIDC support for enterprise identity providers.'
    },
    {
      title: 'Custom Retention',
      description: 'Set organization-wide file retention and expiration policies.'
    },
    {
      title: 'API Access',
      description: 'Full programmatic access with rate limits scaled for enterprise.'
    },
    {
      title: 'Dedicated Support',
      description: '24/7 priority support with dedicated account management.'
    }
  ]

  const complianceItems = [
    { label: 'SOC 2 Type II', desc: 'Certified' },
    { label: 'GDPR', desc: 'Compliant' },
    { label: 'HIPAA', desc: 'Ready' },
    { label: 'ISO 27001', desc: 'Aligned' },
    { label: 'CCPA', desc: 'Compliant' }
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
                className={`text-sm transition-colors relative group ${
                  link.href === '/features' ? 'text-text-primary' : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                {link.label}
                <span className={`absolute -bottom-1 left-0 h-px bg-text-primary transition-all ${
                  link.href === '/features' ? 'w-full' : 'w-0 group-hover:w-full'
                }`} />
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
      <section className="relative pt-28 md:pt-36 pb-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-3xl">
            <div
              className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 mb-6 transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            >
              <Shield className="w-4 h-4 text-purple-400" />
              <span className="text-sm text-purple-400">Security Features</span>
            </div>

            <h1
              className={`text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight mb-6 transition-all duration-700 delay-100 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            >
              Enterprise-grade security,{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-violet-400 to-indigo-400">
                zero complexity
              </span>
            </h1>

            <p
              className={`text-lg text-text-secondary leading-relaxed mb-8 transition-all duration-700 delay-200 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            >
              Every feature is designed with security at its core. Military-grade encryption,
              zero-knowledge architecture, and complete control over your files.
            </p>

            <div
              className={`flex flex-wrap items-center gap-4 transition-all duration-700 delay-300 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            >
              <Link
                href="https://encrypt.qwenfile.xyz"
                target="_blank"
                className="group inline-flex items-center gap-2 px-6 py-3 bg-text-primary text-surface rounded-full font-medium hover:bg-text-secondary transition-all"
              >
                Try it free
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/sdk"
                className="inline-flex items-center gap-2 px-6 py-3 border border-subtle rounded-full hover:border-subtle-hover transition-colors"
              >
                <FileKey className="w-4 h-4" />
                <span>View SDK</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Core Features */}
      <section className="py-16 md:py-24 px-6 border-t border-subtle">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Core Security Features</h2>
            <p className="text-text-secondary max-w-2xl mx-auto">
              The foundation of Qwen File&apos;s security. No compromises, no shortcuts.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {coreFeatures.map((feature, i) => {
              const Icon = feature.icon
              return (
                <div
                  key={i}
                  className="p-8 rounded-2xl bg-gradient-to-br from-purple-500/10 to-indigo-500/5 border border-purple-500/20 hover:border-purple-500/40 transition-all"
                >
                  <div className="w-14 h-14 rounded-xl bg-purple-500/20 flex items-center justify-center mb-6">
                    <Icon className="w-7 h-7 text-purple-400" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                  <p className="text-text-secondary mb-6 leading-relaxed">{feature.description}</p>
                  <ul className="space-y-2">
                    {feature.details.map((detail, j) => (
                      <li key={j} className="flex items-center gap-2 text-sm text-text-tertiary">
                        <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Performance Features */}
      <section className="py-16 md:py-24 px-6 border-t border-subtle">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-4">
              <Zap className="w-4 h-4 text-emerald-400" />
              <span className="text-sm text-emerald-400">Performance</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Built for Speed & Scale</h2>
            <p className="text-text-secondary max-w-2xl mx-auto">
              Security doesn&apos;t mean slow. Qwen File is optimized for performance at any scale.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {performanceFeatures.map((feature, i) => {
              const Icon = feature.icon
              return (
                <div
                  key={i}
                  className="p-8 rounded-xl border border-subtle bg-surface-raised/50 hover:bg-surface-raised hover:border-subtle-hover transition-all group"
                >
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-lg bg-surface-overlay flex items-center justify-center group-hover:bg-emerald-500/10 transition-colors">
                      <Icon className="w-6 h-6 text-text-secondary group-hover:text-emerald-400 transition-colors" />
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-emerald-400">{feature.stat}</div>
                      <div className="text-xs text-text-tertiary">{feature.statLabel}</div>
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-text-secondary leading-relaxed">{feature.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Access Control Features */}
      <section className="py-16 md:py-24 px-6 border-t border-subtle">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 mb-4">
              <Key className="w-4 h-4 text-blue-400" />
              <span className="text-sm text-blue-400">Access Control</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Complete Control Over Your Files</h2>
            <p className="text-text-secondary max-w-2xl mx-auto">
              Fine-grained access controls let you decide exactly who can access your files and for how long.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {securityFeatures.map((feature, i) => {
              const Icon = feature.icon
              return (
                <div
                  key={i}
                  className="p-6 rounded-xl border border-subtle bg-surface-raised/30 hover:bg-surface-raised hover:border-subtle-hover transition-all group"
                >
                  <div className="w-10 h-10 rounded-lg bg-surface-overlay flex items-center justify-center mb-4 group-hover:bg-blue-500/10 transition-colors">
                    <Icon className="w-5 h-5 text-text-secondary group-hover:text-blue-400 transition-colors" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-text-secondary leading-relaxed">{feature.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Enterprise Features */}
      <section className="py-16 md:py-24 px-6 border-t border-subtle">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 mb-4">
                <Layers className="w-4 h-4 text-orange-400" />
                <span className="text-sm text-orange-400">Enterprise</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 leading-tight">
                Enterprise-ready features for teams
              </h2>
              <p className="text-text-secondary mb-8 leading-relaxed">
                Scale Qwen File across your organization with advanced team management,
                compliance features, and dedicated support.
              </p>
              <Link
                href="#"
                className="inline-flex items-center gap-2 px-6 py-3 bg-text-primary text-surface rounded-full font-medium hover:bg-text-secondary transition-colors"
              >
                Contact Sales
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {enterpriseFeatures.map((feature, i) => (
                <div
                  key={i}
                  className="p-5 rounded-xl border border-subtle bg-surface-raised/30 hover:bg-surface-raised transition-all"
                >
                  <h4 className="font-semibold mb-2">{feature.title}</h4>
                  <p className="text-sm text-text-tertiary">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Compliance */}
      <section className="py-16 md:py-24 px-6 border-t border-subtle">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Compliance & Certifications</h2>
          <p className="text-text-secondary mb-12 max-w-2xl mx-auto">
            Qwen File meets the highest standards for security and compliance.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-8">
            {complianceItems.map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-3 px-6 py-4 rounded-xl border border-subtle bg-surface-raised/50"
              >
                <ShieldCheck className="w-6 h-6 text-emerald-400" />
                <div className="text-left">
                  <div className="font-semibold">{item.label}</div>
                  <div className="text-xs text-text-tertiary">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="relative rounded-2xl border border-subtle overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-surface to-blue-500/5" />
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-purple-500/10 to-transparent" />

            <div className="relative px-8 py-16 md:px-16 md:py-20 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-surface-overlay mb-6">
                <QwenLogo size={40} />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Experience enterprise security today
              </h2>
              <p className="text-text-secondary mb-8 max-w-md mx-auto">
                Start encrypting files for free. No account required.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link
                  href="https://encrypt.qwenfile.xyz"
                  target="_blank"
                  className="group inline-flex items-center gap-2 px-8 py-4 bg-text-primary text-surface rounded-full font-medium hover:bg-text-secondary transition-all"
                >
                  Start encrypting free
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/use-cases"
                  className="inline-flex items-center gap-2 px-8 py-4 border border-subtle rounded-full hover:border-subtle-hover transition-colors"
                >
                  View Use Cases
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-subtle">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <QwenLogo size={24} />
              <span className="text-lg font-semibold">Qwen File</span>
              <span className="text-sm text-text-tertiary">Intelligent file encryption</span>
            </div>

            <div className="flex items-center gap-6">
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
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-subtle flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-text-tertiary">
            <span>&copy; 2026 Qwen File. All rights reserved.</span>
            <div className="flex items-center gap-6">
              <Link href="#" className="hover:text-text-primary transition-colors">Privacy</Link>
              <Link href="#" className="hover:text-text-primary transition-colors">Terms</Link>
              <Link href="#" className="hover:text-text-primary transition-colors">Security</Link>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}
