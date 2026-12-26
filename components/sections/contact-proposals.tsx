'use client'

import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { contactInfo } from './contact-details'

type SectionId = '1' | '2'

const SERVICES_1 = ['Diseño', 'Desarrollo', 'Animación', 'Otro'] as const

const SLIDES = [
  {
    image: '/gallery-team.webp',
    quote: '“[Testimonio] Trabajar con Alex transformó nuestra idea en una plataforma sólida y clara.”',
    client: '[Cliente 1]',
    website: 'proyecto-uno.com',
    year: '2026',
    investment: '[Presupuesto]',
    services: ['Desarrollo Backend', 'Arquitectura API', 'Base de datos'],
  },
  {
    image: '/gallery-consistency.webp',
    quote: '“[Testimonio] Código limpio, entregas a tiempo y excelente comunicación en cada sprint.”',
    client: '[Cliente 2]',
    website: 'proyecto-dos.com',
    year: '2026',
    investment: '[Presupuesto]',
    services: ['C# / .NET 8', 'Autenticación JWT', 'Testing'],
  },
  {
    image: '/gallery-collaboration.webp',
    quote: '“[Testimonio] Resolvió problemas de concurrencia complejos con soluciones simples y medibles.”',
    client: '[Cliente 3]',
    website: 'proyecto-tres.com',
    year: '2026',
    investment: '[Presupuesto]',
    services: ['Python / Django', 'PostgreSQL', 'Docker'],
  },
] as const

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function SectionOne() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [details, setDetails] = useState('')
  const [errors, setErrors] = useState<{ name?: string; email?: string; details?: string }>({})
  const [sent, setSent] = useState(false)

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const next: typeof errors = {}
    if (!name.trim()) next.name = 'Ingresá tu nombre.'
    if (!email.trim() || !EMAIL_RE.test(email)) next.email = 'Ingresá un email válido.'
    if (!details.trim()) next.details = 'Contanos brevemente sobre tu proyecto.'
    setErrors(next)
    if (Object.keys(next).length === 0) setSent(true)
  }

  return (
    <div className="cp-panel cp-sec1 is-active">
      <div className="cp-sec1-inner">
        <h2 className="cp-sec1-title">Contactemos</h2>
        <div className="cp-sec1-subrow">
          <span className="cp-sec1-line" aria-hidden="true" />
          <p className="cp-sec1-subtitle">¿Tienes un proyecto?</p>
        </div>

        <div className="cp-sec1-cols">
          <form className="cp-sec1-form" onSubmit={handleSubmit} noValidate>

            <div className="cp-sec1-row">
              <div className="cp-line-field">
                <input
                  type="text"
                  placeholder="Nombre"
                  aria-label="Nombre"
                  value={name}
                  onChange={(e) => { setName(e.target.value); setErrors((p) => ({ ...p, name: undefined })) }}
                  aria-invalid={!!errors.name}
                />
                {errors.name && <span className="cp-error">{errors.name}</span>}
              </div>
              <div className="cp-line-field">
                <input
                  type="email"
                  placeholder="Email"
                  aria-label="Email"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setErrors((p) => ({ ...p, email: undefined })) }}
                  aria-invalid={!!errors.email}
                />
                {errors.email && <span className="cp-error">{errors.email}</span>}
              </div>
            </div>

            <div className="cp-line-field">
              <input
                type="text"
                placeholder="Detalles del proyecto"
                aria-label="Detalles del proyecto"
                value={details}
                onChange={(e) => { setDetails(e.target.value); setErrors((p) => ({ ...p, details: undefined })) }}
                aria-invalid={!!errors.details}
              />
              {errors.details && <span className="cp-error">{errors.details}</span>}
            </div>

            <button type="submit" className="cp-sec1-submit">
              Enviar solicitud
            </button>
            {sent && <p className="cp-success">¡Solicitud enviada! Te responderemos a la brevedad.</p>}
          </form>

          <aside className="cp-sec1-aside">
            <p>
              Contanos tus objetivos, los retos técnicos que querés resolver y tu presupuesto estimado para armar una propuesta a medida.
            </p>
            <div className="contact-socials">
              {contactInfo.github && (
                <a href={contactInfo.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                  <i className="brand-icon github-icon" aria-hidden="true" />
                </a>
              )}
              {contactInfo.linkedin && (
                <a href={contactInfo.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                  <i className="brand-icon linkedin-icon" aria-hidden="true" />
                </a>
              )}
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}

function SectionTwo({ visible }: { visible: boolean }) {
  const [slideIdx, setSlideIdx] = useState(0)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [country, setCountry] = useState('+54')
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({})
  const [sent, setSent] = useState(false)

  const slide = SLIDES[slideIdx]

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const next: typeof errors = {}
    if (!name.trim()) next.name = 'Ingresá tu nombre.'
    if (!email.trim() || !EMAIL_RE.test(email)) next.email = 'Ingresá un email válido.'
    if (!message.trim()) next.message = 'Contanos cómo podemos ayudarte.'
    setErrors(next)
    if (Object.keys(next).length === 0) setSent(true)
  }

  return (
    <div className={`cp-panel cp-sec2${visible ? ' is-active' : ''}`} aria-hidden={!visible}>
      <div className="cp-sec2-left">
        <span className="cp-logo cp-logo-dark">AO</span>
        <div className="cp-sec2-form-wrap">
          <h2>Trabajemos juntos</h2>
          <p className="cp-sec2-sub">Contanos tu idea y coordinamos una primera charla.</p>
          <form onSubmit={handleSubmit} noValidate>
            <div className="cp-line-field cp-line-dark">
              <input
                type="text"
                placeholder="Nombre"
                aria-label="Nombre"
                value={name}
                onChange={(e) => { setName(e.target.value); setErrors((p) => ({ ...p, name: undefined })) }}
                aria-invalid={!!errors.name}
              />
              {errors.name && <span className="cp-error">{errors.name}</span>}
            </div>
            <div className="cp-line-field cp-line-dark">
              <input
                type="email"
                placeholder="Email"
                aria-label="Email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setErrors((p) => ({ ...p, email: undefined })) }}
                aria-invalid={!!errors.email}
              />
              {errors.email && <span className="cp-error">{errors.email}</span>}
            </div>
            <div className="cp-line-field cp-line-dark cp-phone-field">
              <select aria-label="Código de país" value={country} onChange={(e) => setCountry(e.target.value)}>
                <option value="+54">AR +54</option>
                <option value="+34">ES +34</option>
                <option value="+52">MX +52</option>
                <option value="+1">US +1</option>
              </select>
              <input
                type="tel"
                placeholder="Teléfono"
                aria-label="Teléfono"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
            <div className="cp-line-field cp-line-dark">
              <textarea
                rows={3}
                placeholder="¿Cómo podemos ayudarte?"
                aria-label="¿Cómo podemos ayudarte?"
                value={message}
                onChange={(e) => { setMessage(e.target.value); setErrors((p) => ({ ...p, message: undefined })) }}
                aria-invalid={!!errors.message}
              />
              {errors.message && <span className="cp-error">{errors.message}</span>}
            </div>
            <button type="submit" className="cp-sec2-submit">
              Empezar
            </button>
            {sent && <p className="cp-success cp-success-dark">¡Mensaje enviado! Te responderemos pronto.</p>}
          </form>
          <p className="cp-sec2-email-alt">
            ¿Prefieres email?{' '}
            <a href={`mailto:${contactInfo.email || 'unajalexmatias@gmail.com'}`}>
              {contactInfo.email || 'unajalexmatias@gmail.com'}
            </a>
          </p>
        </div>
      </div>

      <div className="cp-sec2-right">
        <img src={slide.image} alt={`Proyecto ${slide.client}`} className="cp-sec2-bg" />
        <div className="cp-sec2-scrim" aria-hidden="true" />
        <div className="cp-sec2-overlay">
          <div className="cp-sec2-quote-row">
            <blockquote>{slide.quote}</blockquote>
            <div className="cp-sec2-arrows">
              <button
                type="button"
                aria-label="Testimonio anterior"
                onClick={() => setSlideIdx((i) => (i - 1 + SLIDES.length) % SLIDES.length)}
              >
                <ArrowLeft size={18} aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Siguiente testimonio"
                onClick={() => setSlideIdx((i) => (i + 1) % SLIDES.length)}
              >
                <ArrowRight size={18} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="cp-sec2-meta">
            <div>
              <span>Cliente ↓</span>
              <strong>{slide.client}</strong>
              <span>Sitio web ↓</span>
              <strong>{slide.website}</strong>
            </div>
            <div>
              <span>Año ↓</span>
              <strong>{slide.year}</strong>
              <span>Inversión ↓</span>
              <strong>{slide.investment}</strong>
            </div>
            <div>
              <span>Servicio ↓</span>
              <ul>
                {slide.services.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
            <div className="cp-sec2-client-logo" aria-hidden="true">AO</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export function ContactProposals() {
  return (
    <div className="cp-wrapper">
      <SectionOne />
    </div>
  )
}
