import { DM_Sans, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'
import { Toaster } from '@/components/ui/sonner'
import { ChunkLoadErrorHandler } from '@/components/chunk-load-error-handler'

export const dynamic = 'force-dynamic'

const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-sans' })
const jakartaSans = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-display' })
const jetbrainsMono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' })

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://mauriciosalazar.site'),
  title: 'Mauricio Salazar Olivera | Consultor Digital & Estratega de Negocios',
  description: 'Consultor en marketing digital, estrategia comercial e inteligencia artificial. Experiencia internacional en empresas como NTT Data y Tata Consultancy Services. Conectando empresas con soluciones estratégicas.',
  keywords: 'marketing digital, consultoría comercial, inteligencia artificial, estrategia de negocios, Mauricio Salazar, consultor México',
  openGraph: {
    title: 'Mauricio Salazar Olivera | Consultor Digital & Estratega de Negocios',
    description: 'Consultor en marketing digital, estrategia comercial e inteligencia artificial con experiencia internacional.',
    images: ['/og-image.png'],
    type: 'website',
    locale: 'es_MX',
  },
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        
      </head>
      <body className={`${dmSans.variable} ${jakartaSans.variable} ${jetbrainsMono.variable} font-sans`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
          <ChunkLoadErrorHandler />
        </ThemeProvider>
      </body>
    </html>
  )
}
