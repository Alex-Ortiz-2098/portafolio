'use client'

import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react'
import Link from 'next/link'
import { useEffect } from 'react'
import { AboutGallery } from './about-gallery'
import { ContactDetails } from './contact-details'
import { ContactForm } from './contact-form'
import { PortfolioNavigation } from './portfolio-navigation'
import { ProjectShowcase } from './project-showcase'
import { ThemeSwitcher } from './theme-switcher'
import { Timeline } from './timeline'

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

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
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
  }, [])

  return <main>
    <ThemeSwitcher />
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

    <section id="proyectos" className="dark-section section"><div className="container"><SectionHeading eyebrow="UNA SELECCIÓN DE MI TRABAJO" title="Proyectos" subtitle="Ideas que se convierten en experiencias."/><ProjectShowcase/><div className="section-more"><Link className="button button-outline" href="/proyectos">Ver más proyectos <ArrowUpRight size={16}/></Link></div><p className="section-footnote">Una selección para completar con tus propios proyectos.</p></div></section>

    <section id="trayectoria" className="light-section section"><div className="container"><SectionHeading eyebrow="CADA PASO CUENTA" title="Trayectoria" subtitle="Mi recorrido y logros."/><Timeline/><div className="section-more"><Link className="button button-outline" href="/trayectoria">Ver más trayectoria <ArrowUpRight size={16}/></Link></div></div></section>

    <section id="contacto" className="contact dark-section section"><div className="container"><div className="section-heading contact-heading reveal"><h2>Hablemos, no seas tímido/a</h2><span className="heading-line" aria-hidden="true" /></div><div className="contact-layout"><ContactDetails/><ContactForm/></div></div></section>
    <footer className="footer dark-section">© 2026 [Mi nombre]. Todos los derechos reservados.</footer>
  </main>
}
