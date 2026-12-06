'use client'

import { useEffect, useRef, useState } from 'react'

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
  /* === INICIO NAV PROXIMIDAD === */
  const desktopNavRef = useRef<HTMLElement>(null)
  const [expanded, setExpanded] = useState(false)
  const collapseTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const normalRectRef = useRef<{ left: number; top: number; right: number; bottom: number } | null>(null)

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px) and (hover: hover)')
    if (!mq.matches) return

    const measure = () => {
      const el = desktopNavRef.current
      if (!el) return
      const w = el.offsetWidth
      const h = el.offsetHeight
      const top = el.offsetTop
      const left = (window.innerWidth - w) / 2
      normalRectRef.current = { left, top, right: left + w, bottom: top + h }
    }
    measure()
    window.addEventListener('resize', measure)

    const onPointerMove = (e: PointerEvent) => {
      const rect = normalRectRef.current
      if (!rect) return
      const dx = Math.max(rect.left - e.clientX, 0, e.clientX - rect.right)
      const dy = Math.max(rect.top - e.clientY, 0, e.clientY - rect.bottom)
      const dist = Math.hypot(dx, dy)
      if (dist < 90) {
        if (collapseTimer.current) { clearTimeout(collapseTimer.current); collapseTimer.current = null }
        setExpanded(true)
      } else if (!collapseTimer.current) {
        collapseTimer.current = setTimeout(() => { setExpanded(false); collapseTimer.current = null }, 400)
      }
    }
    const onPointerLeave = () => {
      if (collapseTimer.current) clearTimeout(collapseTimer.current)
      collapseTimer.current = setTimeout(() => { setExpanded(false); collapseTimer.current = null }, 400)
    }

    document.addEventListener('pointermove', onPointerMove, { passive: true })
    document.addEventListener('pointerleave', onPointerLeave)
    return () => {
      window.removeEventListener('resize', measure)
      document.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('pointerleave', onPointerLeave)
      if (collapseTimer.current) clearTimeout(collapseTimer.current)
    }
  }, [])
  /* === FIN NAV PROXIMIDAD === */

  /* === INICIO NAV MÓVIL === */
  const [keyboardOpen, setKeyboardOpen] = useState(false)
  const [scrollHidden, setScrollHidden] = useState(false)
  const autoScrollingRef = useRef(false)
  const scrollRafRef = useRef(0)
  const unlockTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const unlockListenerRef = useRef<(() => void) | null>(null)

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

  /* === INICIO PARCHE 3 === */
  useEffect(() => {
    const detectActive = () => {
      if (autoScrollingRef.current) return
      if (window.scrollY < 120) {
        setActive('inicio')
        return
      }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) {
        setActive('contacto')
        return
      }
      const center = window.innerHeight * 0.4
      for (const [id] of links) {
        const el = document.getElementById(id)
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (rect.top <= center && rect.bottom >= center) {
          setActive(id)
          return
        }
      }
    }

    const observer = new IntersectionObserver((entries) => {
      if (autoScrollingRef.current) return
      if (window.scrollY < 120) { setActive('inicio'); return }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) { setActive('contacto'); return }
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id)
      })
    }, { rootMargin: '-35% 0px -55% 0px' })
    links.forEach(([id]) => {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    })

    detectActive()
    window.addEventListener('load', detectActive)
    window.addEventListener('scroll', detectActive, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('load', detectActive)
      window.removeEventListener('scroll', detectActive)
    }
  }, [])
  /* === FIN PARCHE 3 === */

  /* === INICIO NAV MÓVIL SCROLL === */
  function handleMobileClick(e: React.MouseEvent<HTMLAnchorElement>, id: string) {
    e.preventDefault()
    setActive(id)
    const target = document.getElementById(id)
    if (!target) return
    if (scrollRafRef.current) cancelAnimationFrame(scrollRafRef.current)
    if (unlockTimerRef.current) { clearTimeout(unlockTimerRef.current); unlockTimerRef.current = null }
    if (unlockListenerRef.current) { window.removeEventListener('scrollend', unlockListenerRef.current); unlockListenerRef.current = null }
    autoScrollingRef.current = true

    const startY = window.scrollY
    const targetY = Math.max(0, target.getBoundingClientRect().top + startY - 8)
    const distance = Math.abs(targetY - startY)
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const duration = reduced ? 250 : Math.min(1100, Math.max(500, distance * 0.45))
    const startTime = performance.now()
    const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

    const cancelScroll = () => {
      if (scrollRafRef.current) cancelAnimationFrame(scrollRafRef.current)
      scrollRafRef.current = 0
      autoScrollingRef.current = false
      window.removeEventListener('touchstart', cancelScroll)
      window.removeEventListener('wheel', cancelScroll)
    }
    window.addEventListener('touchstart', cancelScroll, { passive: true, once: true })
    window.addEventListener('wheel', cancelScroll, { passive: true, once: true })

    const step = (now: number) => {
      const elapsed = now - startTime
      const progress = Math.min(1, elapsed / duration)
      window.scrollTo({ top: startY + (targetY - startY) * easeInOutCubic(progress), behavior: 'instant' })
      if (progress < 1) {
        scrollRafRef.current = requestAnimationFrame(step)
      } else {
        scrollRafRef.current = 0
        window.removeEventListener('touchstart', cancelScroll)
        window.removeEventListener('wheel', cancelScroll)
        history.replaceState(null, '', `#${id}`)
        let unlocked = false
        const unlock = () => {
          if (unlocked) return
          unlocked = true
          autoScrollingRef.current = false
          if (unlockTimerRef.current) { clearTimeout(unlockTimerRef.current); unlockTimerRef.current = null }
          if (unlockListenerRef.current) { window.removeEventListener('scrollend', unlockListenerRef.current); unlockListenerRef.current = null }
        }
        unlockListenerRef.current = unlock
        window.addEventListener('scrollend', unlock, { once: true })
        unlockTimerRef.current = setTimeout(unlock, 800)
      }
    }
    scrollRafRef.current = requestAnimationFrame(step)
  }
  /* === FIN NAV MÓVIL SCROLL === */

  return <>
    <nav ref={desktopNavRef} className={`desktop-nav${expanded ? ' is-expanded' : ''}`} aria-label="Principal">
      {/* === INICIO NAV V1 === */}
      {links.map(([id, label]) => <a
        key={id}
        href={`#${id}`}
        className={active === id ? 'active' : ''}
        aria-current={active === id ? 'page' : undefined}
        onClick={(e) => handleMobileClick(e, id)}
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
        data-nav-id={id}
        className={`mobile-bottom-item${active === id ? ' active' : ''}`}
        aria-current={active === id ? 'page' : undefined}
        onClick={(e) => handleMobileClick(e, id)}
      >
        <span className="mobile-bottom-icon-wrap" aria-hidden="true"><NavIcon id={id} size={22} className="mobile-bottom-icon" /></span>
        <span className="mobile-bottom-label">{label}</span>
      </a>)}
    </nav>
    {/* === FIN NAV MÓVIL === */}
  </>
}
