import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Menu, X } from 'lucide-react'
import { CLINIC_INFO, DENTAL_SERVICES } from '../data/clinicData'
import type { NavSectionId, ServiceId } from '../types/clinic'

interface NavbarProps {
  activeSection: NavSectionId
  onNavigate: (section: NavSectionId) => void
  onSelectService: (serviceId: ServiceId) => void
  onOpenCallModal: () => void
  onOpenAppointment: (serviceId?: ServiceId) => void
}

const NAV_ITEMS: { id: NavSectionId; label: string; hasDropdown?: boolean }[] = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'nosotros', label: 'Nosotros' },
  { id: 'servicios', label: 'Servicios', hasDropdown: true },
  { id: 'contacto', label: 'Contacto' },
]

export function Navbar({
  activeSection,
  onNavigate,
  onSelectService,
  onOpenCallModal,
  onOpenAppointment,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesOpen(false)
      }
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setServicesOpen(false)
        setMobileOpen(false)
      }
    }
    document.addEventListener('mousedown', onClickOutside)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onClickOutside)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  const handleNavClick = (id: NavSectionId) => {
    setServicesOpen(false)
    setMobileOpen(false)
    onNavigate(id)
  }

  const handleServicePick = (serviceId: ServiceId) => {
    setServicesOpen(false)
    setMobileOpen(false)
    onSelectService(serviceId)
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#5B9BD5]/92 shadow-[0_8px_30px_rgba(26,54,93,0.16)] backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:h-24 lg:px-12">
        {/* Logotipo oficial CARES Clínica Dental (versión blanca para fondo cerúleo) */}
        <a
          href="#inicio"
          onClick={(e) => {
            e.preventDefault()
            handleNavClick('inicio')
          }}
          className="group flex shrink-0 items-center gap-2.5 rounded-xl px-1.5 py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#5B9BD5]"
          aria-label="CARES Clínica Dental — Inicio"
        >
          <img
            src="/assets/cares-mark-white.png"
            alt="Logo CARES Clínica Dental"
            className="h-9 w-auto object-contain transition-transform duration-300 group-hover:scale-105 sm:h-10"
          />
          <div className="flex flex-col leading-none">
            <span className="font-display text-lg font-extrabold tracking-tight text-white sm:text-xl">
              {CLINIC_INFO.brandName}
              <sup className="ml-0.5 text-[10px] font-semibold opacity-90">®</sup>
            </span>
            <span className="mt-0.5 text-[9.5px] font-semibold tracking-[0.22em] text-white/85 uppercase">
              {CLINIC_INFO.brandSubtitle}
            </span>
          </div>
        </a>

        {/* Navegación central en píldoras */}
        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-1 rounded-full border border-white/25 bg-white/15 p-1.5 backdrop-blur-md lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id
            if (item.hasDropdown) {
              return (
                <div
                  key={item.id}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <button
                    type="button"
                    aria-expanded={servicesOpen}
                    aria-haspopup="menu"
                    onClick={() => setServicesOpen((prev) => !prev)}
                    className={`flex cursor-pointer items-center gap-1.5 rounded-full px-5 py-2 text-sm font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                      isActive
                        ? 'bg-white font-semibold text-[#1A365D] shadow-sm'
                        : 'text-white hover:bg-white/18'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        servicesOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {servicesOpen && (
                    <div
                      role="menu"
                      aria-label="Submenú de servicios"
                      className="animate-fade-up absolute left-1/2 top-full w-[22rem] -translate-x-1/2 pt-3"
                    >
                      <div className="overflow-hidden rounded-2xl border border-[#1A365D]/10 bg-white p-2 shadow-[0_24px_60px_rgba(26,54,93,0.22)]">
                        <p className="px-3.5 pb-1.5 pt-2 text-[11px] font-semibold tracking-[0.14em] text-[#5B9BD5] uppercase">
                          Tratamientos
                        </p>
                        {DENTAL_SERVICES.map((service) => (
                          <button
                            key={service.id}
                            role="menuitem"
                            type="button"
                            onClick={() => handleServicePick(service.id)}
                            className="flex w-full cursor-pointer flex-col items-start rounded-xl px-3.5 py-2.5 text-left transition-colors hover:bg-[#5B9BD5]/10 focus:bg-[#5B9BD5]/10 focus:outline-none"
                          >
                            <span className="text-sm font-semibold text-[#1A365D]">
                              {service.name}
                            </span>
                            <span className="mt-0.5 text-xs leading-snug text-[#1A365D]/65">
                              {service.tagline}
                            </span>
                          </button>
                        ))}
                        <div className="mt-1 border-t border-slate-100 px-2 pb-1 pt-2">
                          <button
                            type="button"
                            onClick={() => handleNavClick('servicios')}
                            className="w-full cursor-pointer rounded-xl px-3 py-2 text-center text-xs font-semibold text-[#0B4A5A] transition-colors hover:bg-[#2BB5B0]/12"
                          >
                            Ver todos los tratamientos →
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )
            }

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`cursor-pointer rounded-full px-5 py-2 text-sm font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                  isActive
                    ? 'bg-white font-semibold text-[#1A365D] shadow-sm'
                    : 'text-white hover:bg-white/18'
                }`}
              >
                {item.label}
              </button>
            )
          })}
        </nav>

        {/* CTA derecho */}
        <div className="hidden items-center gap-3 lg:flex">
          <button
            type="button"
            onClick={onOpenCallModal}
            className="cursor-pointer rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-[#1A365D] shadow-[0_8px_24px_rgba(26,54,93,0.14)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F8FAFC] hover:shadow-[0_12px_28px_rgba(26,54,93,0.2)] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#5B9BD5]"
          >
            Agendar llamada
          </button>
        </div>

        {/* Botón menú móvil */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
          className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/30 bg-white/15 text-white backdrop-blur-md transition-colors hover:bg-white/25 lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Drawer móvil */}
      {mobileOpen && (
        <div className="animate-fade-up border-t border-white/20 bg-[#4A8BC7]/98 px-5 pb-6 pt-4 shadow-2xl backdrop-blur-lg lg:hidden">
          <nav aria-label="Navegación móvil" className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id
              if (item.hasDropdown) {
                return (
                  <div key={item.id} className="rounded-2xl bg-white/10">
                    <button
                      type="button"
                      onClick={() => setMobileServicesOpen((prev) => !prev)}
                      className="flex w-full cursor-pointer items-center justify-between rounded-2xl px-4 py-3 text-left text-base font-semibold text-white"
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${
                          mobileServicesOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {mobileServicesOpen && (
                      <div className="flex flex-col gap-1 px-3 pb-3">
                        {DENTAL_SERVICES.map((service) => (
                          <button
                            key={service.id}
                            type="button"
                            onClick={() => handleServicePick(service.id)}
                            className="cursor-pointer rounded-xl px-3 py-2 text-left text-sm font-medium text-white/90 hover:bg-white/15"
                          >
                            {service.name}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )
              }
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`cursor-pointer rounded-full px-4 py-3 text-left text-base font-semibold transition-colors ${
                    isActive
                      ? 'bg-white text-[#1A365D]'
                      : 'text-white hover:bg-white/15'
                  }`}
                >
                  {item.label}
                </button>
              )
            })}
          </nav>

          <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false)
                onOpenCallModal()
              }}
              className="cursor-pointer rounded-full border border-white/40 bg-white/15 px-5 py-3 text-sm font-semibold text-white"
            >
              Agendar llamada
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false)
                onOpenAppointment()
              }}
              className="flex cursor-pointer items-center justify-center gap-2.5 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#1A365D]"
            >
              <span>Agendar cita</span>
              <span className="h-2.5 w-2.5 rounded-full bg-[#10B981]" />
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
