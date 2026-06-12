'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import {
  GraduationCap,
  Globe2,
  Brain,
  TrendingUp,
  Award,
  Building2,
  ClipboardCheck,
  Cog,
} from 'lucide-react'

const credentials = [
  {
    icon: GraduationCap,
    title: 'Licenciatura en Informática',
    desc: 'Base sólida en tecnología y sistemas',
  },
  {
    icon: Globe2,
    title: 'Maestría en Seguridad Computacional',
    desc: 'Fairleigh Dickinson University, Canadá',
  },
  {
    icon: Brain,
    title: 'Certificaciones en IA',
    desc: 'AI Lab School – reconocida en Shark Tank México',
  },
  {
    icon: ClipboardCheck,
    title: 'QA Tester Manual – 4 años',
    desc: 'Diseño de casos de prueba, planes de testing y aseguramiento de calidad en banca y seguros',
  },
  {
    icon: Building2,
    title: 'NTT Data & Tata Consultancy',
    desc: 'Proyectos críticos con metodologías Ágiles y Cascada en empresas internacionales',
  },
  {
    icon: Cog,
    title: 'Herramientas & Metodologías',
    desc: 'Jira, metodologías ágiles y cascada, integración de IA en planes de prueba',
  },
  {
    icon: TrendingUp,
    title: 'Estudios en Marketing',
    desc: 'Estrategias de crecimiento y posicionamiento digital',
  },
  {
    icon: Award,
    title: 'Consultor Comercial',
    desc: 'Conectando empresas con proveedores estratégicos',
  },
]

export function AboutSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="sobre-mi" className="py-20 lg:py-28 bg-muted/30">
      <div ref={ref} className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 text-sm font-semibold bg-primary/10 text-primary rounded-full mb-4">
            Perfil Profesional
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
            Sobre <span className="text-primary">Mí</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Biography */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="space-y-5 text-muted-foreground leading-relaxed">
              <p className="text-lg">
                Soy <strong className="text-foreground">Mauricio Salazar Olivera</strong>, un profesional
                mexicano con una trayectoria que combina tecnología, negocios y visión estratégica
                internacional.
              </p>
              <p>
                Mi formación incluye una <strong className="text-foreground">Licenciatura en Informática</strong> y
                una <strong className="text-foreground">Maestría en Seguridad Computacional</strong> cursada en
                Canadá en la prestigiosa <strong className="text-foreground">Fairleigh Dickinson University (FDU)</strong>.
                Recientemente obtuve certificaciones en <strong className="text-foreground">Inteligencia Artificial</strong> por
                parte de <strong className="text-foreground">AI Lab School</strong>, la escuela que destacó en Shark Tank
                México, lo que me permite integrar IA en estrategias de negocio.
              </p>
              <p>
                Cuento con <strong className="text-foreground">4 años de experiencia como QA Tester Manual</strong> en
                empresas de talla mundial como <strong className="text-foreground">NTT Data</strong> y <strong className="text-foreground">Tata
                Consultancy Services</strong>, participando en proyectos críticos del sector bancario y de seguros.
                Mi especialidad es el <strong className="text-foreground">diseño de casos de prueba y planes de testing</strong>,
                trabajando tanto con <strong className="text-foreground">metodologías ágiles como en cascada</strong>.
                Actualmente integro <strong className="text-foreground">inteligencia artificial</strong> en la creación de
                planes y diseños de prueba basados en historias de usuario, optimizando tiempos y cobertura.
              </p>
              <p>
                Manejo <strong className="text-foreground">Jira</strong> para la gestión y seguimiento de pruebas,
                y me encuentro en constante preparación para ampliar mis capacidades
                hacia nuevas herramientas y metodologías del sector.
              </p>
              <p>
                Actualmente, combino mis estudios en marketing con mi experiencia tecnológica para
                ayudar a empresas a <strong className="text-foreground">conectar con proveedores estratégicos</strong>,
                desarrollar su presencia digital y encontrar oportunidades de crecimiento.
                Estoy disponible para proyectos de consultoría, QA testing, alianzas comerciales
                y oportunidades laborales de alto nivel.
              </p>
            </div>
          </motion.div>

          {/* Credentials grid */}
          <div className="grid grid-cols-2 gap-4">
            {credentials?.map?.((cred: any, index: number) => {
              const IconComp = cred?.icon
              return (
                <motion.div
                  key={cred?.title ?? index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className="group bg-card rounded-xl p-5 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3 group-hover:bg-primary/20 transition-colors">
                    {IconComp && <IconComp className="w-5 h-5 text-primary" />}
                  </div>
                  <h3 className="font-display font-semibold text-sm text-foreground">
                    {cred?.title ?? ''}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1">
                    {cred?.desc ?? ''}
                  </p>
                </motion.div>
              )
            }) ?? []}
          </div>
        </div>
      </div>
    </section>
  )
}
