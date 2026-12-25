'use client'

import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { useEffect, useState } from 'react'
import { AboutGallery } from './about-gallery'
import { AsciiPhoto } from './ascii-photo'
import { ContactDetails, contactInfo } from './contact-details'
import { ContactForm } from './contact-form'
import { PortfolioNavigation } from '../layout/portfolio-navigation'
import { DotMatrixPreloader } from '../layout/dot-matrix-preloader'
import { ThemeSwitcher } from '../layout/theme-switcher'
import { ProjectShowcase } from './project-showcase'
import { Timeline } from './timeline'

function SectionHeading({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle: string }) {
  return <div className="section-heading reveal"><span className="section-eyebrow">{eyebrow}</span><h2>{title}</h2><p>{subtitle}</p><span className="heading-line" aria-hidden="true" /></div>
}

const HERO_ROLES = [
  'Desarrollador Backend',
  'Desarrollador C# / .NET 8',
  'Desarrollador Python / Django',
  'Estudiante de Ingeniería en Informática',
]
const HERO_DESCRIPTION = 'Estudiante de Ingeniería en Informática enfocado en desarrollo Backend con C#/.NET 8 y Python/Django.'
const LOOP_HERO_DESCRIPTION = false

function HeroCopy() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [roleFading, setRoleFading] = useState(false)
  const [typedDescription, setTypedDescription] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [entryCount, setEntryCount] = useState(0)

  useEffect(() => {
    const onPreloaderDone = () => setEntryCount((count) => count + 1)
    window.addEventListener('preloader:done', onPreloaderDone)
    const hasPreloader = document.querySelector('canvas[aria-label="Bienvenido"]')
    if (!hasPreloader) {
      setEntryCount((count) => (count === 0 ? 1 : count))
    }
    return () => window.removeEventListener('preloader:done', onPreloaderDone)
  }, [])

  useEffect(() => {
    if (entryCount === 0) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTypedDescription(HERO_DESCRIPTION)
      return
    }

    let roleTimer: ReturnType<typeof setTimeout> | undefined
    let roleFadeTimer: ReturnType<typeof setTimeout> | undefined
    let typingTimer: ReturnType<typeof setTimeout> | undefined
    let typedLength = 0

    const rotateRole = () => {
      setRoleFading(true)
      roleFadeTimer = setTimeout(() => {
        setRoleIndex((current) => (current + 1) % HERO_ROLES.length)
        setRoleFading(false)
        roleTimer = setTimeout(rotateRole, 2750)
      }, 250)
    }

    const eraseCharacter = () => {
      if (typedLength === 0) {
        setIsTyping(false)
        typingTimer = setTimeout(() => {
          setIsTyping(true)
          typeNextCharacter()
        }, 500)
        return
      }

      typedLength -= 1
      setTypedDescription(HERO_DESCRIPTION.slice(0, typedLength))
      typingTimer = setTimeout(eraseCharacter, 16)
    }

    const typeNextCharacter = () => {
      if (typedLength === HERO_DESCRIPTION.length) {
        setIsTyping(false)
        if (LOOP_HERO_DESCRIPTION) typingTimer = setTimeout(eraseCharacter, 1600)
        return
      }

      typedLength += 1
      setTypedDescription(HERO_DESCRIPTION.slice(0, typedLength))
      typingTimer = setTimeout(typeNextCharacter, 28)
    }

    setIsTyping(true)
    typingTimer = setTimeout(typeNextCharacter, 250)
    roleTimer = setTimeout(rotateRole, 3000)

    return () => {
      if (roleTimer !== undefined) clearTimeout(roleTimer)
      if (roleFadeTimer !== undefined) clearTimeout(roleFadeTimer)
      if (typingTimer !== undefined) clearTimeout(typingTimer)
    }
  }, [entryCount])

  const renderWords = (text: string) => text.split(/(\s+)/).map((part, index) => (
    /\s/.test(part)
      ? part
      : <span className="hero-word" key={`${entryCount}-${index}`}>{part}</span>
  ))

  return <>
    <p className="hero-roles hero-enter" aria-label={HERO_ROLES[roleIndex]}>
      <span className="hero-role-measure" aria-hidden="true">{HERO_ROLES[HERO_ROLES.length - 1]}</span>
      <span className={`hero-role-current${roleFading ? ' is-fading' : ''}`} aria-hidden="true">{renderWords(HERO_ROLES[roleIndex])}</span>
    </p>
    <p className="hero-description hero-enter" aria-label={HERO_DESCRIPTION} aria-live="off">
      <span className="hero-description-measure" aria-hidden="true">{HERO_DESCRIPTION}</span>
      <span className="hero-description-typed" aria-hidden="true">
        {renderWords(typedDescription)}
        {isTyping && <span className="hero-typing-cursor" />}
      </span>
    </p>
  </>
}

/* === INICIO DIAGNÓSTICO === */
function DebugOverlay() {
  const [enabled, setEnabled] = useState(false)
  const [info, setInfo] = useState({
    width: 0,
    reduced: false,
    hover: false,
    coarse: false,
    mobile: false,
    activo: 'no',
    lastEvent: '-',
    lastError: '-',
    videoPlay: '-',
    transform: '-',
  })

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    if (params.get('debug') !== '1') return
    setEnabled(true)

    const refresh = () => {
      const viewer = document.querySelector('.project-viewer.activo')
      const mockup = document.querySelector('.project-monitor')
      setInfo((prev) => ({
        ...prev,
        width: window.innerWidth,
        reduced: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
        hover: window.matchMedia('(hover: hover)').matches,
        coarse: window.matchMedia('(pointer: coarse)').matches,
        mobile: window.matchMedia('(max-width: 1023px)').matches,
        activo: viewer ? 'sí' : 'no',
        transform: mockup ? getComputedStyle(mockup).transform : '-',
      }))
    }

    const onEvent = (e: Event) => {
      const target = e.target as HTMLElement | null
      const desc = target ? `${target.tagName.toLowerCase()}${target.className ? '.' + String(target.className).split(' ')[0] : ''}` : '-'
      setInfo((prev) => ({ ...prev, lastEvent: `${e.type} -> ${desc}` }))
      setTimeout(refresh, 50)
    }
    const onError = (msg: string | Event) => {
      setInfo((prev) => ({ ...prev, lastError: String(msg) }))
    }
    const onRejection = (e: PromiseRejectionEvent) => {
      setInfo((prev) => ({ ...prev, lastError: String(e.reason) }))
    }
    const onVideoDebug = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail
      setInfo((prev) => ({ ...prev, videoPlay: detail || '-' }))
    }

    refresh()
    window.addEventListener('resize', refresh)
    document.addEventListener('click', onEvent, true)
    document.addEventListener('touchstart', onEvent, { passive: true, capture: true })
    window.addEventListener('error', onError)
    window.addEventListener('unhandledrejection', onRejection)
    window.addEventListener('portfolio-debug-video', onVideoDebug)

    return () => {
      window.removeEventListener('resize', refresh)
      document.removeEventListener('click', onEvent, true)
      document.removeEventListener('touchstart', onEvent, true)
      window.removeEventListener('error', onError)
      window.removeEventListener('unhandledrejection', onRejection)
      window.removeEventListener('portfolio-debug-video', onVideoDebug)
    }
  }, [])

  if (!enabled) return null

  return (
    <div style={{ position: 'fixed', top: 8, left: 8, right: 8, zIndex: 9999, pointerEvents: 'none', padding: '8px 10px', borderRadius: 8, background: 'rgba(0,0,0,.82)', color: '#fff', fontFamily: 'monospace', fontSize: 10, lineHeight: 1.45 }}>
      <div>w:{info.width} | reduced:{String(info.reduced)} | hover:{String(info.hover)} | coarse:{String(info.coarse)} | max1023:{String(info.mobile)}</div>
      <div>visor.activo: {info.activo} | video.play: {info.videoPlay}</div>
      <div>event: {info.lastEvent}</div>
      <div>error: {info.lastError}</div>
      <div>transform: {info.transform}</div>
    </div>
  )
}
/* === FIN DIAGNÓSTICO === */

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

  return <main className="hero-intro-ready">
    <DotMatrixPreloader />
    <DebugOverlay />
    <ThemeSwitcher />
    <PortfolioNavigation />
    {/* === INICIO AJUSTE HERO SIN UBICACIÓN === */}
    <section id="inicio" className="hero dark-section">
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-content">
        <span className="hero-greeting hero-enter">HOLA, SOY</span>
        <h1 className="hero-name" aria-label="Alex Ortiz">
          <span className="hero-name-line" aria-hidden="true">{Array.from('Alex', (letter, index) => <span className="hero-name-letter" key={`alex-${index}`}>{letter}</span>)}</span>
          <br />
          <span className="hero-name-line" aria-hidden="true">{Array.from('Ortiz', (letter, index) => <span className="hero-name-letter" key={`ortiz-${index}`}>{letter}</span>)}</span>
        </h1>
        <HeroCopy />
        <div className="hero-actions hero-enter"><a className="button button-primary" href="#contacto">Conectemos <ArrowUpRight size={17}/></a><a className="button button-outline" href="/CV__Alex_Ortiz_2026.pdf" download>Descargar CV <ArrowDown size={16}/></a></div>
      </div>
      <a className="scroll-hint" href="#sobre-mi" aria-label="Ir a la sección Sobre mí"><span>DESLIZÁ PARA DESCUBRIR</span><ArrowDown size={15}/></a>
    </section>
    {/* === FIN AJUSTE HERO SIN UBICACIÓN === */}

    <section id="sobre-mi" className="light-section section"><div className="container"><SectionHeading eyebrow="UN POCO SOBRE MÍ" title="Sobre mí" subtitle="La persona detrás de las ideas."/><div className="about-grid"><div className="about-copy reveal"><span className="small-label">HOLA, QUÉ BUENO TENERTE ACÁ</span><h3>Detrás de cada idea,<br/><em>hay una historia.</em></h3><p>Estudiante avanzado de Ingeniería en Informática (UNAJ), con formación en desarrollo Backend y experiencia en proyectos colaborativos con C#/.NET 8 y Python/Django. Conocimientos en diseño de APIs REST, bases de datos relacionales, arquitectura de software, testing y Docker.</p><p>Me caracterizo por mi capacidad de aprendizaje, resolución de problemas y trabajo en equipo. Busco sumarme a un equipo de IT donde aportar valor y seguir creciendo profesionalmente.</p><a className="inline-link" href="#contacto">Conoceme un poco más <ArrowUpRight size={16}/></a></div><div className="photo-frame reveal"><AsciiPhoto src="/foto CV.jpg" alt="Foto de Alex Ortiz" initials="AO" /><span className="photo-caption">UN GUSTO CONOCERTE</span></div></div></div><AboutGallery/></section>

    <section id="proyectos" className="dark-section section"><div className="container"><SectionHeading eyebrow="UNA SELECCIÓN DE MI TRABAJO" title="Proyectos" subtitle="Ideas que se convierten en experiencias."/><ProjectShowcase/><div className="section-more">{contactInfo.github ? <a className="button button-outline" href={contactInfo.github} target="_blank" rel="noreferrer">Ver más proyectos <ArrowUpRight size={16}/></a> : <span className="button button-outline" aria-disabled="true">Ver más proyectos <ArrowUpRight size={16}/></span>}</div></div></section>

    <section id="trayectoria" className="light-section section"><div className="container"><SectionHeading eyebrow="CADA PASO CUENTA" title="Trayectoria" subtitle="Mi recorrido y logros."/><Timeline/><div className="section-more">{contactInfo.linkedin ? <a className="button button-outline" href={contactInfo.linkedin} target="_blank" rel="noreferrer">Ver más trayectoria <ArrowUpRight size={16}/></a> : <span className="button button-outline" aria-disabled="true">Ver más trayectoria <ArrowUpRight size={16}/></span>}</div></div></section>

    <section id="contacto" className="contact dark-section section"><div className="container"><div className="section-heading contact-heading reveal"><h2>Hablemos, no seas tímido/a</h2><span className="heading-line" aria-hidden="true" /></div><div className="contact-layout"><ContactDetails/><ContactForm/></div></div></section>
    <footer className="footer dark-section">© 2026 Alex Matias Ortiz. Todos los derechos reservados.</footer>
  </main>
}
