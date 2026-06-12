'use client'

import { useState, useEffect } from 'react'
import { MessageCircle } from 'lucide-react'

export function SiteFooter() {
  const [year, setYear] = useState('2026')
  useEffect(() => {
    setYear(String(new Date().getFullYear()))
  }, [])
  const scrollToSection = (href: string) => {
    const el = document.querySelector(href)
    el?.scrollIntoView?.({ behavior: 'smooth' })
  }

  return (
    <footer className="bg-foreground/[0.03] border-t border-border py-10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="font-display text-lg font-bold text-foreground">
              Mauricio <span className="text-primary">Salazar</span> Olivera
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Consultor Digital & Estratega de Negocios
            </p>
          </div>

          <div className="flex items-center gap-6">
            <button
              onClick={() => scrollToSection('#inicio')}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Inicio
            </button>
            <button
              onClick={() => scrollToSection('#servicios')}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Servicios
            </button>
            <button
              onClick={() => scrollToSection('#contacto')}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Contacto
            </button>
            <a
              href="https://wa.me/5215516805906"
              target="_blank"
              rel="noopener noreferrer"
              className="text-green-600 hover:text-green-700 transition-colors"
              aria-label="WhatsApp"
            >
              <MessageCircle className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-border/50 text-center">
          <p className="text-xs text-muted-foreground">
            © {year} Mauricio Salazar Olivera. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
