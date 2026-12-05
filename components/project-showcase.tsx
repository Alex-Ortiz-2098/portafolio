'use client'

import { ArrowUpRight, Code2, Eye, Layers2, LayoutTemplate, Pause, Play, Sparkles } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import type { LucideIcon } from 'lucide-react'

type Project = {
  titulo: string
  subtitulo: string
  descripcion: string
  puntos: string[]
  tecnologias: { nombre: string; icono: LucideIcon }[]
  imagen: string
  video?: string
  degradado: 'coral' | 'cream' | 'navy'
  enlaceDemo?: string
  enlaceCodigo?: string
}

const projects: Project[] = [
  {
    titulo: '[Proyecto 1]', subtitulo: 'Una idea que toma forma',
    descripcion: '[Una breve descripción del proyecto y el problema que ayuda a resolver.]',
    puntos: ['[Una característica destacada del proyecto]', '[El desafío o problema que resolviste]', '[Un detalle de la experiencia creada]'],
    tecnologias: [{ nombre: 'Tecnología', icono: Code2 }, { nombre: 'Diseño', icono: LayoutTemplate }, { nombre: 'Herramienta', icono: Layers2 }],
    imagen: '/project-preview.png', video: '/project-preview-demo.mp4', degradado: 'coral',
  },
  {
    titulo: '[Proyecto 2]', subtitulo: 'Una nueva manera de conectar',
    descripcion: '[Una breve descripción del proyecto y el problema que ayuda a resolver.]',
    puntos: ['[Una característica destacada del proyecto]', '[El desafío o problema que resolviste]', '[Un detalle de la experiencia creada]'],
    tecnologias: [{ nombre: 'Tecnología', icono: Code2 }, { nombre: 'Interfaz', icono: LayoutTemplate }, { nombre: 'Herramienta', icono: Layers2 }],
    imagen: '/project-preview.png', degradado: 'cream',
  },
  {
    titulo: '[Proyecto 3]', subtitulo: 'Diseñado para ir más allá',
    descripcion: '[Una breve descripción del proyecto y el problema que ayuda a resolver.]',
    puntos: ['[Una característica destacada del proyecto]', '[El desafío o problema que resolviste]', '[Un detalle de la experiencia creada]'],
    tecnologias: [{ nombre: 'Tecnología', icono: Code2 }, { nombre: 'Diseño', icono: LayoutTemplate }, { nombre: 'Herramienta', icono: Layers2 }],
    imagen: '/project-preview.png', degradado: 'navy',
  },
]

function ProjectViewer({ project, isActive, onToggle, onLeaveViewport }: { project: Project; isActive: boolean; onToggle: () => void; onLeaveViewport: () => void }) {
  const viewerRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const cursorRef = useRef<HTMLDivElement>(null)
  const frameRef = useRef<number>(0)
  const pointerRef = useRef({ x: 0, y: 0, currentX: 0, currentY: 0 })
  const [playing, setPlaying] = useState(false)
  const pathId = `cursor-path-${useId().replace(/:/g, '')}`

  useEffect(() => () => cancelAnimationFrame(frameRef.current), [])

  /* === INICIO VISOR MÓVIL === */
  useEffect(() => {
    if (!isActive && videoRef.current) {
      videoRef.current.pause()
      videoRef.current.currentTime = 0
    }
  }, [isActive])

  useEffect(() => {
    const el = viewerRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) onLeaveViewport()
        })
      },
      { threshold: 0.25 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [onLeaveViewport])
  /* === FIN VISOR MÓVIL === */

  function moveCursor(event: React.PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'mouse' || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const bounds = event.currentTarget.getBoundingClientRect()
    pointerRef.current.x = event.clientX - bounds.left
    pointerRef.current.y = event.clientY - bounds.top
  }

  function enterViewer(event: React.PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'mouse' || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    moveCursor(event)
    const pointer = pointerRef.current
    pointer.currentX = pointer.x
    pointer.currentY = pointer.y
    const animate = () => {
      pointer.currentX += (pointer.x - pointer.currentX) * .16
      pointer.currentY += (pointer.y - pointer.currentY) * .16
      if (cursorRef.current) cursorRef.current.style.transform = `translate3d(${pointer.currentX}px, ${pointer.currentY}px, 0)`
      frameRef.current = requestAnimationFrame(animate)
    }
    cancelAnimationFrame(frameRef.current)
    animate()
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) videoRef.current?.play().catch(() => {})
  }

  function leaveViewer(event: React.PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'mouse' || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    cancelAnimationFrame(frameRef.current)
    const video = videoRef.current
    if (video) { video.pause(); video.currentTime = 0 }
  }

  /* === INICIO VISOR MÓVIL === */
  function handleActivateClick(event: React.MouseEvent<HTMLElement>) {
    event.stopPropagation()
    const video = videoRef.current
    if (isActive) {
      if (video) { video.pause(); video.currentTime = 0 }
      onToggle()
      return
    }
    onToggle()
    if (video && project.video) {
      const p = video.play()
      if (p && typeof p.then === 'function') {
        p.then(() => {
          window.dispatchEvent(new CustomEvent('portfolio-debug-video', { detail: 'ok' }))
        }).catch((err: unknown) => {
          const msg = err instanceof Error ? err.message : String(err)
          window.dispatchEvent(new CustomEvent('portfolio-debug-video', { detail: msg }))
        })
      }
    }
  }
  /* === FIN VISOR MÓVIL === */

  return <div className={`project-viewer viewer-${project.degradado}${playing ? ' is-playing' : ''}${isActive ? ' activo' : ''}`} ref={viewerRef} onPointerEnter={enterViewer} onPointerMove={moveCursor} onPointerLeave={leaveViewer} onClick={handleActivateClick}>
    <div className="viewer-panel">
      <div className="viewer-title"><span>PROYECTO SELECCIONADO</span><h3><em>{project.subtitulo}.</em></h3></div>
      <div className="monitor-wrap"><div className="project-monitor"><div className="monitor-bar"><span/><span/><span/><i>Vista previa</i></div><div className="monitor-screen"><img src={project.imagen} alt={`Imagen de muestra para ${project.titulo}`} />{project.video && <video ref={videoRef} className={playing ? 'is-playing' : ''} src={project.video} poster={project.imagen} muted loop playsInline preload="metadata" aria-hidden="true" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />}</div></div></div>
      {project.video && <button type="button" className="viewer-play-toggle" onClick={handleActivateClick} aria-label={isActive ? `Pausar video de ${project.titulo}` : `Reproducir video de ${project.titulo}`} aria-pressed={isActive}>{isActive ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}</button>}
    </div>
    <div ref={cursorRef} className="viewer-cursor" aria-hidden="true"><div className="cursor-disc"><Eye size={21}/><svg className="cursor-text" viewBox="0 0 100 100"><defs><path id={pathId} d="M 50, 50 m -34, 0 a 34,34 0 1,1 68,0 a 34,34 0 1,1 -68,0" /></defs><text><textPath href={`#${pathId}`}>VER DETALLES · VER DETALLES · </textPath></text></svg></div></div>
  </div>
}

function ProjectActions({ project }: { project: Project }) {
  return <div className="showcase-actions">{project.enlaceDemo ? <a className="showcase-action" href={project.enlaceDemo} target="_blank" rel="noreferrer">Ver proyecto <ArrowUpRight size={15}/></a> : <span className="showcase-action is-disabled" aria-disabled="true">Ver proyecto <ArrowUpRight size={15}/></span>}{project.enlaceCodigo ? <a className="showcase-action code-action" href={project.enlaceCodigo} target="_blank" rel="noreferrer">Código <Code2 size={15}/></a> : <span className="showcase-action code-action is-disabled" aria-disabled="true">Código <Code2 size={15}/></span>}</div>
}

export function ProjectShowcase() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  return <div className="project-showcase">{projects.slice(0, 2).map((project, index) => <article className="showcase-row reveal" key={project.titulo}>
    <ProjectViewer
      project={project}
      isActive={activeIndex === index}
      onToggle={() => setActiveIndex((prev) => (prev === index ? null : index))}
      onLeaveViewport={() => setActiveIndex((prev) => (prev === index ? null : prev))}
    />
    <div className="showcase-info"><span className="showcase-number">PROYECTO DESTACADO <span> / 0{index + 1}</span></span><h3>{project.titulo}</h3><ProjectActions project={project}/><p className="showcase-description">{project.descripcion}</p><ul className="showcase-points">{project.puntos.map((punto) => <li key={punto}><Sparkles size={15} aria-hidden="true"/><span>{punto}</span></li>)}</ul><div className="showcase-technologies">{project.tecnologias.map(({ nombre, icono: Icon }) => <span key={nombre}><Icon size={14} aria-hidden="true"/>{nombre}</span>)}</div></div>
  </article>)}</div>
}
