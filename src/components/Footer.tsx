import { CLINIC_INFO, DENTAL_SERVICES } from '../data/clinicData'
import type { NavSectionId, ServiceId } from '../types/clinic'

interface FooterProps {
  onNavigate: (section: NavSectionId) => void
  onSelectService: (serviceId: ServiceId) => void
  onOpenAppointment: () => void
}

export function Footer({ onNavigate, onSelectService, onOpenAppointment }: FooterProps) {
  return (
    <footer className="border-t border-[#1A365D]/10 bg-[#F4F8FC] text-[#1A365D]">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Logo oficial completo a color */}
          <div className="md:col-span-4">
            <img
              src="/assets/cares-logo-color.png"
              alt="CARES Clínica Dental"
              className="h-24 w-auto object-contain"
            />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-[#1A365D]/70">
              Odontología estética, implantología digital, ortodoncia y cuidado infantil con los más
              altos estándares clínicos y atención personalizada.
            </p>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-display text-sm font-bold tracking-wide text-[#0B4A5A] uppercase">
              Clínica
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#1A365D]/75">
              {(
                [
                  ['inicio', 'Inicio'],
                  ['nosotros', 'Nosotros'],
                  ['servicios', 'Servicios'],
                  ['contacto', 'Contacto'],
                ] as [NavSectionId, string][]
              ).map(([id, label]) => (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(id)}
                    className="cursor-pointer transition-colors hover:text-[#5B9BD5]"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-bold tracking-wide text-[#0B4A5A] uppercase">
              Servicios
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#1A365D]/75">
              {DENTAL_SERVICES.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(service.id)}
                    className="cursor-pointer transition-colors hover:text-[#5B9BD5]"
                  >
                    {service.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-bold tracking-wide text-[#0B4A5A] uppercase">
              Citas
            </h3>
            <p className="mt-4 text-sm text-[#1A365D]/75">{CLINIC_INFO.address}</p>
            <p className="mt-1.5 text-sm font-semibold text-[#1A365D]">
              {CLINIC_INFO.phoneDisplay}
            </p>
            <p className="mt-1 text-sm text-[#1A365D]/70">{CLINIC_INFO.email}</p>
            <button
              type="button"
              onClick={onOpenAppointment}
              className="mt-5 inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#1A365D] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0B4A5A]"
            >
              <span>Agendar cita</span>
              <span className="h-2 w-2 rounded-full bg-[#10B981]" />
            </button>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[#1A365D]/10 pt-8 text-xs text-[#1A365D]/60 sm:flex-row">
          <p>© {new Date().getFullYear()} CARES Clínica Dental. Todos los derechos reservados.</p>
          <p>Estética Dental • Implantes • Ortodoncia • Odontopediatría</p>
        </div>
      </div>
    </footer>
  )
}
