'use client'

import { useEffect, useRef } from 'react'
import { Layers, Code2, Palette, TrendingUp } from 'lucide-react'

const SERVICES = [
  {
    icon: Layers,
    title: 'UI/UX Design',
    description:
      'We design interfaces that feel intuitive and delight users — from research and wireframes to pixel-perfect high-fidelity prototypes.',
    tag: '01',
    accent: '#C8A96E',
  },
  {
    icon: Code2,
    title: 'Web Development',
    description:
      'Clean, performant code using modern frameworks. We build fast, scalable web experiences optimized for every device and screen.',
    tag: '02',
    accent: '#7A9E7E',
  },
  {
    icon: Palette,
    title: 'Brand Identity',
    description:
      'From logo mark to full brand system — we craft identities that communicate clearly, stand out immediately, and scale with you.',
    tag: '03',
    accent: '#B85C38',
  },
  {
    icon: TrendingUp,
    title: 'Digital Marketing',
    description:
      'Strategy-led campaigns that drive real results. We connect your brand to the right audience with data-backed creative execution.',
    tag: '04',
    accent: '#C8A96E',
  },
]

export default function Services() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 120)
            })
          }
        })
      },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="services" ref={sectionRef} className="py-28 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="reveal text-xs uppercase tracking-widest text-gold mb-3 font-medium">
              What We Do
            </div>
            <h2 className="reveal font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Services Built<br />for Impact
            </h2>
          </div>
          <p className="reveal max-w-xs text-sm opacity-60 leading-relaxed md:text-right">
            Four disciplines, one integrated approach — everything your brand needs to thrive online.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 stagger">
          {SERVICES.map((service) => {
            const Icon = service.icon
            return (
              <div
                key={service.title}
                className="reveal card-lift group relative flex flex-col p-8 rounded-2xl border border-black/[0.08] dark:border-white/[0.08] bg-white/50 dark:bg-white/[0.03] hover:border-gold/40 cursor-default"
              >
                {/* Tag */}
                <div className="absolute top-6 right-6 font-display text-5xl font-bold opacity-[0.05] group-hover:opacity-10 transition-opacity">
                  {service.tag}
                </div>

                {/* Icon */}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-6"
                  style={{ backgroundColor: service.accent + '20' }}
                >
                  <Icon size={22} style={{ color: service.accent }} />
                </div>

                {/* Content */}
                <h3 className="font-display text-xl font-bold mb-3 group-hover:text-gold transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-sm opacity-60 leading-relaxed flex-1">{service.description}</p>

                {/* Bottom line */}
                <div
                  className="mt-6 h-0.5 w-8 rounded-full transition-all duration-500 group-hover:w-full"
                  style={{ backgroundColor: service.accent }}
                />
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
