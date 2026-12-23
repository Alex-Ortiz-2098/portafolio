'use client'

import { useEffect, useMemo, useState } from 'react'

export function ThemeSwitcher() {
  const [isDark, setIsDark] = useState(false)
  const [ida, setIda] = useState(false)
  const [inInicio, setInInicio] = useState(true)

  useEffect(() => {
    const root = document.documentElement
    if (isDark) root.dataset.tema = 'oscuro'
    else delete root.dataset.tema
  }, [isDark])

  useEffect(() => {
    return () => {
      delete document.documentElement.dataset.tema
    }
  }, [])

  useEffect(() => {
    const onSectionChange = (e: Event) => {
      const section = (e as CustomEvent<string>).detail
      setInInicio(section === 'inicio')
    }
    window.addEventListener('portfolio:section-change', onSectionChange)
    return () => window.removeEventListener('portfolio:section-change', onSectionChange)
  }, [])

  const moonPixels = useMemo(() => {
    const list: { x: number; y: number; color: string; star?: boolean; delay?: string }[] = []
    for (let y = 0; y < 16; y++) {
      for (let x = 0; x < 16; x++) {
        if (Math.hypot(x + 0.5 - 7, y + 0.5 - 9) > 7) continue
        if (Math.hypot(x + 0.5 - 11, y + 0.5 - 6.5) > 5) {
          list.push({ x, y, color: '#f1f1f4' })
        } else if ((x + y) % 2) {
          list.push({ x, y, color: '#ffffff45' })
        }
      }
    }
    ;[
      [13, 0], [13, 1], [13, 2], [12, 1], [14, 1], [10, 0], [14, 5],
    ].forEach(([x, y]) => {
      list.push({ x, y, color: '#e8eaff', star: true, delay: `${(x % 5) * 0.3}s` })
    })
    return list
  }, [])

  const sunPixels = useMemo(() => {
    const list: { x: number; y: number; color: string }[] = []
    for (let y = 5; y < 12; y++) {
      for (let x = 5; x < 12; x++) {
        if (Math.hypot(x - 8, y - 8) < 3.8) list.push({ x, y, color: '#16213f' })
      }
    }
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      for (const d of [6, 7, 8]) list.push({ x: 8 + dx * d, y: 8 + dy * d, color: '#3a4565' })
    }
    for (const dx of [1, -1]) {
      for (const dy of [1, -1]) {
        for (const d of [4, 5]) list.push({ x: 8 + dx * d, y: 8 + dy * d, color: '#3a4565' })
      }
    }
    return list
  }, [])

  function toggle() {
    setIsDark((prev) => !prev)
    setIda(false)
    requestAnimationFrame(() => setIda(true))
  }

  return (
    <div className={`day-night-wrap${!inInicio ? ' is-hidden' : ''}`} aria-hidden={!inInicio}>
      <button
        type="button"
        role="switch"
        tabIndex={inInicio ? 0 : -1}
        aria-checked={!isDark}
        aria-label={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
        className={`day-night-btn${!isDark ? ' light' : ''}`}
        onClick={toggle}
      >
        <span className="dn-halo dn-azul" aria-hidden="true" />
        <span className="dn-halo dn-ambar" aria-hidden="true" />
        <span className="dn-capa dn-noche" aria-hidden="true" />
        <span className="dn-capa dn-dia" aria-hidden="true" />
        <span className={`dn-perilla${ida ? ' ida' : ''}`} aria-hidden="true">
          <span className="dn-filo" />
          <span className="dn-cara dn-noche" />
          <span className="dn-cara dn-dia" />
          <svg className="dn-svg dn-luna" viewBox="0 0 16 16">
            {moonPixels.map((p, i) => (
              <rect
                key={i}
                x={p.x + 0.08}
                y={p.y + 0.08}
                width={0.84}
                height={0.84}
                fill={p.color}
                className={p.star ? 'dn-estrella' : undefined}
                style={p.delay ? { animationDelay: p.delay } : undefined}
              />
            ))}
          </svg>
          <svg className="dn-svg dn-sol" viewBox="0 0 17 17">
            {sunPixels.map((p, i) => (
              <rect key={i} x={p.x + 0.08} y={p.y + 0.08} width={0.84} height={0.84} fill={p.color} />
            ))}
          </svg>
        </span>
      </button>
    </div>
  )
}
