'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'

const navItems = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Sobre Mí', href: '#sobre-mi' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Contacto', href: '#contacto' },
]

export function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (href: string) => {
    setIsMobileOpen(false)
    const el = document.querySelector(href)
    el?.scrollIntoView?.({ behavior: 'smooth' })
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-background/90 backdrop-blur-md shadow-md'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <button
            onClick={() => scrollToSection('#inicio')}
            className="font-display text-lg md:text-xl font-bold tracking-tight text-foreground hover:text-primary transition-colors"
          >
            Mauricio <span className="text-primary">Salazar</span>
          </button>

          <nav className="hidden md:flex items-center gap-1">
            {navItems?.map?.((item: any) => (
              <button
                key={item?.href ?? ''}
                onClick={() => scrollToSection(item?.href ?? '#')}
                className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/60 rounded-lg transition-all"
              >
                {item?.label ?? ''}
              </button>
            )) ?? []}
            <a
              href="https://wa.me/5215516805906?text=Hola%20Mauricio%2C%20me%20interesa%20conocer%20m%C3%A1s%20sobre%20tus%20servicios."
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button size="sm" className="ml-2 gap-2">
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </Button>
            </a>
          </nav>

          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="md:hidden p-2 text-foreground"
            aria-label="Menú"
          >
            {isMobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background/95 backdrop-blur-md border-b border-border"
          >
            <div className="px-4 py-4 space-y-1">
              {navItems?.map?.((item: any) => (
                <button
                  key={item?.href ?? ''}
                  onClick={() => scrollToSection(item?.href ?? '#')}
                  className="block w-full text-left px-4 py-3 text-base font-medium text-muted-foreground hover:text-foreground hover:bg-muted/60 rounded-lg transition-all"
                >
                  {item?.label ?? ''}
                </button>
              )) ?? []}
              <a
                href="https://wa.me/5215516805906?text=Hola%20Mauricio%2C%20me%20interesa%20conocer%20m%C3%A1s%20sobre%20tus%20servicios."
                target="_blank"
                rel="noopener noreferrer"
                className="block pt-2"
              >
                <Button className="w-full gap-2">
                  <MessageCircle className="w-4 h-4" />
                  Contactar por WhatsApp
                </Button>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
