import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { ThemeSwitcher } from '@/components/theme-switcher'

export default function ProyectosPage() {
  return (
    <main className="dark-section section" style={{ minHeight: '100svh' }}>
      <ThemeSwitcher />
      <div className="container">
        <Link className="button button-outline" href="/#proyectos">
          <ArrowLeft size={16} /> Volver al inicio
        </Link>
      </div>
    </main>
  )
}
