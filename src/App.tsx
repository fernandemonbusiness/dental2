import { useCallback, useEffect, useState } from 'react'
import { AboutSection } from './components/AboutSection'
import { AppointmentModal } from './components/AppointmentModal'
import { CallModal } from './components/CallModal'
import { ContactSection } from './components/ContactSection'
import { Footer } from './components/Footer'
import { HeroSection } from './components/HeroSection'
import { Navbar } from './components/Navbar'
import { ServicesSection } from './components/ServicesSection'
import type { NavSectionId, ServiceId } from './types/clinic'

const SECTION_IDS: NavSectionId[] = ['inicio', 'nosotros', 'servicios', 'contacto']

export function App() {
  const [activeSection, setActiveSection] = useState<NavSectionId>('inicio')
  const [selectedServiceId, setSelectedServiceId] = useState<ServiceId>('implantes')
  const [appointmentOpen, setAppointmentOpen] = useState(false)
  const [appointmentServiceId, setAppointmentServiceId] = useState<ServiceId>('implantes')
  const [callModalOpen, setCallModalOpen] = useState(false)

  // Detectar sección visible al hacer scroll para mantener la píldora activa del navbar
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target.id) {
          const id = visible[0].target.id as NavSectionId
          if (SECTION_IDS.includes(id)) {
            setActiveSection(id)
          }
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: [0.1, 0.35, 0.6] },
    )

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const scrollToSection = useCallback((sectionId: NavSectionId) => {
    setActiveSection(sectionId)
    const target = document.getElementById(sectionId)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [])

  const handleSelectServiceFromNav = useCallback(
    (serviceId: ServiceId) => {
      setSelectedServiceId(serviceId)
      scrollToSection('servicios')
    },
    [scrollToSection],
  )

  const handleOpenAppointment = useCallback(
    (serviceId?: ServiceId) => {
      setAppointmentServiceId(serviceId ?? selectedServiceId)
      setAppointmentOpen(true)
    },
    [selectedServiceId],
  )

  return (
    <div className="min-h-screen bg-white text-[#1A365D]">
      <Navbar
        activeSection={activeSection}
        onNavigate={scrollToSection}
        onSelectService={handleSelectServiceFromNav}
        onOpenCallModal={() => setCallModalOpen(true)}
        onOpenAppointment={handleOpenAppointment}
      />

      <main>
        <HeroSection
          onBookAppointment={() => handleOpenAppointment('implantes')}
          onGoToDirections={() => scrollToSection('contacto')}
          onScrollDown={() => scrollToSection('nosotros')}
        />

        <AboutSection />

        <ServicesSection
          selectedServiceId={selectedServiceId}
          onSelectService={setSelectedServiceId}
          onBookService={(serviceId) => handleOpenAppointment(serviceId)}
        />

        <ContactSection
          onBookAppointment={() => handleOpenAppointment()}
          onOpenCallModal={() => setCallModalOpen(true)}
        />
      </main>

      <Footer
        onNavigate={scrollToSection}
        onSelectService={handleSelectServiceFromNav}
        onOpenAppointment={() => handleOpenAppointment()}
      />

      <AppointmentModal
        open={appointmentOpen}
        initialServiceId={appointmentServiceId}
        onClose={() => setAppointmentOpen(false)}
      />

      <CallModal open={callModalOpen} onClose={() => setCallModalOpen(false)} />
    </div>
  )
}

export default App
