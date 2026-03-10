'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import {
  ArrowRight,
  Github,
  Menu,
  X,
  Briefcase,
  Cpu,
  Building2,
  GraduationCap,
  Scale,
  Heart,
  Code2,
  Newspaper,
  CheckCircle2,
  Shield,
  Zap,
  Lock,
  Users,
  FileKey
} from 'lucide-react'
import QwenLogo from '@/components/QwenLogo'

export default function UseCasesPage() {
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

  const primaryUseCases = [
    {
      icon: Cpu,
      title: 'AI Agent Workflows',
      subtitle: 'Secure file handling for autonomous AI systems',
      description: 'When AI agents process sensitive documents, traditional file sharing creates massive security risks. Qwen File provides zero-knowledge encryption that keeps data private even from the processing infrastructure.',
      benefits: [
        'Process customer data without exposing to AI providers',
        'Comply with data residency requirements',
        'Audit trail for all file operations',
        'SDK integration in under 10 minutes'
      ],
      stats: [
        { value: '10x', label: 'Faster integration' },
        { value: '100%', label: 'Data privacy' },
        { value: '0', label: 'Data leaks' }
      ],
      color: 'purple'
    },
    {
      icon: Building2,
      title: 'Enterprise Teams',
      subtitle: 'Confidential document sharing at scale',
      description: 'Share board documents, financial reports, and strategic plans across departments without worrying about data breaches. Role-based access and audit logs provide complete visibility.',
      benefits: [
        'Granular access controls per team',
        'Complete audit logging for compliance',
        'SSO integration with existing identity',
        'Custom retention policies'
      ],
      stats: [
        { value: '99.99%', label: 'Uptime SLA' },
        { value: 'SOC 2', label: 'Certified' },
        { value: '24/7', label: 'Support' }
      ],
      color: 'blue'
    },
    {
      icon: Scale,
      title: 'Legal & Compliance',
      subtitle: 'Privileged document transfer with audit trails',
      description: 'Transfer contracts, case files, and sensitive legal documents with end-to-end encryption. Meet attorney-client privilege requirements with zero-knowledge architecture.',
      benefits: [
        'Attorney-client privilege protection',
        'Matter-based organization',
        'Expiring links for document review',
        'Detailed access logs for discovery'
      ],
      stats: [
        { value: 'AES-256', label: 'Encryption' },
        { value: 'GDPR', label: 'Compliant' },
        { value: '100%', label: 'Auditable' }
      ],
      color: 'emerald'
    },
    {
      icon: Heart,
      title: 'Healthcare & Life Sciences',
      subtitle: 'HIPAA-ready file sharing for patient data',
      description: 'Share medical records, research data, and clinical trial results with the encryption standards required by healthcare regulations. Patient privacy is mathematically guaranteed.',
      benefits: [
        'HIPAA-compliant file handling',
        'Patient data stays encrypted',
        'Secure research collaboration',
        'Audit trails for compliance'
      ],
      stats: [
        { value: 'HIPAA', label: 'Ready' },
        { value: 'PHI', label: 'Protected' },
        { value: 'Zero', label: 'Knowledge' }
      ],
      color: 'rose'
    }
  ]

  const secondaryUseCases = [
    {
      icon: GraduationCap,
      title: 'Research & Academia',
      description: 'Protect research data, collaborate on papers, and share datasets securely with peers and institutions.',
      tags: ['Research Data', 'Collaboration', 'IP Protection']
    },
    {
      icon: Newspaper,
      title: 'Media & Journalism',
      description: 'Secure source communications and protect sensitive materials with encrypted file drops.',
      tags: ['Source Protection', 'SecureDrop', 'Whistleblower']
    },
    {
      icon: Code2,
      title: 'Software Development',
      description: 'Share API keys, certificates, and sensitive configs securely within development teams.',
      tags: ['Secrets Management', 'CI/CD', 'DevSecOps']
    },
    {
      icon: Briefcase,
      title: 'Financial Services',
      description: 'Exchange financial documents, reports, and sensitive client data with bank-grade encryption.',
      tags: ['Financial Data', 'Client Reports', 'Regulatory']
    }
  ]

  const testimonials = [
    {
      quote: "Qwen File solved our biggest challenge: letting AI agents process customer documents without ever exposing the raw data. Game changer.",
      author: "Sarah Chen",
      role: "CTO, DataFlow AI",
      useCase: "AI Agent Workflows"
    },
    {
      quote: "Our legal team finally has a secure way to share case files with outside counsel. The audit logs alone are worth it for compliance.",
      author: "Michael Torres",
      role: "General Counsel, TechCorp",
      useCase: "Legal & Compliance"
    },
    {
      quote: "We process sensitive patient data for research. Qwen File's zero-knowledge architecture made our IRB approval process much smoother.",
      author: "Dr. Emily Watson",
      role: "Research Director, BioMed Institute",
      useCase: "Healthcare & Life Sciences"
    }
  ]

  const getColorClasses = (color: string) => {
    const colors: Record<string, { bg: string; border: string; text: string; badge: string }> = {
      purple: {
        bg: 'from-purple-500/10 to-indigo-500/5',
        border: 'border-purple-500/20 hover:border-purple-500/40',
        text: 'text-purple-400',
        badge: 'bg-purple-500/10 border-purple-500/20'
      },
      blue: {
        bg: 'from-blue-500/10 to-cyan-500/5',
        border: 'border-blue-500/20 hover:border-blue-500/40',
        text: 'text-blue-400',
        badge: 'bg-blue-500/10 border-blue-500/20'
      },
      emerald: {
        bg: 'from-emerald-500/10 to-green-500/5',
        border: 'border-emerald-500/20 hover:border-emerald-500/40',
        text: 'text-emerald-400',
        badge: 'bg-emerald-500/10 border-emerald-500/20'
      },
      rose: {
        bg: 'from-rose-500/10 to-pink-500/5',
        border: 'border-rose-500/20 hover:border-rose-500/40',
        text: 'text-rose-400',
        badge: 'bg-rose-500/10 border-rose-500/20'
      }
    }
    return colors[color] || colors.purple
  }

  return (
    <main className="min-h-screen bg-surface text-text-primary overflow-x-hidden">
      {/* Ambient background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 dotted-grid opacity-50" />
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-purple-500/[0.03] rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-emerald-500/[0.03] rounded-full blur-[100px]" />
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
                  link.href === '/use-cases' ? 'text-text-primary' : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                {link.label}
                <span className={`absolute -bottom-1 left-0 h-px bg-text-primary transition-all ${
                  link.href === '/use-cases' ? 'w-full' : 'w-0 group-hover:w-full'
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
              className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-6 transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            >
              <Briefcase className="w-4 h-4 text-emerald-400" />
              <span className="text-sm text-emerald-400">Use Cases</span>
            </div>

            <h1
              className={`text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight mb-6 transition-all duration-700 delay-100 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            >
              Built for every{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400">
                workflow
              </span>
            </h1>

            <p
              className={`text-lg text-text-secondary leading-relaxed mb-8 transition-all duration-700 delay-200 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            >
              From AI-powered automation to legal compliance, Qwen File adapts to your
              security needs. See how teams across industries protect their most sensitive files.
            </p>

            <div
              className={`flex flex-wrap gap-3 transition-all duration-700 delay-300 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            >
              {['AI Agents', 'Enterprise', 'Legal', 'Healthcare', 'Research', 'Finance'].map((tag) => (
                <span key={tag} className="px-3 py-1.5 rounded-full bg-surface-overlay border border-subtle text-sm text-text-secondary">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Primary Use Cases */}
      <section className="py-16 md:py-24 px-6">
        <div className="max-w-6xl mx-auto space-y-16">
          {primaryUseCases.map((useCase, i) => {
            const Icon = useCase.icon
            const colors = getColorClasses(useCase.color)
            const isReversed = i % 2 === 1

            return (
              <div
                key={i}
                className={`grid lg:grid-cols-2 gap-12 items-center ${isReversed ? 'lg:flex-row-reverse' : ''}`}
              >
                <div className={isReversed ? 'lg:order-2' : ''}>
                  <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full ${colors.badge} border mb-4`}>
                    <Icon className={`w-4 h-4 ${colors.text}`} />
                    <span className={`text-sm ${colors.text}`}>{useCase.title}</span>
                  </div>

                  <h2 className="text-3xl md:text-4xl font-bold mb-3">{useCase.subtitle}</h2>
                  <p className="text-text-secondary mb-8 leading-relaxed">{useCase.description}</p>

                  <ul className="space-y-3 mb-8">
                    {useCase.benefits.map((benefit, j) => (
                      <li key={j} className="flex items-center gap-3">
                        <CheckCircle2 className={`w-5 h-5 ${colors.text} shrink-0`} />
                        <span className="text-text-secondary">{benefit}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="https://encrypt.qwenfile.xyz"
                    target="_blank"
                    className="group inline-flex items-center gap-2 px-6 py-3 bg-text-primary text-surface rounded-full font-medium hover:bg-text-secondary transition-all"
                  >
                    Get started free
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>

                <div className={`${isReversed ? 'lg:order-1' : ''}`}>
                  <div className={`p-8 rounded-2xl bg-gradient-to-br ${colors.bg} border ${colors.border} transition-all`}>
                    <div className="flex items-center gap-4 mb-8">
                      <div className={`w-16 h-16 rounded-xl ${colors.badge} border flex items-center justify-center`}>
                        <Icon className={`w-8 h-8 ${colors.text}`} />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold">{useCase.title}</h3>
                        <p className="text-sm text-text-tertiary">Secure file handling</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                      {useCase.stats.map((stat, j) => (
                        <div key={j} className="text-center p-4 rounded-lg bg-surface/50">
                          <div className={`text-2xl font-bold ${colors.text}`}>{stat.value}</div>
                          <div className="text-xs text-text-tertiary">{stat.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Secondary Use Cases */}
      <section className="py-16 md:py-24 px-6 border-t border-subtle">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">More industries we serve</h2>
            <p className="text-text-secondary max-w-2xl mx-auto">
              Qwen File provides secure file sharing for any workflow that handles sensitive data.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {secondaryUseCases.map((useCase, i) => {
              const Icon = useCase.icon
              return (
                <div
                  key={i}
                  className="group p-8 rounded-xl border border-subtle bg-surface-raised/30 hover:bg-surface-raised hover:border-subtle-hover transition-all"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-surface-overlay flex items-center justify-center shrink-0 group-hover:bg-purple-500/10 transition-colors">
                      <Icon className="w-6 h-6 text-text-secondary group-hover:text-purple-400 transition-colors" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">{useCase.title}</h3>
                      <p className="text-text-secondary mb-4 leading-relaxed">{useCase.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {useCase.tags.map((tag) => (
                          <span key={tag} className="px-2 py-1 text-xs bg-surface-overlay rounded-md text-text-tertiary">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-24 px-6 border-t border-subtle">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Trusted by security-conscious teams</h2>
            <p className="text-text-secondary max-w-lg mx-auto">
              See how teams across industries use Qwen File to protect their sensitive files.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, i) => (
              <div
                key={i}
                className="p-6 rounded-xl border border-subtle bg-surface-raised/50 hover:bg-surface-raised transition-all"
              >
                <div className="mb-4">
                  <span className="px-2 py-1 text-xs bg-surface-overlay rounded-md text-text-tertiary">
                    {testimonial.useCase}
                  </span>
                </div>
                <p className="text-text-secondary mb-6 leading-relaxed">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500/20 to-blue-500/20 flex items-center justify-center text-sm font-medium">
                    {testimonial.author.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <div className="font-medium text-sm">{testimonial.author}</div>
                    <div className="text-xs text-text-tertiary">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Qwen File */}
      <section className="py-16 md:py-24 px-6 border-t border-subtle">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why teams choose Qwen File</h2>
            <p className="text-text-secondary max-w-2xl mx-auto">
              No matter your use case, these core benefits apply.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { icon: Shield, title: 'Zero-Knowledge', desc: 'We never see your files' },
              { icon: Zap, title: 'Instant Setup', desc: 'No account required' },
              { icon: Lock, title: 'AES-256', desc: 'Military-grade encryption' },
              { icon: Users, title: 'Team Ready', desc: 'Scale to enterprise' }
            ].map((item, i) => {
              const Icon = item.icon
              return (
                <div key={i} className="text-center p-6">
                  <div className="w-12 h-12 rounded-lg bg-surface-overlay flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-6 h-6 text-text-secondary" />
                  </div>
                  <h3 className="font-semibold mb-1">{item.title}</h3>
                  <p className="text-sm text-text-tertiary">{item.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="relative rounded-2xl border border-subtle overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 via-surface to-purple-500/5" />
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-emerald-500/10 to-transparent" />

            <div className="relative px-8 py-16 md:px-16 md:py-20 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-surface-overlay mb-6">
                <QwenLogo size={40} />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Ready to secure your workflow?
              </h2>
              <p className="text-text-secondary mb-8 max-w-md mx-auto">
                Start encrypting files for free. No account required. Experience enterprise-grade security today.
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
                  href="/features"
                  className="inline-flex items-center gap-2 px-8 py-4 border border-subtle rounded-full hover:border-subtle-hover transition-colors"
                >
                  View all features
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
