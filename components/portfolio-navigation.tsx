'use client'

import { useEffect, useState } from 'react'

/* === INICIO NAV MÓVIL === */
const OCULTAR_AL_SCROLLEAR = false
/* === FIN NAV MÓVIL === */

/* === INICIO NAV V1 === */
function NavIcon({ id, size = 18, className = 'nav-icon' }: { id: string; size?: number; className?: string }) {
  const props = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.75, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, className, 'aria-hidden': true as const }
  if (id === 'inicio') return <svg {...props}><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5"/></svg>
  if (id === 'sobre-mi') return <svg {...props}><circle cx="12" cy="8" r="4"/><path d="M4 20a8 8 0 0 1 16 0"/></svg>
  if (id === 'proyectos') return <svg {...props}><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M3 13h18"/></svg>
  if (id === 'trayectoria') return <svg {...props}><circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8.5 18H13a3 3 0 0 0 3-3V8.5"/></svg>
  return <svg {...props}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>
}
/* === FIN NAV V1 === */

const links = [
  ['inicio', 'Inicio'],
  ['sobre-mi', 'Sobre mí'],
  ['proyectos', 'Proyectos'],
  ['trayectoria', 'Trayectoria'],
  ['contacto', 'Contacto'],
] as const

export function PortfolioNavigation() {
  const [active, setActive] = useState('inicio')
  /* === INICIO NAV MÓVIL === */
  const [keyboardOpen, setKeyboardOpen] = useState(false)
  const [scrollHidden, setScrollHidden] = useState(false)

  useEffect(() => {
    const isField = (target: EventTarget | null) =>
      target instanceof HTMLElement && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT')
    const onFocusIn = (e: FocusEvent) => { if (isField(e.target)) setKeyboardOpen(true) }
    const onFocusOut = (e: FocusEvent) => {
      if (!isField(e.target)) return
      setTimeout(() => { if (!isField(document.activeElement)) setKeyboardOpen(false) }, 50)
    }
    document.addEventListener('focusin', onFocusIn)
    document.addEventListener('focusout', onFocusOut)
    return () => {
      document.removeEventListener('focusin', onFocusIn)
      document.removeEventListener('focusout', onFocusOut)
    }
  }, [])

  useEffect(() => {
    if (!OCULTAR_AL_SCROLLEAR) return
    let lastY = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setScrollHidden(y > lastY && y > 80)
      lastY = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  /* === FIN NAV MÓVIL === */

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id)
      })
    }, { rootMargin: '-35% 0px -55% 0px' })
    links.forEach(([id]) => {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    })
    return () => observer.disconnect()
  }, [])

  return <>
    <nav className="desktop-nav" aria-label="Principal">
      {/* === INICIO NAV V1 === */}
      {links.map(([id, label]) => <a
        key={id}
        href={`#${id}`}
        className={active === id ? 'active' : ''}
        aria-current={active === id ? 'page' : undefined}
        onClick={() => setActive(id)}
      >
        <span className="nav-icon-wrap" aria-hidden="true"><NavIcon id={id} /></span>
        {label}
      </a>)}
      {/* === FIN NAV V1 === */}
    </nav>
    {/* === INICIO NAV MÓVIL === */}
    <nav className={`mobile-bottom-nav${keyboardOpen || scrollHidden ? ' is-hidden' : ''}`} aria-label="Principal">
      {links.map(([id, label]) => <a
        key={id}
        href={`#${id}`}
        className={`mobile-bottom-item${active === id ? ' active' : ''}`}
        aria-current={active === id ? 'page' : undefined}
        onClick={() => setActive(id)}
      >
        <span className="mobile-bottom-icon-wrap" aria-hidden="true"><NavIcon id={id} size={22} className="mobile-bottom-icon" /></span>
        <span className="mobile-bottom-label">{label}</span>
      </a>)}
    </nav>
    {/* === FIN NAV MÓVIL === */}
  </>
}
