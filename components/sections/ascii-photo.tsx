'use client'

import { useEffect, useRef } from 'react'

const FONDO = '#15213f'
const TEXTO = '#ece3d6'
const ACENTO = '#ff6b5b'
const COLS = 80
const FILAS = 80
const RAMPA = ' .,:;i1tfLCG08@'
const REPEAT_MS = 15000
const ASCII_HOLD_MS = 1000

const limitar = (x: number) => Math.max(0, Math.min(1, x))
const azar = (n: number) => {
  const v = Math.sin(n * 127.1) * 43758.5453
  return v - Math.floor(v)
}

export function AsciiPhoto({
  src = '/foto CV.jpg',
  alt = 'Foto de Alex Ortiz',
  initials = 'AO',
}: {
  src?: string
  alt?: string
  initials?: string
}) {
  const boxRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const caja = boxRef.current
    if (!caja) return

    let obs: IntersectionObserver | null = null
    let raf = 0
    let cycleTimer: ReturnType<typeof setTimeout> | null = null
    let cancelled = false
    let inView = false
    let started = false
    let phase: 'intro' | 'photo' | 'to-ascii' | 'hold-ascii' | 'to-photo' = 'intro'

    const clearCycle = () => {
      if (cycleTimer) {
        clearTimeout(cycleTimer)
        cycleTimer = null
      }
      if (raf) {
        cancelAnimationFrame(raf)
        raf = 0
      }
    }

    const foto = new Image()
    foto.onerror = () => console.warn('Transición ASCII: no se pudo cargar', foto.src)
    foto.onload = () => {
      if (cancelled) return
      const ancho = caja.clientWidth || 400
      const alto = caja.clientHeight || 440
      const W = 800
      const H = Math.round((W * alto) / ancho)
      const cv = document.createElement('canvas')
      cv.width = W
      cv.height = H
      cv.setAttribute('role', 'img')
      cv.setAttribute('aria-label', alt)
      cv.style.cssText = `display:block;width:100%;height:100%;border-radius:inherit;background:${FONDO}`
      const g = cv.getContext('2d')
      if (!g) return

      const k = Math.max(W / foto.width, H / foto.height)
      const fw = foto.width * k
      const fh = foto.height * k
      const fx = (W - fw) / 2
      const fy = (H - fh) / 2
      const cw = W / COLS
      const ch = H / FILAS

      const chico = document.createElement('canvas')
      chico.width = COLS
      chico.height = FILAS
      const c2 = chico.getContext('2d')
      if (!c2) return
      c2.drawImage(foto, fx / cw, fy / ch, fw / cw, fh / ch)
      const d = c2.getImageData(0, 0, COLS, FILAS).data
      let lum = Array.from({ length: COLS * FILAS }, (_, i) => (d[i * 4] * 0.3 + d[i * 4 + 1] * 0.59 + d[i * 4 + 2] * 0.11) / 255)
      const orden = [...lum].sort((a, b) => a - b)
      const min = orden[(orden.length * 0.03) | 0]
      const max = orden[(orden.length * 0.97) | 0]
      lum = lum.map((v) => limitar((v - min) / (max - min || 1)))

      const quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches

      const drawAsciiAndClip = (barrido: number) => {
        const corte = barrido * 1.2 - 0.1
        g.fillStyle = FONDO
        g.fillRect(0, 0, W, H)
        g.textAlign = 'center'
        g.font = 'bold 13px monospace'
        for (let y = 0; y < FILAS; y++) {
          for (let x = 0; x < COLS; x++) {
            const i = y * COLS + x
            const diag = (x / COLS + y / FILAS) / 2
            if (corte > diag) continue
            const borde = barrido > 0 && diag - corte < 0.06
            const n = (lum[i] * (RAMPA.length - 1) + 0.5) | 0
            g.fillStyle = borde ? ACENTO : TEXTO
            g.globalAlpha = 0.35 + lum[i] * 0.65
            g.fillText(RAMPA[n], (x + 0.5) * cw, (y + 0.8) * ch)
          }
        }
        g.globalAlpha = 1
        if (barrido > 0) {
          const e = corte * 2
          g.save()
          g.beginPath()
          g.moveTo(0, 0)
          g.lineTo(e * W, 0)
          g.lineTo(0, e * H)
          g.clip()
          g.drawImage(foto, fx, fy, fw, fh)
          g.restore()
        }
      }

      const scheduleNextCycle = () => {
        if (cancelled || quieto || !inView || document.hidden) return
        clearCycle()
        phase = 'photo'
        cycleTimer = setTimeout(() => {
          if (cancelled || !inView || document.hidden) return
          phase = 'to-ascii'
          let tStart: number | null = null
          const stepToAscii = (now: number) => {
            if (cancelled || !inView || document.hidden) return
            tStart ??= now
            const p = limitar((now - tStart) / 1000)
            drawAsciiAndClip(1 - p)
            if (p < 1) {
              raf = requestAnimationFrame(stepToAscii)
            } else {
              phase = 'hold-ascii'
              cycleTimer = setTimeout(() => {
                if (cancelled || !inView || document.hidden) return
                phase = 'to-photo'
                let tBack: number | null = null
                const stepToPhoto = (now2: number) => {
                  if (cancelled || !inView || document.hidden) return
                  tBack ??= now2
                  const p2 = limitar((now2 - tBack) / 1400)
                  drawAsciiAndClip(p2)
                  if (p2 < 1) {
                    raf = requestAnimationFrame(stepToPhoto)
                  } else {
                    scheduleNextCycle()
                  }
                }
                raf = requestAnimationFrame(stepToPhoto)
              }, ASCII_HOLD_MS)
            }
          }
          raf = requestAnimationFrame(stepToAscii)
        }, REPEAT_MS)
      }

      let t0: number | null = null
      const cuadro = (ahora: number) => {
        if (cancelled) return
        t0 ??= ahora
        const t = quieto ? 8 : (ahora - t0) / 1000
        const barrido = limitar((t - 5) / 1.8)
        const corte = barrido * 1.2 - 0.1
        g.fillStyle = FONDO
        g.fillRect(0, 0, W, H)
        g.textAlign = 'center'

        if (t < 1.8) {
          g.globalAlpha = (1 - limitar((t - 1) / 0.8)) * 0.3
          g.fillStyle = TEXTO
          g.font = '190px "Playfair Display", serif'
          g.fillText(initials, W / 2, H / 2)
        }

        g.font = 'bold 13px monospace'
        for (let y = 0; y < FILAS; y++) {
          for (let x = 0; x < COLS; x++) {
            const i = y * COLS + x
            const q = limitar((t - (1 + (y / FILAS) * 1.4 + azar(i) * 0.8)) / 0.8)
            const diag = (x / COLS + y / FILAS) / 2
            if (!q || corte > diag) continue
            const borde = barrido > 0 && diag - corte < 0.06
            const n = q < 1 ? 1 + ((azar(i + Math.floor(t * 18)) * (RAMPA.length - 1)) | 0) : (lum[i] * (RAMPA.length - 1) + 0.5) | 0
            g.fillStyle = borde || q < 0.5 ? ACENTO : TEXTO
            g.globalAlpha = q < 1 ? q : 0.35 + lum[i] * 0.65
            g.fillText(RAMPA[n], (x + 0.5) * cw, (y + 0.8) * ch - (1 - q) * 60)
          }
        }
        g.globalAlpha = 1

        if (barrido > 0) {
          const e = corte * 2
          g.save()
          g.beginPath()
          g.moveTo(0, 0)
          g.lineTo(e * W, 0)
          g.lineTo(0, e * H)
          g.clip()
          g.drawImage(foto, fx, fy, fw, fh)
          g.restore()
        }
        if (barrido < 1) {
          raf = requestAnimationFrame(cuadro)
        } else {
          scheduleNextCycle()
        }
      }

      const onVisibility = () => {
        if (document.hidden) {
          clearCycle()
        } else if (started && inView && !quieto && phase !== 'intro') {
          drawAsciiAndClip(1)
          scheduleNextCycle()
        }
      }
      document.addEventListener('visibilitychange', onVisibility)

      obs = new IntersectionObserver(
        ([entrada]) => {
          inView = entrada.isIntersecting
          if (inView && !started) {
            started = true
            caja.textContent = ''
            caja.appendChild(cv)
            raf = requestAnimationFrame(cuadro)
          } else if (!inView) {
            if (phase !== 'intro') clearCycle()
          } else if (started && !quieto && phase !== 'intro') {
            drawAsciiAndClip(1)
            scheduleNextCycle()
          }
        },
        { threshold: 0.4 }
      )
      obs.observe(caja)

      return () => {
        document.removeEventListener('visibilitychange', onVisibility)
      }
    }

    foto.src = src

    return () => {
      cancelled = true
      obs?.disconnect()
      clearCycle()
    }
  }, [src, alt, initials])

  return (
    <div ref={boxRef} className="photo-placeholder">
      <span className="photo-monogram">{initials}</span>
    </div>
  )
}
