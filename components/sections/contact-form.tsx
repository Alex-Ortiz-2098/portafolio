'use client'

import { Send } from 'lucide-react'
import { useState } from 'react'
import { contactInfo } from './contact-details'

type ContactMessage = { name: string; email: string; subject: string; message: string }
type FieldErrors = Partial<Record<keyof ContactMessage, string>>

function prepareContactEmail(data: ContactMessage) {
  if (!contactInfo.email) throw new Error('Falta configurar el correo de contacto.')
  const subject = encodeURIComponent(data.subject.trim() || `Contacto de ${data.name.trim()}`)
  const body = encodeURIComponent(`${data.message.trim()}\n\nNombre: ${data.name.trim()}\nEmail: ${data.email.trim()}`)
  window.location.href = `mailto:${contactInfo.email}?subject=${subject}&body=${body}`
}

export function ContactForm() {
  const [errors, setErrors] = useState<FieldErrors>({})
  const [notice, setNotice] = useState('')
  const [sending, setSending] = useState(false)

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const data: ContactMessage = {
      name: String(formData.get('name') || ''),
      email: String(formData.get('email') || ''),
      subject: String(formData.get('subject') || ''),
      message: String(formData.get('message') || ''),
    }
    const nextErrors: FieldErrors = {}
    if (!data.name.trim()) nextErrors.name = 'Ingresá tu nombre.'
    if (!data.email.trim()) nextErrors.email = 'Ingresá tu email.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) nextErrors.email = 'Ingresá un email válido.'
    if (!data.message.trim()) nextErrors.message = 'Escribí tu mensaje.'
    setErrors(nextErrors)
    setNotice('')
    if (Object.keys(nextErrors).length) return
    setSending(true)
    try {
      prepareContactEmail(data)
      setNotice('Revisá tu aplicación de correo y enviá el mensaje desde allí.')
    } catch {
      setNotice('No se pudo preparar el mensaje. El correo de contacto todavía no está configurado.')
    } finally {
      setSending(false)
    }
  }

  function clearError(field: keyof ContactMessage) {
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }))
  }

  return <form className="contact-form glass" onSubmit={handleSubmit} noValidate>
    <div className="contact-form-row">
      <div className="field"><label htmlFor="contact-name">Tu nombre</label><input id="contact-name" name="name" autoComplete="name" placeholder="Tu nombre" aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-error' : undefined} onChange={() => clearError('name')} />{errors.name && <span className="field-error" id="name-error">{errors.name}</span>}</div>
      <div className="field"><label htmlFor="contact-email">Tu email</label><input id="contact-email" name="email" type="email" autoComplete="email" placeholder="tu@email.com" aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-error' : undefined} onChange={() => clearError('email')} />{errors.email && <span className="field-error" id="email-error">{errors.email}</span>}</div>
    </div>
    <div className="field"><label htmlFor="contact-subject">Asunto</label><input id="contact-subject" name="subject" placeholder="¿De qué querés hablar?" /></div>
    <div className="field"><label htmlFor="contact-message">Mensaje</label><textarea id="contact-message" name="message" placeholder="Contame sobre tu idea..." aria-invalid={!!errors.message} aria-describedby={errors.message ? 'message-error' : undefined} onChange={() => clearError('message')} />{errors.message && <span className="field-error" id="message-error">{errors.message}</span>}</div>
    <button className="button button-primary form-button" type="submit" disabled={sending}><Send size={17} aria-hidden="true" />{sending ? 'Enviando...' : 'Enviar mensaje'}</button>
    <p className="form-note" role="status">{notice || 'El mensaje se prepara en tu aplicación de correo.'}</p>
  </form>
}
