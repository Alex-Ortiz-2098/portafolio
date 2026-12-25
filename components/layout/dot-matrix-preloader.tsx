'use client'

import { useEffect, useRef } from 'react'

const VELOCIDAD = 1.5
const PRELOADER_ONCE = false
const FONDO = '#ece3d6'
const PUNTOS = '#15213f'

const F: Record<string, number[]> = {
  0: [14, 17, 19, 21, 25, 17, 14],
  1: [4, 12, 4, 4, 4, 4, 14],
  2: [14, 17, 1, 2, 4, 8, 31],
  3: [30, 1, 1, 14, 1, 1, 30],
  4: [2, 6, 10, 18, 31, 2, 2],
  5: [31, 16, 30, 1, 1, 17, 14],
  6: [6, 8, 16, 30, 17, 17, 14],
  7: [31, 1, 2, 4, 8, 8, 8],
  8: [14, 17, 17, 14, 17, 17, 14],
  9: [14, 17, 17, 15, 1, 2, 12],
  '%': [24, 25, 2, 4, 8, 19, 3],
  '>': [4, 2, 1, 31, 1, 2, 4],
  B: [30, 17, 17, 30, 17, 17, 30],
  I: [14, 4, 4, 4, 4, 4, 14],
  E: [31, 16, 16, 30, 16, 16, 31],
  N: [17, 25, 21, 19, 17, 17, 17],
  V: [17, 17, 17, 17, 17, 10, 4],
  D: [30, 17, 17, 17, 17, 17, 30],
  O: [14, 17, 17, 17, 17, 17, 14],
}

export function DotMatrixPreloader() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const forcePreloader = new URLSearchParams(window.location.search).get('preloader') === '1'
    if (!forcePreloader && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      canvasRef.current?.remove()
      window.dispatchEvent(new CustomEvent('preloader:done'))
      return
    }
    try {
      if (!forcePreloader && PRELOADER_ONCE && window.sessionStorage.getItem('preloader')) {
        canvasRef.current?.remove()
        window.dispatchEvent(new CustomEvent('preloader:done'))
        return
      }
      if (PRELOADER_ONCE) window.sessionStorage.setItem('preloader', '1')
    } catch {
      // ignore storage errors
    }

    const cv = canvasRef.current
    if (!cv) return
    const g = cv.getContext('2d')
    if (!g) return

    let W = 0
    let H = 0
    let inicio: number | undefined
    let raf = 0

    const limitar = (x: number) => Math.max(0, Math.min(1, x))
    const tramo = (t: number, a: number, b: number) => limitar((t - a) / (b - a))
    const suave = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2)
    const azar = (n: number) => {
      const v = Math.sin(n * 127.1) * 43758.5453
      return v - Math.floor(v)
    }

    function puntos(texto: string, x: number, y: number, ancho: number) {
      const u = ancho / (texto.length * 6 - 1)
      const lista: { x: number; y: number; r: number; id: number }[] = []
      ;[...texto].forEach((c, n) => {
        const glyph = F[c]
        if (!glyph) return
        glyph.forEach((fila, j) => {
          for (let i = 0; i < 5; i++) {
            if ((fila >> (4 - i)) & 1) {
              lista.push({
                x: x - ancho / 2 + (n * 6 + i + 0.5) * u,
                y: y + (j - 3) * u,
                r: u * 0.42,
                id: n * 35 + j * 5 + i + 1,
              })
            }
          }
        })
      })
      return lista
    }

    function punto(x: number, y: number, r: number, alfa = 1) {
      if (!g || r <= 0 || alfa <= 0) return
      g.globalAlpha = alfa
      g.beginPath()
      g.arc(x, y, r, 0, Math.PI * 2)
      g.fill()
      g.globalAlpha = 1
    }

    function fondo(alfa: number) {
      if (!g) return
      g.globalAlpha = alfa
      g.fillStyle = FONDO
      g.fillRect(0, 0, W, H)
      g.globalAlpha = 1
      g.fillStyle = PUNTOS
    }

    const dibujar = (lista: { x: number; y: number; r: number }[]) => lista.forEach((d) => punto(d.x, d.y, d.r))

    function cuadro(ahora: number) {
      if (!cv || !g) return
      inicio ??= ahora
      const t = ((ahora - inicio) / 1000) * VELOCIDAD
      if (t >= 5.8) {
        cv.remove()
        window.dispatchEvent(new CustomEvent('preloader:done'))
        return
      }

      if (t >= 4.2 && cv.style.backgroundColor !== 'transparent') {
        cv.style.backgroundColor = 'transparent'
      }

      const s = window.devicePixelRatio || 1
      W = window.innerWidth
      H = window.innerHeight
      if (cv.width !== Math.round(W * s) || cv.height !== Math.round(H * s)) {
        cv.width = Math.round(W * s)
        cv.height = Math.round(H * s)
      }
      g.setTransform(s, 0, 0, s, 0, 0)
      g.clearRect(0, 0, W, H)

      if (t < 2.6) {
        fondo(1)
        const p = Math.round(suave(tramo(t, 0.2, 2.4)) * 100)
        dibujar(puntos(`${String(p).padStart(3, '0')}%`, W * 0.66, H * 0.4, W * 0.5))
        dibujar(puntos('>', W * 0.09, H * 0.68, W * 0.07))
      } else if (t < 4.2) {
        fondo(1)
        const k = tramo(t, 2.6, 3.6) * 10
        const abc = 'BIENVDO0123456789'
        const texto = [...'BIENVENIDO']
          .map((c, i) => (i < k ? c : abc[(azar(i + Math.floor(t * 20)) * abc.length) | 0]))
          .join('')
        dibujar(puntos(texto, W / 2, H / 2, W * 0.86))
      } else {
        const q = tramo(t, 4.2, 5.8)
        const e = suave(q)
        fondo(1 - suave(tramo(q, 0.25, 1)))
        puntos('BIENVENIDO', W / 2, H / 2, W * 0.86).forEach((d) => {
          const a = Math.atan2(d.y - H / 2, d.x - W / 2) + azar(d.id) - 0.5
          const m = e * W * (0.2 + azar(d.id + 1) * 0.5)
          punto(d.x + Math.cos(a) * m, d.y + Math.sin(a) * m, d.r * (1 - e * 0.6), 1 - tramo(q, 0.45, 0.9))
        })
      }
      raf = requestAnimationFrame(cuadro)
    }

    raf = requestAnimationFrame(cuadro)
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label="Bienvenido"
      style={{ position: 'fixed', inset: 0, width: '100%', height: '100%', zIndex: 9999, pointerEvents: 'none', backgroundColor: FONDO }}
    />
  )
}
