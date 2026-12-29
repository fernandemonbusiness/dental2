import { Award, Cpu, ShieldCheck } from 'lucide-react'
import { CLINIC_STATS, SPECIALISTS } from '../data/clinicData'

const PILLARS = [
  {
    icon: Cpu,
    title: 'Odontología Digital 3D',
    description:
      'Escáner intraoral sin moldes, tomografía CBCT de baja radiación y planificación guiada para resultados exactos y predecibles.',
  },
  {
    icon: ShieldCheck,
    title: 'Materiales Biocompatibles',
    description:
      'Trabajamos exclusivamente con porcelana E.max, zirconio translúcido e implantes de titanio grado médico certificado.',
  },
  {
    icon: Award,
    title: 'Atención sin Prisas',
    description:
      'Protocolos enfocados en el confort, sedación consciente opcional y seguimiento cercano en cada etapa de tu tratamiento.',
  },
]

export function AboutSection() {
  return (
    <section id="nosotros" className="relative bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Encabezado de sección */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.2em] text-[#2BB5B0] uppercase">
              <span className="h-[2px] w-8 bg-[#2BB5B0]" />
              Sobre Nosotros
            </span>
            <h2 className="font-display mt-4 text-3xl font-extrabold tracking-[-0.03em] text-[#1A365D] sm:text-4xl lg:text-[2.85rem] lg:leading-[1.06]">
              Precisión clínica y calidez humana en cada sonrisa.
            </h2>
          </div>
          <p className="text-base leading-relaxed text-[#1A365D]/72 lg:col-span-5 lg:text-lg">
            En <strong className="font-semibold text-[#0B4A5A]">CARES Clínica Dental</strong>{' '}
            reunimos especialistas en estética, implantología y ortodoncia digital bajo un mismo
            estándar: diagnósticos claros, tratamientos mínimamente invasivos y resultados duraderos.
          </p>
        </div>

        {/* Métricas clave */}
        <div className="mt-14 grid grid-cols-2 gap-x-8 gap-y-8 border-y border-[#1A365D]/12 py-9 lg:grid-cols-4 lg:gap-x-12">
          {CLINIC_STATS.map((stat) => (
            <div key={stat.label}>
              <p className="font-display text-3xl font-extrabold tracking-tight text-[#0B4A5A] sm:text-4xl lg:text-[2.75rem]">
                {stat.value}
              </p>
              <p className="mt-2 text-sm font-medium text-[#1A365D]/70">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Pilares diferenciales */}
        <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-12">
          {PILLARS.map(({ icon: Icon, title, description }) => (
            <article key={title} className="pt-1">
              <div className="flex items-center gap-3 text-[#0B4A5A]">
                <Icon className="h-5 w-5 shrink-0 text-[#2BB5B0]" />
                <span className="h-[1px] flex-1 bg-[#1A365D]/10" />
              </div>
              <h3 className="font-display mt-5 text-xl font-bold text-[#1A365D]">{title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#1A365D]/72">{description}</p>
            </article>
          ))}
        </div>

        {/* Equipo especialista */}
        <div className="mt-20 border-t border-[#1A365D]/12 pt-16">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-[#5B9BD5] uppercase">
                Nuestro Equipo
              </p>
              <h3 className="font-display mt-2 text-2xl font-extrabold tracking-tight text-[#1A365D] sm:text-3xl">
                Especialistas dedicados a tu bienestar
              </h3>
            </div>
          </div>

          <div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-12">
            {SPECIALISTS.map((doc) => (
              <div key={doc.id} className="border-t border-[#1A365D]/12 pt-6">
                <div className="flex items-baseline justify-between gap-3">
                  <h4 className="font-display text-lg font-bold text-[#1A365D]">{doc.name}</h4>
                  <span className="text-xs font-bold tracking-widest text-[#0B4A5A]/50">
                    {doc.initials}
                  </span>
                </div>
                <p className="mt-1 text-xs font-semibold tracking-wide text-[#2BB5B0] uppercase">
                  {doc.role}
                </p>
                <p className="mt-4 text-sm font-semibold text-[#1A365D]">{doc.specialty}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#1A365D]/70">
                  {doc.credentials}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
