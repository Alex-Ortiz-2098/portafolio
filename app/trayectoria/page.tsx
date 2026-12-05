import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { ThemeSwitcher } from '@/components/theme-switcher'

export default function TrayectoriaPage() {
  return (
    <main className="light-section section" style={{ minHeight: '100svh' }}>
      <ThemeSwitcher />
      <div className="container">
        <Link className="button button-outline" href="/#trayectoria">
          <ArrowLeft size={16} /> Volver al inicio
        </Link>
      </div>
    </main>
  )
}
