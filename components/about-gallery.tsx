'use client'

import { useState } from 'react'

const photos = [
  { foto: '/gallery-team.webp', palabra: 'EQUIPO', alt: 'Personas trabajando juntas sobre bocetos en una mesa' },
  { foto: '/gallery-strength.webp', palabra: 'FORTALEZA', alt: 'Manos de una persona escalando una pared de roca' },
  { foto: '/gallery-consistency.webp', palabra: 'CONSTANCIA', alt: 'Escritorio de trabajo con computadora y cuaderno' },
  { foto: '/gallery-collaboration.webp', palabra: 'COLABORAR', alt: 'Equipo creativo compartiendo ideas alrededor de una mesa' },
  { foto: '/gallery-curiosity.webp', palabra: 'CURIOSIDAD', alt: 'Vista del cielo a través de las hojas de los árboles' },
]

const copies = [0, 1] as const

export function AboutGallery() {
  const [activePhoto, setActivePhoto] = useState<number | null>(null)

  return <div className="about-gallery" aria-label="Galería de valores" role="region">
    <div className="about-gallery-track" data-paused={activePhoto !== null}>
      {copies.map((copy) => <div className="about-gallery-group" key={copy} aria-hidden={copy === 1 || undefined}>
        {photos.map(({ foto, palabra, alt }, index) => <button
          className="about-gallery-photo"
          type="button"
          key={palabra}
          tabIndex={copy === 1 ? -1 : undefined}
          aria-pressed={activePhoto === index}
          onClick={() => setActivePhoto((active) => active === index ? null : index)}
        >
          <img src={foto} alt={copy === 1 ? '' : alt} loading="lazy" width={290} height={330} />
          <span className="about-gallery-veil" aria-hidden="true" />
          <span className="about-gallery-word">{palabra}</span>
        </button>)}
      </div>)}
    </div>
  </div>
}
