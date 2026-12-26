'use client'

import { ArrowUpRight, Code2, Eye, Layers2, LayoutTemplate, Pause, Play, Sparkles } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import type { LucideIcon } from 'lucide-react'

export type Project = {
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

export const projects: Project[] = [
  {
    titulo: 'Folium — API REST Biblioteca', subtitulo: 'Gestión de catálogo y reservas',
    descripcion: 'API colaborativa para gestionar el catálogo y las reservas de una biblioteca, con roles de usuario y control de stock.',
    puntos: [
      'Bloqueo pesimista y transacciones atómicas para evitar reservas duplicadas bajo concurrencia.',
      'Control de acceso por roles (bibliotecario, lector, público) con permisos personalizados en DRF.',
      'Paginación, filtros del lado del servidor, tests de integración y entorno con Docker.',
    ],
    tecnologias: [{ nombre: 'Python / Django', icono: Code2 }, { nombre: 'PostgreSQL', icono: Layers2 }, { nombre: 'Docker', icono: LayoutTemplate }],
    imagen: '/project-preview.png', video: '/project-preview-demo.mp4', degradado: 'coral',
  },
  {
    titulo: 'TenisAhora — Club de Tenis', subtitulo: 'Reservas sin superposición',
    descripcion: 'Plataforma colaborativa para gestionar usuarios y reservas de canchas, evitando superposición de turnos.',
    puntos: [
      'Modelo de datos y persistencia con Entity Framework Core (Fluent API y Code-First).',
      'Autenticación JWT, hashing con BCrypt y autorización por rol (Admin, Socio, Profesor).',
      'Módulos de Tipos de Cancha (CQRS + Repository) y Disponibilidad Horaria con Swagger.',
    ],
    tecnologias: [{ nombre: 'C# / .NET 8', icono: Code2 }, { nombre: 'EF Core', icono: Layers2 }, { nombre: 'SQL Server', icono: LayoutTemplate }],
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

function ProjectViewer({ project, isActive, onRegisterRef }: { project: Project; isActive: boolean; onRegisterRef: (el: HTMLDivElement | null) => void }) {
  const viewerRef = useRef<HTMLDivElement>(null)
  const monitorRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const cursorRef = useRef<HTMLDivElement>(null)
  const frameRef = useRef<number>(0)
  const pointerRef = useRef({ x: 0, y: 0, currentX: 0, currentY: 0 })
  const [playing, setPlaying] = useState(false)
  /* === INICIO PARCHE 3 === */
  const [videoVisible, setVideoVisible] = useState(false)
  const [exiting, setExiting] = useState(false)
  const manualPausedRef = useRef(false)
  const playDelayRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  /* === FIN PARCHE 3 === */
  const [preloadAuto, setPreloadAuto] = useState(false)
  const pathId = `cursor-path-${useId().replace(/:/g, '')}`

  useEffect(() => () => {
    cancelAnimationFrame(frameRef.current)
    if (playDelayRef.current) clearTimeout(playDelayRef.current)
    if (resetTimerRef.current) clearTimeout(resetTimerRef.current)
  }, [])

  /* === INICIO PARCHE 4 === */
  useEffect(() => {
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const video = videoRef.current
    const monitor = monitorRef.current
    if (playDelayRef.current) { clearTimeout(playDelayRef.current); playDelayRef.current = null }
    if (resetTimerRef.current) { clearTimeout(resetTimerRef.current); resetTimerRef.current = null }

    if (!isActive) {
      manualPausedRef.current = false
      if (video) {
        video.pause()
        setExiting(true)
        setVideoVisible(false)
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        resetTimerRef.current = setTimeout(() => {
          video.currentTime = 0
          setExiting(false)
        }, reduced ? 0 : 600)
      }
      return
    }

    setExiting(false)
    if (!video || !project.video || manualPausedRef.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    let triggered = false
    let fallbackTimer: ReturnType<typeof setTimeout> | null = null
    const schedulePlay = () => {
      if (triggered) return
      triggered = true
      if (fallbackTimer) { clearTimeout(fallbackTimer); fallbackTimer = null }
      if (monitor) monitor.removeEventListener('transitionend', onTransitionEnd)
      playDelayRef.current = setTimeout(() => {
        if (!manualPausedRef.current) video.play().catch(() => {})
      }, 250)
    }
    const onTransitionEnd = (e: TransitionEvent) => {
      if (e.propertyName === 'transform') schedulePlay()
    }
    if (monitor) monitor.addEventListener('transitionend', onTransitionEnd)
    fallbackTimer = setTimeout(schedulePlay, 1500)

    return () => {
      if (monitor) monitor.removeEventListener('transitionend', onTransitionEnd)
      if (fallbackTimer) clearTimeout(fallbackTimer)
      if (playDelayRef.current) { clearTimeout(playDelayRef.current); playDelayRef.current = null }
    }
  }, [isActive, project.video])
  /* === FIN PARCHE 4 === */

  useEffect(() => {
    const el = viewerRef.current
    if (!el || !project.video) return
    const preloadObs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setPreloadAuto(true)
          preloadObs.disconnect()
        }
      },
      { rootMargin: '100% 0px' }
    )
    preloadObs.observe(el)
    return () => preloadObs.disconnect()
  }, [project.video])

  useEffect(() => {
    const onVisibility = () => {
      const video = videoRef.current
      if (!video || !project.video) return
      if (document.hidden) {
        video.pause()
      } else if (isActive && !manualPausedRef.current && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        video.play().catch(() => {})
      }
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [isActive, project.video])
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
    if (resetTimerRef.current) { clearTimeout(resetTimerRef.current); resetTimerRef.current = null }
    setExiting(false)
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) videoRef.current?.play().catch(() => {})
  }

  function leaveViewer(event: React.PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'mouse' || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    cancelAnimationFrame(frameRef.current)
    const video = videoRef.current
    if (video) {
      video.pause()
      setExiting(true)
      setVideoVisible(false)
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (resetTimerRef.current) clearTimeout(resetTimerRef.current)
      resetTimerRef.current = setTimeout(() => {
        video.currentTime = 0
        setExiting(false)
      }, reduced ? 0 : 600)
    }
  }

  /* === INICIO PARCHE 3 === */
  function handlePlayPauseClick(event: React.MouseEvent<HTMLButtonElement>) {
    event.stopPropagation()
    const video = videoRef.current
    if (!video) return
    if (playDelayRef.current) { clearTimeout(playDelayRef.current); playDelayRef.current = null }
    if (!video.paused) {
      manualPausedRef.current = true
      video.pause()
      setExiting(false)
      setVideoVisible(false)
      return
    }
    manualPausedRef.current = false
    setExiting(false)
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
  /* === FIN PARCHE 3 === */

  return <div className={`project-viewer viewer-${project.degradado}${playing ? ' is-playing' : ''}${isActive ? ' activo' : ''}`} ref={(el) => { viewerRef.current = el; onRegisterRef(el) }} onPointerEnter={enterViewer} onPointerMove={moveCursor} onPointerLeave={leaveViewer}>
    <div className="viewer-panel">
      <div className="viewer-title"><span>PROYECTO SELECCIONADO</span><h3><em>{project.subtitulo}.</em></h3></div>
      <div className="monitor-wrap"><div ref={monitorRef} className="project-monitor"><div className="monitor-bar"><span/><span/><span/><i>Vista previa</i></div><div className="monitor-screen"><img src={project.imagen} alt={`Imagen de muestra para ${project.titulo}`} />{project.video && <video ref={videoRef} className={`${videoVisible ? 'video-visible' : ''}${exiting ? ' video-exiting' : ''}`} src={project.video} poster={project.imagen} muted loop playsInline preload={preloadAuto ? 'auto' : 'metadata'} aria-hidden="true" onPlaying={() => { setPlaying(true); setVideoVisible(true) }} onPause={() => setPlaying(false)} />}</div></div></div>
      {project.video && <button type="button" className="viewer-play-toggle" onClick={handlePlayPauseClick} aria-label={playing ? `Pausar video de ${project.titulo}` : `Reproducir video de ${project.titulo}`} aria-pressed={playing}>{playing ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}</button>}
    </div>
    <div ref={cursorRef} className="viewer-cursor" aria-hidden="true"><div className="cursor-disc"><Eye size={21}/><svg className="cursor-text" viewBox="0 0 100 100"><defs><path id={pathId} d="M 50, 50 m -34, 0 a 34,34 0 1,1 68,0 a 34,34 0 1,1 -68,0" /></defs><text><textPath href={`#${pathId}`}>VER DETALLES · VER DETALLES · </textPath></text></svg></div></div>
  </div>
}

function ProjectActions({ project }: { project: Project }) {
  return <div className="showcase-actions">{project.enlaceDemo ? <a className="showcase-action" href={project.enlaceDemo} target="_blank" rel="noreferrer">Ver proyecto <ArrowUpRight size={15}/></a> : <span className="showcase-action is-disabled" aria-disabled="true">Ver proyecto <ArrowUpRight size={15}/></span>}{project.enlaceCodigo ? <a className="showcase-action code-action" href={project.enlaceCodigo} target="_blank" rel="noreferrer">Código <Code2 size={15}/></a> : <span className="showcase-action code-action is-disabled" aria-disabled="true">Código <Code2 size={15}/></span>}</div>
}

export function ProjectShowcase() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const viewerElsRef = useRef<(HTMLDivElement | null)[]>([])
  const ratiosRef = useRef<number[]>([])

  useEffect(() => {
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const els = viewerElsRef.current.filter(Boolean) as HTMLDivElement[]
    if (els.length === 0) return
    let activateTimer: ReturnType<typeof setTimeout> | null = null
    let deactivateTimer: ReturnType<typeof setTimeout> | null = null

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const idx = viewerElsRef.current.indexOf(entry.target as HTMLDivElement)
          if (idx !== -1) ratiosRef.current[idx] = entry.intersectionRatio
        })
        let bestIdx = -1
        let bestRatio = 0.6
        ratiosRef.current.forEach((r, idx) => {
          if (r >= bestRatio) { bestRatio = r; bestIdx = idx }
        })
        if (bestIdx !== -1) {
          if (deactivateTimer) { clearTimeout(deactivateTimer); deactivateTimer = null }
          if (!activateTimer) {
            activateTimer = setTimeout(() => {
              activateTimer = null
              let currentBest = -1
              let currentBestRatio = 0.6
              ratiosRef.current.forEach((r, idx) => {
                if (r >= currentBestRatio) { currentBestRatio = r; currentBest = idx }
              })
              if (currentBest !== -1) setActiveIndex(currentBest)
            }, 350)
          }
        } else {
          if (activateTimer) { clearTimeout(activateTimer); activateTimer = null }
          if (!deactivateTimer) {
            deactivateTimer = setTimeout(() => {
              deactivateTimer = null
              setActiveIndex((prev) => (prev !== null && (ratiosRef.current[prev] ?? 0) < 0.4 ? null : prev))
            }, 150)
          }
        }
      },
      { threshold: [0, 0.4, 0.6, 1] }
    )
    els.forEach((el) => observer.observe(el))
    return () => {
      observer.disconnect()
      if (activateTimer) clearTimeout(activateTimer)
      if (deactivateTimer) clearTimeout(deactivateTimer)
    }
  }, [])

  return <div className="project-showcase">{projects.slice(0, 2).map((project, index) => <article className="showcase-row reveal" key={project.titulo}>
    <ProjectViewer
      project={project}
      isActive={activeIndex === index}
      onRegisterRef={(el) => { viewerElsRef.current[index] = el }}
    />
    <div className="showcase-info"><span className="showcase-number">PROYECTO DESTACADO <span> / 0{index + 1}</span></span><h3>{project.titulo}</h3><ProjectActions project={project}/><p className="showcase-description">{project.descripcion}</p><ul className="showcase-points">{project.puntos.map((punto) => <li key={punto}><Sparkles size={15} aria-hidden="true"/><span>{punto}</span></li>)}</ul><div className="showcase-technologies">{project.tecnologias.map(({ nombre, icono: Icon }) => <span key={nombre}><Icon size={14} aria-hidden="true"/>{nombre}</span>)}</div></div>
  </article>)}</div>
}
