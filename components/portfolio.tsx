'use client'

/* Para quitar la prueba, borrá el bloque BOTÓN DEGRADADOS y su <GradientToggle />; luego borrá el bloque DEGRADADOS de globals.css. */
import { ArrowDown, ArrowUpRight, MapPin, Palette } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { AboutGallery } from './about-gallery'
import { ContactDetails } from './contact-details'
import { ContactForm } from './contact-form'
import { PortfolioNavigation } from './portfolio-navigation'
import { ProjectShowcase } from './project-showcase'
import { Timeline } from './timeline'

/* === INICIO BOTÓN DEGRADADOS === */
function GradientToggle() {
  const [enabled, setEnabled] = useState(false)
  const removalTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const root = document.documentElement
    return () => {
      if (removalTimer.current) clearTimeout(removalTimer.current)
      root.classList.remove('con-degradados', 'saliendo-degradados')
      document.querySelectorAll<HTMLElement>('#inicio, #sobre-mi, #proyectos, #trayectoria, #contacto')
        .forEach((section) => section.style.removeProperty('--gradient-parallax'))
    }
  }, [])

  useEffect(() => {
    if (!enabled || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const sections = document.querySelectorAll<HTMLElement>('#inicio, #sobre-mi, #proyectos, #trayectoria, #contacto')
    let frame = 0
    const update = () => {
      frame = 0
      sections.forEach((section) => {
        section.style.setProperty('--gradient-parallax', `${-section.getBoundingClientRect().top * 0.2}px`)
      })
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [enabled])

  function toggle() {
    const root = document.documentElement
    if (removalTimer.current) clearTimeout(removalTimer.current)
    if (!enabled) {
      root.classList.remove('saliendo-degradados')
      root.classList.add('con-degradados')
      setEnabled(true)
      return
    }
    setEnabled(false)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      root.classList.remove('con-degradados', 'saliendo-degradados')
    } else {
      root.classList.add('saliendo-degradados')
      removalTimer.current = setTimeout(() => root.classList.remove('con-degradados', 'saliendo-degradados'), 600)
    }
  }

  return <button
    type="button"
    onClick={toggle}
    aria-label="Probar degradados"
    aria-pressed={enabled}
    title="Probar degradados"
    style={{ position: 'fixed', right: 24, bottom: 24, zIndex: 70, width: 48, height: 48, display: 'grid', placeItems: 'center', border: '1px solid var(--cream)', borderRadius: '50%', background: enabled ? 'var(--coral)' : 'rgba(20,33,61,.82)', color: enabled ? 'var(--navy)' : 'var(--cream)', backdropFilter: 'blur(16px)', cursor: 'pointer', transition: 'background .6s, color .6s' }}
  ><Palette size={21} aria-hidden="true" /></button>
}
/* === FIN BOTÓN DEGRADADOS === */

function SectionHeading({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle: string }) {
  return <div className="section-heading reveal"><span className="section-eyebrow">{eyebrow}</span><h2>{title}</h2><p>{subtitle}</p><span className="heading-line" aria-hidden="true" /></div>
}

export default function Portfolio() {
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal')
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('revealed'); observer.unobserve(entry.target) }
    }), { threshold: 0.08 })
    elements.forEach((element) => { element.classList.add('will-reveal'); observer.observe(element) })
    return () => observer.disconnect()
  }, [])

  return <main>
    <GradientToggle />
    <PortfolioNavigation />
    <section id="inicio" className="hero dark-section">
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-content">
        <span className="hero-greeting hero-enter">HOLA, SOY</span>
        <h1 className="hero-enter">[Tu nombre]<br/><span>[Tu apellido]</span></h1>
        <p className="hero-roles hero-enter">[Rol 1] <span>·</span> [Rol 2] <span>·</span> [Rol 3]</p>
        <p className="hero-description hero-enter">[Una breve descripción de quién sos y qué hacés]</p>
        <div className="hero-actions hero-enter"><a className="button button-primary" href="#contacto">Conectemos <ArrowUpRight size={17}/></a><span className="button button-outline" aria-disabled="true">Descargar CV <ArrowDown size={16}/></span></div>
        <p className="hero-location hero-enter"><MapPin size={15}/> [Ciudad, Provincia, País]</p>
      </div>
      <a className="scroll-hint" href="#sobre-mi" aria-label="Ir a la sección Sobre mí"><span>DESLIZÁ PARA DESCUBRIR</span><ArrowDown size={15}/></a>
    </section>

    <section id="sobre-mi" className="light-section section"><div className="container"><SectionHeading eyebrow="UN POCO SOBRE MÍ" title="Sobre mí" subtitle="La persona detrás de las ideas."/><div className="about-grid"><div className="about-copy reveal"><span className="small-label">HOLA, QUÉ BUENO TENERTE ACÁ</span><h3>Detrás de cada idea,<br/><em>hay una historia.</em></h3><p>[Contá quién sos, qué te apasiona y cómo llegaste a hacer lo que hacés.]</p><p>[Compartí un poco sobre tu forma de trabajar, tus intereses y lo que te gustaría crear.]</p><a className="inline-link" href="#contacto">Conoceme un poco más <ArrowUpRight size={16}/></a></div><div className="photo-frame reveal"><div className="photo-placeholder"><span className="photo-monogram">[ ]</span><span>TU FOTOGRAFÍA AQUÍ</span></div><span className="photo-caption">UN GUSTO CONOCERTE <span>✳</span></span></div></div></div><AboutGallery/></section>

    <section id="proyectos" className="dark-section section"><div className="container"><SectionHeading eyebrow="UNA SELECCIÓN DE MI TRABAJO" title="Proyectos" subtitle="Ideas que se convierten en experiencias."/><ProjectShowcase/><p className="section-footnote">Una selección para completar con tus propios proyectos.</p></div></section>

    <section id="trayectoria" className="light-section section"><div className="container"><SectionHeading eyebrow="CADA PASO CUENTA" title="Trayectoria" subtitle="Mi recorrido y logros."/><Timeline/></div></section>

    <section id="contacto" className="contact dark-section section"><div className="container"><div className="section-heading contact-heading reveal"><h2>Hablemos, no seas tímido/a</h2><span className="heading-line" aria-hidden="true" /></div><div className="contact-layout"><ContactDetails/><ContactForm/></div></div></section>
    <footer className="footer dark-section">© 2026 [Mi nombre]. Todos los derechos reservados.</footer>
  </main>
}
