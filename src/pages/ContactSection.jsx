// src/pages/ContactSection.jsx
// ─────────────────────────────────────────────
// Contact Section
// - Name, Email, Message fields
// - Form validation (required fields, email format)
// - Loading state on submit
// - Success message after submit
// ─────────────────────────────────────────────

import { useState, useEffect, useRef } from 'react';
import './ContactSection.css';

// ── Contact Info Items ─────────────────────────
const CONTACT_INFO = [
  { icon: '◈', label: 'Email',    value: 'hello@vortex.studio' },
  { icon: '◎', label: 'Phone',    value: '+1 (555) 234-5678' },
  { icon: '⬡', label: 'Location', value: 'San Francisco, CA' },
];

// ── Main Contact Section ───────────────────────
function ContactSection() {
  // Form field values
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  });

  // Validation error messages
  const [errors, setErrors] = useState({});

  // Which input is currently focused
  const [focused, setFocused] = useState(null);

  // Loading state while "submitting"
  const [loading, setLoading] = useState(false);

  // Success state after form submission
  const [submitted, setSubmitted] = useState(false);

  // Title animation
  const [titleVisible, setTitleVisible] = useState(false);
  const titleRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setTitleVisible(true); },
      { threshold: 0.2 }
    );
    if (titleRef.current) observer.observe(titleRef.current);
    return () => observer.disconnect();
  }, []);

  // ── Update a field value & clear its error ──
  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  // ── Validate all fields ──
  const validate = () => {
    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = 'Full name is required';
    }

    if (!form.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!form.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (form.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }

    return newErrors;
  };

  // ── Handle form submit ──
  const handleSubmit = () => {
    const validationErrors = validate();

    // If there are errors, show them and stop
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // Simulate API call with a timeout
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1800);
  };

  // ── Dynamic input class based on focus/error ──
  const getInputClass = (field) => {
    let cls = 'contact-input';
    if (errors[field]) cls += ' contact-input--error';
    else if (focused === field) cls += ' contact-input--focused';
    return cls;
  };

  return (
    <section className="contact section-wrapper" id="contact">

      {/* Section Header */}
      <div
        ref={titleRef}
        className={`section-header ${titleVisible ? 'animate-visible' : 'animate-hidden'}`}
      >
        <span className="section-label">✦ GET IN TOUCH</span>
        <h2 className="section-title">
          Let's Build <span className="highlight">Together</span>
        </h2>
        <p className="section-subtitle">
          Have a project in mind? We'd love to hear about it.
        </p>
      </div>

      {/* ── Two-column layout: Info | Form ── */}
      <div className="contact__wrapper">

        {/* ── Left: Contact Info ── */}
        <div className="contact__info">
          {CONTACT_INFO.map(({ icon, label, value }) => (
            <div key={label} className="contact__info-item">
              <span className="contact__info-icon">{icon}</span>
              <div>
                <div className="contact__info-label">{label.toUpperCase()}</div>
                <div className="contact__info-value">{value}</div>
              </div>
            </div>
          ))}

          {/* Quote block */}
          <blockquote className="contact__quote">
            "Every great product starts with a great conversation."
          </blockquote>
        </div>

        {/* ── Right: Contact Form ── */}
        <div className="contact__form-box">

          {/* ─── Success Screen ─── */}
          {submitted ? (
            <div className="contact__success">
              <div className="contact__success-icon">✓</div>
              <h3 className="contact__success-title">Message Sent!</h3>
              <p className="contact__success-text">
                We'll get back to you within 24 hours.
              </p>
            </div>
          ) : (
            /* ─── Form Fields ─── */
            <div className="contact__form">

              {/* Name Field */}
              <div className="contact__field">
                <label className="contact__label">Full Name</label>
                <input
                  type="text"
                  placeholder="John Doe"
                  value={form.name}
                  className={getInputClass('name')}
                  onChange={(e) => handleChange('name', e.target.value)}
                  onFocus={() => setFocused('name')}
                  onBlur={() => setFocused(null)}
                />
                {errors.name && (
                  <span className="contact__error">{errors.name}</span>
                )}
              </div>

              {/* Email Field */}
              <div className="contact__field">
                <label className="contact__label">Email Address</label>
                <input
                  type="email"
                  placeholder="john@example.com"
                  value={form.email}
                  className={getInputClass('email')}
                  onChange={(e) => handleChange('email', e.target.value)}
                  onFocus={() => setFocused('email')}
                  onBlur={() => setFocused(null)}
                />
                {errors.email && (
                  <span className="contact__error">{errors.email}</span>
                )}
              </div>

              {/* Message Field */}
              <div className="contact__field">
                <label className="contact__label">Your Message</label>
                <textarea
                  placeholder="Tell us about your project..."
                  value={form.message}
                  rows={5}
                  className={getInputClass('message')}
                  onChange={(e) => handleChange('message', e.target.value)}
                  onFocus={() => setFocused('message')}
                  onBlur={() => setFocused(null)}
                />
                {errors.message && (
                  <span className="contact__error">{errors.message}</span>
                )}
              </div>

              {/* Submit Button */}
              <button
                className="btn-primary contact__submit"
                onClick={handleSubmit}
                disabled={loading}
              >
                {loading ? 'Sending...' : 'Send Message →'}
              </button>

            </div>
          )}
        </div>
      </div>

      {/* ── Footer Strip ── */}
      <div className="contact__footer">
        <span>© 2025 Vortex Studio. All rights reserved.</span>
        <span className="contact__footer-credit">Crafted with ❤️ & React</span>
      </div>

    </section>
  );
}

export default ContactSection;
