'use client'

/* === INICIO BOTÓN TEMAS === */
import { Check, Palette } from 'lucide-react'
import { useEffect, useRef, useState, type KeyboardEvent } from 'react'

type Tema = 'noche' | 'bosque' | 'violeta'

const TEMAS: { id: Tema; nombre: string }[] = [
  { id: 'violeta', nombre: 'Violeta' },
  { id: 'bosque', nombre: 'Bosque' },
  { id: 'noche', nombre: 'Noche' },
]

const ESCRITORIO = '(min-width: 1024px) and (hover: hover)'

export function ThemeSwitcher() {
  const [tema, setTema] = useState<Tema | null>(null)
  const [abierto, setAbierto] = useState(false)
  const cierre = useRef<ReturnType<typeof setTimeout> | null>(null)
  const botonRef = useRef<HTMLButtonElement>(null)
  const ignorarFoco = useRef(false)

  useEffect(() => {
    const root = document.documentElement
    if (tema) root.dataset.tema = tema
    else delete root.dataset.tema
  }, [tema])

  useEffect(() => {
    const media = window.matchMedia(ESCRITORIO)
    const alCambiar = () => { if (!media.matches) setTema(null) }
    media.addEventListener('change', alCambiar)
    return () => {
      media.removeEventListener('change', alCambiar)
      if (cierre.current) clearTimeout(cierre.current)
      delete document.documentElement.dataset.tema
    }
  }, [])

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

  return <div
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
}
/* === FIN BOTÓN TEMAS === */
