'use client'

/* === INICIO BOTÓN TEMAS === */
import { Check, Palette } from 'lucide-react'
import { useEffect, useRef, useState, type KeyboardEvent } from 'react'

type Tema = 'noche' | 'bosque' | 'bosque-noche'

const TEMAS: { id: Tema; nombre: string }[] = [
  { id: 'noche', nombre: 'Noche' },
  { id: 'bosque', nombre: 'Bosque' },
  /* === INICIO TEMA BOSQUE NOCTURNO === */
  { id: 'bosque-noche', nombre: 'Bosque nocturno' },
  /* === FIN TEMA BOSQUE NOCTURNO === */
]

const ESCRITORIO = '(min-width: 1024px) and (hover: hover)'

export function ThemeSwitcher() {
  const [tema, setTema] = useState<Tema | null>(null)
  const [abierto, setAbierto] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrollHidden, setScrollHidden] = useState(false)
  const cierre = useRef<ReturnType<typeof setTimeout> | null>(null)
  const botonRef = useRef<HTMLButtonElement>(null)
  const mobileRef = useRef<HTMLDivElement>(null)
  const ignorarFoco = useRef(false)

  useEffect(() => {
    const root = document.documentElement
    if (tema) root.dataset.tema = tema
    else delete root.dataset.tema
  }, [tema])

  useEffect(() => {
    return () => {
      if (cierre.current) clearTimeout(cierre.current)
      delete document.documentElement.dataset.tema
    }
  }, [])

  useEffect(() => {
    let lastY = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setScrollHidden(y > lastY && y > 60)
      lastY = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    const onPointerDown = (e: PointerEvent) => {
      if (!mobileRef.current?.contains(e.target as Node)) setMobileOpen(false)
    }
    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [mobileOpen])

  function abrir() {
    if (cierre.current) clearTimeout(cierre.current)
    setAbierto(true)
  }

  function cerrarConRetraso() {
    if (cierre.current) clearTimeout(cierre.current)
    cierre.current = setTimeout(() => setAbierto(false), 200)
  }

  function alPresionarTecla(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== 'Escape' || !abierto) return
    if (cierre.current) clearTimeout(cierre.current)
    setAbierto(false)
    ignorarFoco.current = true
    botonRef.current?.focus()
  }

  return <>
    <div
      className="tema-switcher"
      data-abierto={abierto}
      onPointerEnter={abrir}
      onPointerLeave={cerrarConRetraso}
      onFocus={() => { if (ignorarFoco.current) { ignorarFoco.current = false; return } abrir() }}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) cerrarConRetraso() }}
      onKeyDown={alPresionarTecla}
    >
      <button
        ref={botonRef}
        type="button"
        className="tema-boton"
        aria-label="Cambiar tema"
        aria-expanded={abierto}
        aria-controls="tema-opciones"
        data-activo={tema !== null}
        onClick={() => setTema(null)}
      ><Palette size={21} aria-hidden="true" /></button>
      <div id="tema-opciones" className="contents" role="group" aria-label="Temas">
        {TEMAS.map(({ id, nombre }) => <button
          key={id}
          type="button"
          className="tema-opcion"
          data-tema-opcion={id}
          data-nombre={nombre}
          aria-label={`Tema ${nombre}`}
          aria-pressed={tema === id}
          onClick={() => setTema((actual) => (actual === id ? null : id))}
        ><Check size={16} strokeWidth={3} aria-hidden="true" /></button>)}
      </div>
    </div>

    <div ref={mobileRef} className={`tema-mobile-switcher${scrollHidden ? ' is-hidden' : ''}`}>
      <button
        type="button"
        className="tema-mobile-boton"
        aria-label="Cambiar tema"
        aria-expanded={mobileOpen}
        onClick={() => setMobileOpen((prev) => !prev)}
      ><Palette size={18} aria-hidden="true" /></button>
      {mobileOpen && (
        <div className="tema-mobile-capsula" role="group" aria-label="Temas disponibles">
          <button
            type="button"
            className="tema-mobile-punto"
            data-tema-punto="marea"
            aria-label="Tema Marea"
            aria-pressed={tema === null}
            onClick={() => { setTema(null); setMobileOpen(false) }}
          />
          {TEMAS.map(({ id, nombre }) => (
            <button
              key={id}
              type="button"
              className="tema-mobile-punto"
              data-tema-punto={id}
              aria-label={`Tema ${nombre}`}
              aria-pressed={tema === id}
              onClick={() => { setTema(id); setMobileOpen(false) }}
            />
          ))}
        </div>
      )}
    </div>
  </>
}
/* === FIN BOTÓN TEMAS === */
