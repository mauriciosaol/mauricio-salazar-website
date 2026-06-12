'use client'

import { motion } from 'framer-motion'
import { ArrowDown, MessageCircle, Briefcase, Globe2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Image from 'next/image'

export function HeroSection() {
  const scrollToServices = () => {
    const el = document.querySelector('#servicios')
    el?.scrollIntoView?.({ behavior: 'smooth' })
  }

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center pt-20 pb-16 overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />
      <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent/5 rounded-full blur-3xl" />

      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="order-2 lg:order-1"
          >
            <div className="flex items-center gap-2 mb-6">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold bg-primary/10 text-primary rounded-full">
                <Globe2 className="w-3.5 h-3.5" />
                Experiencia Internacional
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold bg-accent/10 text-accent rounded-full">
                <Briefcase className="w-3.5 h-3.5" />
                Consultoría Estratégica
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-tight">
              Impulsa tu negocio con
              <span className="text-primary"> estrategia digital</span> e{' '}
              <span className="text-accent">inteligencia artificial</span>
            </h1>

            <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-xl">
              Consultor en marketing digital y estrategia comercial con formación en IA
              y experiencia en empresas internacionales como NTT Data y Tata Consultancy
              Services. Conecto empresas con las soluciones que necesitan para crecer.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="https://wa.me/5215516805906?text=Hola%20Mauricio%2C%20me%20interesa%20conocer%20m%C3%A1s%20sobre%20tus%20servicios."
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button size="lg" className="gap-2 text-base px-8">
                  <MessageCircle className="w-5 h-5" />
                  Contáctame por WhatsApp
                </Button>
              </a>
              <Button
                variant="outline"
                size="lg"
                className="gap-2 text-base px-8"
                onClick={scrollToServices}
              >
                Ver Servicios
                <ArrowDown className="w-4 h-4" />
              </Button>
            </div>
          </motion.div>

          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.2 }}
            className="order-1 lg:order-2 flex justify-center"
          >
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-[420px] lg:h-[420px]">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-[2rem] rotate-6" />
              <div className="relative w-full h-full rounded-[2rem] overflow-hidden shadow-xl border-4 border-background">
                <Image
                  src="/mauricio-profile.jpeg"
                  alt="Mauricio Salazar Olivera - Consultor Digital y Estratega de Negocios"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
