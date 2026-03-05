'use client'

import { useState, useEffect, useRef } from 'react'
import { Send, CheckCircle, Mail, User, MessageSquare } from 'lucide-react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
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

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email.trim()) {
      e.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      e.email = 'Enter a valid email address'
    }
    if (!form.message.trim()) e.message = 'Message is required'
    else if (form.message.trim().length < 20) e.message = 'Message must be at least 20 characters'
    return e
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
      setForm({ name: '', email: '', message: '' })
    }, 1400)
  }

  const CONTACT_INFO = [
    { label: 'Email', value: 'hello@formastudio.co', icon: Mail },
    { label: 'Project Inquiries', value: 'work@formastudio.co', icon: Send },
  ]

  return (
    <section id="contact" ref={sectionRef} className="py-28 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-16">
          <div className="reveal text-xs uppercase tracking-widest text-gold mb-3 font-medium">
            Get in Touch
          </div>
          <h2 className="reveal font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
            Let's Create<br />
            <em className="not-italic text-gold">Something Great</em>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left: info */}
          <div className="reveal flex flex-col justify-between gap-10">
            <div>
              <p className="text-base opacity-60 leading-relaxed max-w-md mb-10">
                Whether you have a clear vision or just a vague idea — we'd love to hear
                from you. Tell us about your project and let's figure out how to make it exceptional.
              </p>
              <div className="flex flex-col gap-4">
                {CONTACT_INFO.map(({ label, value, icon: Icon }) => (
                  <div key={label} className="flex items-center gap-4 group">
                    <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center">
                      <Icon size={16} className="text-gold" />
                    </div>
                    <div>
                      <div className="text-xs uppercase tracking-wider opacity-40 mb-0.5">{label}</div>
                      <div className="text-sm font-medium group-hover:text-gold transition-colors">{value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Decorative */}
            <div className="hidden lg:block relative h-48">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-40 h-40 rounded-full border border-gold/20 flex items-center justify-center">
                  <div className="w-28 h-28 rounded-full border border-gold/30 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-gold/20 flex items-center justify-center">
                      <span className="font-display text-gold text-xl font-bold">F.</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: form */}
          <div className="reveal">
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-full min-h-[340px] gap-4 text-center p-10 rounded-2xl border border-gold/30 bg-gold/5">
                <CheckCircle size={48} className="text-gold" />
                <h3 className="font-display text-2xl font-bold">Message Sent!</h3>
                <p className="text-sm opacity-60 max-w-xs">
                  Thank you for reaching out. We'll get back to you within 24 hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 text-xs uppercase tracking-widest text-gold border-b border-gold/40 hover:border-gold transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
                {/* Name */}
                <div>
                  <label className="block text-xs uppercase tracking-widest opacity-60 mb-2">
                    Your Name
                  </label>
                  <div className="relative">
                    <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 opacity-30" />
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Alex Johnson"
                      className={`w-full pl-10 pr-4 py-3.5 rounded-xl border bg-transparent text-sm outline-none transition-all ${
                        errors.name
                          ? 'border-rust text-rust'
                          : 'border-black/20 dark:border-white/20 focus:border-gold dark:focus:border-gold'
                      }`}
                    />
                  </div>
                  {errors.name && <p className="mt-1 text-xs text-rust">{errors.name}</p>}
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs uppercase tracking-widest opacity-60 mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 opacity-30" />
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="alex@company.com"
                      className={`w-full pl-10 pr-4 py-3.5 rounded-xl border bg-transparent text-sm outline-none transition-all ${
                        errors.email
                          ? 'border-rust text-rust'
                          : 'border-black/20 dark:border-white/20 focus:border-gold dark:focus:border-gold'
                      }`}
                    />
                  </div>
                  {errors.email && <p className="mt-1 text-xs text-rust">{errors.email}</p>}
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs uppercase tracking-widest opacity-60 mb-2">
                    Message
                  </label>
                  <div className="relative">
                    <MessageSquare size={16} className="absolute left-4 top-3.5 opacity-30" />
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us about your project..."
                      rows={5}
                      className={`w-full pl-10 pr-4 py-3.5 rounded-xl border bg-transparent text-sm outline-none transition-all resize-none ${
                        errors.message
                          ? 'border-rust'
                          : 'border-black/20 dark:border-white/20 focus:border-gold dark:focus:border-gold'
                      }`}
                    />
                  </div>
                  {errors.message && <p className="mt-1 text-xs text-rust">{errors.message}</p>}
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="mt-2 flex items-center justify-center gap-2 w-full py-4 bg-gold text-ink font-semibold rounded-xl hover:bg-gold-light transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-ink/30 border-t-ink rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send size={16} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
