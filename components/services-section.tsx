'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import {
  Share2,
  TrendingUp,
  Lightbulb,
  Search,
  Handshake,
  MessageCircle,
} from 'lucide-react'
import { Button } from '@/components/ui/button'

const services = [
  {
    icon: Share2,
    title: 'Publicaciones Profesionales para Redes Sociales',
    desc: 'Contenido profesional y atractivo para Facebook, Instagram y más. Diseños que capturan la atención de tu audiencia.',
    highlight: 'Desde menos de $20 MXN al día',
    benefits: ['Diseño profesional', 'Contenido estratégico', 'Mayor alcance orgánico'],
  },
  {
    icon: TrendingUp,
    title: 'Marketing Digital y Crecimiento Orgánico',
    desc: 'Estrategias probadas para aumentar tu presencia digital sin depender únicamente de publicidad pagada.',
    highlight: 'ROI comprobable',
    benefits: ['Estrategia personalizada', 'Análisis de métricas', 'Crecimiento sostenible'],
  },
  {
    icon: Lightbulb,
    title: 'Consultoría Comercial y Estrategia',
    desc: 'Análisis estratégico de tu negocio para identificar oportunidades de crecimiento y optimización.',
    highlight: 'Visión estratégica',
    benefits: ['Diagnóstico comercial', 'Plan de acción', 'Acompañamiento ejecutivo'],
  },
  {
    icon: Search,
    title: 'Búsqueda de Proveedores Estratégicos',
    desc: 'Conecto tu empresa con los proveedores ideales según tus necesidades específicas y presupuesto.',
    highlight: 'Red de contactos amplia',
    benefits: ['Búsqueda personalizada', 'Evaluación de proveedores', 'Negociación asistida'],
  },
  {
    icon: Handshake,
    title: 'Socio Comercial por Comisión',
    desc: 'Modelo de trabajo basado en resultados. Trabajo bajo esquema de comisiones como tu aliado comercial.',
    highlight: 'Sin riesgo, pago por resultados',
    benefits: ['Alineación de intereses', 'Sin costo fijo', 'Compromiso total'],
  },
]

export function ServicesSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 })

  return (
    <section id="servicios" className="py-20 lg:py-28">
      <div ref={ref} className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 text-sm font-semibold bg-accent/10 text-accent rounded-full mb-4">
            Soluciones para tu Negocio
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
            Mis <span className="text-primary">Servicios</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Ofrezco soluciones integrales para impulsar tu negocio, desde presencia digital
            hasta consultoría estratégica y conexiones comerciales.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services?.map?.((service: any, index: number) => {
            const IconComp = service?.icon
            return (
              <motion.div
                key={service?.title ?? index}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.15 * index }}
                className="group bg-card rounded-xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-2 flex flex-col"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  {IconComp && (
                    <IconComp className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                  )}
                </div>

                <h3 className="font-display font-bold text-lg text-foreground mb-2">
                  {service?.title ?? ''}
                </h3>

                <p className="text-sm text-muted-foreground mb-4 flex-1">
                  {service?.desc ?? ''}
                </p>

                <div className="mb-4">
                  <span className="inline-block px-3 py-1 text-xs font-semibold bg-accent/10 text-accent rounded-full">
                    {service?.highlight ?? ''}
                  </span>
                </div>

                <ul className="space-y-1.5">
                  {(service?.benefits ?? [])?.map?.((benefit: string, i: number) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                      {benefit ?? ''}
                    </li>
                  )) ?? []}
                </ul>
              </motion.div>
            )
          }) ?? []}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="text-center mt-12"
        >
          <a
            href="https://wa.me/5215516805906?text=Hola%20Mauricio%2C%20me%20interesa%20conocer%20m%C3%A1s%20sobre%20tus%20servicios."
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button size="lg" className="gap-2 text-base px-8">
              <MessageCircle className="w-5 h-5" />
              Solicitar Información
            </Button>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
