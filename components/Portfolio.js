'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'

const PROJECTS = [
  {
    id: 1,
    title: 'Luminary – SaaS Dashboard',
    category: 'UI/UX Design',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
    color: '#C8A96E',
  },
  {
    id: 2,
    title: 'Verdant – Brand Identity',
    category: 'Branding',
    image: 'https://images.unsplash.com/photo-1634084462412-b54873c0a56d?w=800&q=80',
    color: '#7A9E7E',
  },
  {
    id: 3,
    title: 'Onyx – E-Commerce Platform',
    category: 'Web Development',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
    color: '#B85C38',
  },
  {
    id: 4,
    title: 'Pulse – Health & Wellness App',
    category: 'UI/UX Design',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80',
    color: '#C8A96E',
  },
  {
    id: 5,
    title: 'Meridian – Architecture Firm',
    category: 'Web Development',
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80',
    color: '#7A9E7E',
  },
  {
    id: 6,
    title: 'Crest – Financial Startup',
    category: 'Digital Marketing',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80',
    color: '#B85C38',
  },
]

export default function Portfolio() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 100)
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
    <section
      id="portfolio"
      ref={sectionRef}
      className="py-28 px-6 bg-ink dark:bg-cream/5"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="reveal text-xs uppercase tracking-widest text-gold mb-3 font-medium">
              Selected Work
            </div>
            <h2 className="reveal font-display text-4xl md:text-5xl lg:text-6xl font-bold text-cream leading-tight">
              Projects We're<br />Proud Of
            </h2>
          </div>
          <p className="reveal max-w-xs text-sm text-cream/50 leading-relaxed md:text-right">
            A curated selection of recent collaborations across design, development and branding.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 stagger">
          {PROJECTS.map((project) => (
            <div
              key={project.id}
              className="reveal portfolio-card group relative overflow-hidden rounded-2xl cursor-pointer"
              style={{ aspectRatio: '4/3' }}
            >
              {/* Image */}
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />

              {/* Overlay */}
              <div className="portfolio-overlay absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-transparent flex flex-col justify-end p-6">
                <div
                  className="text-xs uppercase tracking-widest mb-2"
                  style={{ color: project.color }}
                >
                  {project.category}
                </div>
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-lg font-bold text-cream leading-snug">
                    {project.title}
                  </h3>
                  <div
                    className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: project.color }}
                  >
                    <ArrowUpRight size={14} className="text-ink" />
                  </div>
                </div>
              </div>

              {/* Category pill (always visible) */}
              <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-ink/70 backdrop-blur-sm text-cream text-[10px] uppercase tracking-wider">
                {project.category}
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="reveal mt-12 text-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 border border-gold/40 text-gold text-sm font-medium rounded-full hover:bg-gold hover:text-ink transition-all duration-300"
          >
            Let's Build Something
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  )
}
