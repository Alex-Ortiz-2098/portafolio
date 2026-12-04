'use client'

import { LockKeyhole, LockKeyholeOpen } from 'lucide-react'
import { useId, useState } from 'react'

type Etapa = {
  periodo: string
  titulo: string
  lugar: string
  descripcion: string
  etiquetas: string[]
  foto?: string
  pieDeFoto?: string
}

const etapas: Etapa[] = [
  { periodo: '[AÑO]', titulo: '[Título o logro]', lugar: '[Institución o lugar]', descripcion: '[Una breve descripción de esta etapa de tu recorrido.]', etiquetas: ['Formación', 'Aprendizaje'], foto: '/timeline-stage.png', pieDeFoto: '[Lugar / año]' },
  { periodo: '[AÑO]', titulo: '[Título o logro]', lugar: '[Institución o lugar]', descripcion: '[Una breve descripción de esta etapa de tu recorrido.]', etiquetas: ['Experiencia', 'Desarrollo'], foto: '/timeline-stage.png', pieDeFoto: '[Lugar / año]' },
  { periodo: '[AÑO]', titulo: '[Título o logro]', lugar: '[Institución o lugar]', descripcion: '[Una breve descripción de esta etapa de tu recorrido.]', etiquetas: ['Curso', 'Conocimiento'] },
]

function TimelineStage({ etapa, index }: { etapa: Etapa; index: number }) {
  const [abierta, setAbierta] = useState(false)
  const photoId = useId()

  return <article className={`timeline-row reveal ${index % 2 ? 'right' : 'left'}`}>
    <span className="timeline-node" aria-hidden="true"/>
    <div className="timeline-card" data-open={abierta}>
      <span className="timeline-year">{etapa.periodo}</span>
      <div className="timeline-title"><span className="timeline-lock" aria-hidden="true"><LockKeyhole className="lock-closed" size={19}/><LockKeyholeOpen className="lock-open" size={19}/></span><h3>{etapa.titulo}</h3></div>
      <span className="timeline-place">{etapa.lugar}</span>
      <p>{etapa.descripcion}</p>
      <div className="tags">{etapa.etiquetas.map(etiqueta => <span key={etiqueta}>{etiqueta}</span>)}</div>
      {etapa.foto ? <button className="timeline-hint" type="button" aria-expanded={abierta} aria-controls={photoId} onClick={() => setAbierta(!abierta)}>{abierta ? 'Cerrar foto de esta etapa' : 'Pasá el mouse o abrí la foto'}</button> : <span className="timeline-hint timeline-hint-static">Pasá el mouse para desbloquear</span>}
    </div>
    {etapa.foto && <div className="timeline-photo" id={photoId}><figure className="timeline-photo-content reveal"><img src={etapa.foto} alt={`Foto de muestra para ${etapa.titulo}`} /><span className="timeline-photo-label">DESBLOQUEADO</span>{etapa.pieDeFoto && <figcaption>{etapa.pieDeFoto}</figcaption>}</figure></div>}
  </article>
}

export function Timeline() {
  return <div className="timeline">{etapas.map((etapa, index) => <TimelineStage key={index} etapa={etapa} index={index}/>)}</div>
}
