import { AlertCircle, ArrowUpRight, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { CLINIC_INFO } from '../data/clinicData'

interface ContactSectionProps {
  onBookAppointment: () => void
  onOpenCallModal: () => void
}

export function ContactSection({ onBookAppointment, onOpenCallModal }: ContactSectionProps) {
  return (
    <section id="contacto" className="relative bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch">
          {/* Información de contacto y urgencias */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <span className="inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.2em] text-[#2BB5B0] uppercase">
                <span className="h-[2px] w-8 bg-[#2BB5B0]" />
                Contacto y Ubicación
              </span>
              <h2 className="font-display mt-4 text-3xl font-extrabold tracking-[-0.03em] text-[#1A365D] sm:text-4xl lg:text-[2.6rem] lg:leading-[1.08]">
                Visítanos y comienza a transformar tu sonrisa.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#1A365D]/72">
                Atendemos con cita previa para dedicarte el tiempo que mereces, y contamos con línea
                prioritaria para urgencias dentales.
              </p>

              <div className="mt-8 divide-y divide-[#1A365D]/10 border-y border-[#1A365D]/10">
                <div className="flex items-start gap-4 py-4">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#2BB5B0]" />
                  <div>
                    <p className="text-sm font-bold text-[#1A365D]">{CLINIC_INFO.address}</p>
                    <p className="mt-0.5 text-xs text-[#1A365D]/65">{CLINIC_INFO.addressDetail}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 py-4">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#2BB5B0]" />
                  <div className="w-full space-y-1.5">
                    {CLINIC_INFO.hours.map((entry) => (
                      <div key={entry.days} className="flex items-center justify-between gap-2 text-sm">
                        <span className="font-medium text-[#1A365D]/80">{entry.days}</span>
                        <span className="font-semibold text-[#1A365D]">{entry.time}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-start gap-4 py-4">
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#D97706]" />
                  <div>
                    <p className="text-xs font-bold tracking-wider text-[#92400E] uppercase">
                      Urgencias Dentales
                    </p>
                    <a
                      href={CLINIC_INFO.emergencyHref}
                      className="mt-0.5 inline-block text-base font-extrabold text-[#1A365D] hover:underline"
                    >
                      {CLINIC_INFO.emergencyDisplay}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onBookAppointment}
                className="inline-flex cursor-pointer items-center gap-3 rounded-full bg-[#1A365D] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#0B4A5A]"
              >
                <span>Agendar cita</span>
                <span className="h-2.5 w-2.5 rounded-full bg-[#10B981]" />
              </button>
              <a
                href={CLINIC_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#1A365D]/15 bg-white px-6 py-3.5 text-sm font-semibold text-[#1A365D] transition-colors hover:border-[#2BB5B0] hover:text-[#0B4A5A]"
              >
                <MessageCircle className="h-4 w-4 text-[#10B981]" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Tarjeta visual de ubicación y cómo llegar */}
          <div className="lg:col-span-7">
            <div className="bg-architectural-grid relative flex h-full min-h-[420px] flex-col justify-between overflow-hidden rounded-[2rem] p-8 text-white shadow-[0_24px_60px_rgba(26,54,93,0.14)] sm:p-10">
              {/* Elementos decorativos de mapa arquitectónico minimalista */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-[-6%] top-[12%] h-72 w-72 rounded-full border border-white/25"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-[8%] top-[24%] h-40 w-40 rounded-full border border-white/30"
              />

              <div className="relative z-10 flex flex-wrap items-start justify-between gap-4">
                <div className="inline-flex items-center gap-2.5 rounded-full bg-white/18 px-4 py-2 text-xs font-semibold tracking-wider uppercase backdrop-blur-md">
                  <span className="h-2 w-2 rounded-full bg-[#10B981]" />
                  Clínica abierta • Atención con cita
                </div>
                <img
                  src="/assets/cares-mark-white.png"
                  alt=""
                  aria-hidden="true"
                  className="h-12 w-auto opacity-90"
                />
              </div>

              {/* Pin central interactivo */}
              <div className="relative z-10 my-10 flex flex-col items-start gap-4 sm:my-12">
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#FCD34D] text-[#111827] shadow-[0_18px_36px_rgba(26,54,93,0.3)]">
                  <MapPin className="h-7 w-7" />
                </div>
                <div>
                  <p className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
                    {CLINIC_INFO.brandName} {CLINIC_INFO.brandSubtitle}
                  </p>
                  <p className="mt-1.5 max-w-md text-base text-white/90">{CLINIC_INFO.address}</p>
                </div>
              </div>

              {/* Acciones directas */}
              <div className="relative z-10 grid gap-3 sm:grid-cols-3">
                <a
                  href={CLINIC_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-2xl bg-[#FCD34D] px-5 py-4 text-sm font-bold text-[#111827] transition-all hover:bg-[#FFD54F]"
                >
                  <span>Cómo llegar</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={onOpenCallModal}
                  className="flex cursor-pointer items-center justify-between rounded-2xl bg-white px-5 py-4 text-sm font-semibold text-[#1A365D] transition-colors hover:bg-[#F8FAFC]"
                >
                  <span>Te llamamos</span>
                  <Phone className="h-4 w-4" />
                </button>
                <a
                  href={`mailto:${CLINIC_INFO.email}`}
                  className="flex items-center justify-between rounded-2xl border border-white/30 bg-white/15 px-5 py-4 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/25"
                >
                  <span>Enviar correo</span>
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
