import { Mail, MapPin, Phone } from 'lucide-react'

// Completá estos datos para activar los enlaces de contacto.
export const contactInfo = {
  email: 'unajalexmatias@gmail.com',
  phone: '+54 11 4097-4821',
  location: 'Buenos Aires, Argentina',
  github: 'https://github.com/Alex-Ortiz-2098',
  linkedin: 'https://linkedin.com/in/alex-matias-ortiz',
  other: '',
}

export function ContactDetails() {
  const cards = [
    { label: 'Email', value: contactInfo.email || '[mi@email.com]', href: contactInfo.email ? `mailto:${contactInfo.email}` : undefined, Icon: Mail },
    { label: 'Teléfono', value: contactInfo.phone || '[+54 ...]', href: contactInfo.phone ? `tel:${contactInfo.phone.replace(/[^+\d]/g, '')}` : undefined, Icon: Phone },
    { label: 'Ubicación', value: contactInfo.location, href: undefined, Icon: MapPin },
  ]
  const socials = [
    { label: 'GitHub', href: contactInfo.github, icon: <i className="brand-icon github-icon" aria-hidden="true" /> },
    { label: 'LinkedIn', href: contactInfo.linkedin, icon: <i className="brand-icon linkedin-icon" aria-hidden="true" /> },
    { label: 'Otra red social', href: contactInfo.other, icon: <Mail size={19} aria-hidden="true" /> },
  ]

  return <div className="contact-details">
    <div className="contact-cards">{cards.map(({ label, value, href, Icon }) => {
      const content = <><span className="contact-icon"><Icon size={19} aria-hidden="true" /></span><span className="contact-card-copy"><strong>{label}</strong><span>{value}</span></span></>
      return href ? <a className="contact-card" href={href} key={label}>{content}</a> : <div className="contact-card" key={label}>{content}</div>
    })}</div>
    <h3>Conectá conmigo</h3>
    <div className="contact-socials" aria-label="Redes sociales">{socials.map(({ label, href, icon }) => href
      ? <a href={href} key={label} aria-label={label} target="_blank" rel="noopener noreferrer">{icon}</a>
      : <span key={label} aria-label={`${label} por configurar`}>{icon}</span>)}</div>
  </div>
}
