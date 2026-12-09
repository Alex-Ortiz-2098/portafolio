import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Montserrat, Playfair_Display } from 'next/font/google'
import './globals.css'

const montserrat = Montserrat({ subsets: ['latin'], variable: '--font-montserrat' })
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' })

export const metadata: Metadata = {
  title: 'Alex Matias Ortiz | Desarrollador Backend',
  description: 'Estudiante de Ingeniería en Informática enfocado en desarrollo Backend con C#/.NET 8 y Python/Django.',
  generator: 'v0.app',
}

export const viewport: Viewport = { themeColor: '#14213D' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es" className="bg-background"><body className={`${montserrat.variable} ${playfair.variable} font-sans antialiased`}>{children}{process.env.NODE_ENV === 'production' && <Analytics />}</body></html>
}
