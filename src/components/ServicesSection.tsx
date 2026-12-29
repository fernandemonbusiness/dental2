import { ArrowUpRight, CheckCircle2, Clock, Heart, Shield, Smile, Sparkles } from 'lucide-react'
import { DENTAL_SERVICES } from '../data/clinicData'
import type { DentalService, ServiceId } from '../types/clinic'

interface ServicesSectionProps {
  selectedServiceId: ServiceId
  onSelectService: (serviceId: ServiceId) => void
  onBookService: (serviceId: ServiceId) => void
}

const SERVICE_ICONS: Record<DentalService['icon'], typeof Sparkles> = {
  sparkles: Sparkles,
  shield: Shield,
  smile: Smile,
  heart: Heart,
}

export function ServicesSection({
  selectedServiceId,
  onSelectService,
  onBookService,
}: ServicesSectionProps) {
  const activeService =
    DENTAL_SERVICES.find((service) => service.id === selectedServiceId) ?? DENTAL_SERVICES[0]
  const ActiveIcon = SERVICE_ICONS[activeService.icon]

  return (
    <section id="servicios" className="relative bg-[#F4F8FC] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.2em] text-[#5B9BD5] uppercase">
              <span className="h-[2px] w-8 bg-[#5B9BD5]" />
              Especialidades
            </span>
            <h2 className="font-display mt-4 text-3xl font-extrabold tracking-[-0.03em] text-[#1A365D] sm:text-4xl lg:text-[2.85rem] lg:leading-[1.06]">
              Tratamientos diseñados alrededor de tu sonrisa.
            </h2>
          </div>

          {/* Selector de pestañas en píldoras */}
          <div
            role="tablist"
            aria-label="Categorías de servicios dentales"
            className="flex flex-wrap gap-2 lg:shrink-0 lg:flex-nowrap"
          >
            {DENTAL_SERVICES.map((service) => {
              const isSelected = service.id === activeService.id
              return (
                <button
                  key={service.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => onSelectService(service.id)}
                  className={`cursor-pointer whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-semibold transition-colors duration-150 sm:px-5 ${
                    isSelected
                      ? 'bg-[#1A365D] text-white shadow-md'
                      : 'border border-[#1A365D]/12 bg-white text-[#1A365D] hover:border-[#5B9BD5]'
                  }`}
                >
                  {service.shortLabel}
                </button>
              )
            })}
          </div>
        </div>

        {/* Panel destacado del tratamiento activo */}
        <div className="mt-10 overflow-hidden rounded-[2rem] bg-[#5B9BD5] shadow-[0_24px_60px_rgba(26,54,93,0.14)]">
          <div className="bg-architectural-grid grid gap-8 p-8 sm:p-10 lg:grid-cols-12 lg:items-center lg:p-14">
            <div className="text-white lg:col-span-7">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/18 backdrop-blur-sm">
                <ActiveIcon className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-display mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl">
                {activeService.name}
              </h3>
              <p className="mt-2 text-lg font-medium text-white/95">{activeService.tagline}</p>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-white/88">
                {activeService.description}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4 text-sm font-medium text-white/95">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/18 px-4 py-2 backdrop-blur-sm">
                  <Clock className="h-4 w-4" />
                  {activeService.duration}
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-white/18 px-4 py-2 backdrop-blur-sm">
                  {activeService.technology}
                </span>
              </div>
            </div>

            <div className="rounded-3xl bg-white p-7 text-[#1A365D] shadow-xl lg:col-span-5 sm:p-8">
              <p className="text-xs font-bold tracking-[0.18em] text-[#2BB5B0] uppercase">
                Qué incluye la valoración
              </p>
              <ul className="mt-5 space-y-3.5">
                {activeService.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm font-medium leading-snug">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#10B981]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => onBookService(activeService.id)}
                className="mt-8 flex w-full cursor-pointer items-center justify-between rounded-full bg-[#1A365D] px-6 py-4 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#0B4A5A]"
              >
                <span>Agendar {activeService.name.toLowerCase()}</span>
                <span className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#10B981]" />
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Vista rápida en columnas abiertas de las 4 especialidades */}
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {DENTAL_SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.icon]
            const isSelected = service.id === activeService.id
            return (
              <button
                key={service.id}
                type="button"
                onClick={() => onSelectService(service.id)}
                className={`group flex cursor-pointer flex-col items-start border-t-2 pt-5 text-left transition-colors duration-200 ${
                  isSelected
                    ? 'border-[#5B9BD5]'
                    : 'border-[#1A365D]/12 hover:border-[#5B9BD5]/60'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon
                    className={`h-5 w-5 transition-colors ${
                      isSelected
                        ? 'text-[#5B9BD5]'
                        : 'text-[#0B4A5A] group-hover:text-[#5B9BD5]'
                    }`}
                  />
                  <h4 className="font-display text-lg font-bold text-[#1A365D]">
                    {service.name}
                  </h4>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#1A365D]/68">
                  {service.tagline}
                </p>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
