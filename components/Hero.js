'use client'

import { useEffect, useRef } from 'react'
import { ArrowRight, ChevronDown } from 'lucide-react'

const MARQUEE_ITEMS = [
  'UI/UX Design',
  'Web Development',
  'Brand Identity',
  'Digital Strategy',
  'Motion Design',
  'Creative Direction',
]

export default function Hero() {
  const heroRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 150)
            })
          }
        })
      },
      { threshold: 0.1 }
    )
    if (heroRef.current) observer.observe(heroRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        {/* Gradient mesh */}
        <div className="absolute inset-0 bg-cream dark:bg-ink" />
        <div className="absolute top-0 right-0 w-[60%] h-full bg-gradient-to-bl from-gold/10 via-transparent to-transparent" />
        <div className="absolute bottom-0 left-0 w-[40%] h-[60%] bg-gradient-to-tr from-rust/5 via-transparent to-transparent" />

        {/* Geometric shapes */}
        <div className="absolute top-24 right-[10%] w-72 h-72 rounded-full border border-gold/20 animate-[spin_40s_linear_infinite]" />
        <div className="absolute top-32 right-[12%] w-48 h-48 rounded-full border border-gold/10 animate-[spin_25s_linear_infinite_reverse]" />
        <div className="absolute bottom-32 left-[5%] w-32 h-32 border border-rust/20 rotate-45" />
        <div className="absolute top-[40%] left-[2%] w-4 h-4 bg-gold rounded-full animate-float" />
        <div className="absolute top-[60%] right-[5%] w-2 h-2 bg-rust rounded-full animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute top-[20%] left-[20%] w-3 h-3 bg-sage rounded-full animate-float" style={{ animationDelay: '4s' }} />

        {/* Large background text */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-display text-[20vw] font-bold text-black/[0.03] dark:text-white/[0.03] select-none whitespace-nowrap">
          FORMA
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 pt-28 pb-16 w-full">
        <div className="max-w-4xl">
          {/* Badge */}
          <div className="reveal inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/40 text-gold text-xs font-medium tracking-widest uppercase mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
            Creative Design Studio
          </div>

          {/* Headline */}
          <h1 className="reveal font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[1.05] text-balance mb-6">
            We Craft{' '}
            <em className="not-italic text-gold">Bold</em>
            <br />
            Digital{' '}
            <span className="relative inline-block">
              Experiences
              <span className="absolute -bottom-1 left-0 right-0 h-[3px] gold-line rounded-full" />
            </span>
          </h1>

          {/* Subtext */}
          <p className="reveal font-body text-lg md:text-xl opacity-60 max-w-xl leading-relaxed mb-10">
            Forma Studio partners with ambitious brands to build products people
            remember — from pixel-perfect interfaces to market-defining identities.
          </p>

          {/* CTAs */}
          <div className="reveal flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <a
              href="#portfolio"
              className="group flex items-center gap-2 px-7 py-3.5 bg-ink dark:bg-cream text-cream dark:text-ink font-semibold rounded-full hover:bg-gold hover:text-ink dark:hover:bg-gold dark:hover:text-ink transition-all duration-300"
            >
              View Our Work
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#contact"
              className="flex items-center gap-2 px-7 py-3.5 border border-current opacity-60 hover:opacity-100 hover:border-gold hover:text-gold rounded-full font-medium transition-all duration-300"
            >
              Start a Project
            </a>
          </div>

          {/* Stats */}
          <div className="reveal mt-16 flex gap-10 opacity-70">
            {[
              { number: '120+', label: 'Projects Delivered' },
              { number: '8yr', label: 'In the Industry' },
              { number: '40+', label: 'Happy Clients' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="font-display text-3xl font-bold text-gold">{stat.number}</div>
                <div className="text-xs uppercase tracking-wider mt-0.5 opacity-70">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Marquee */}
      <div className="border-t border-b border-gold/20 py-3 overflow-hidden">
        <div className="flex gap-8 animate-[marquee_20s_linear_infinite] whitespace-nowrap" style={{ width: 'max-content' }}>
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={i} className="text-xs uppercase tracking-widest opacity-40 flex items-center gap-8">
              {item}
              <span className="w-1 h-1 rounded-full bg-gold inline-block" />
            </span>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-40">
        <span className="text-[10px] uppercase tracking-widest">Scroll</span>
        <ChevronDown size={16} className="animate-bounce" />
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  )
}
