export type NavSectionId = 'inicio' | 'nosotros' | 'servicios' | 'contacto'

export type ServiceId = 'estetica' | 'implantes' | 'ortodoncia' | 'odontopediatria'

export interface DentalService {
  id: ServiceId
  name: string
  shortLabel: string
  tagline: string
  description: string
  duration: string
  technology: string
  highlights: string[]
  icon: 'sparkles' | 'shield' | 'smile' | 'heart'
}

export interface Specialist {
  id: string
  name: string
  role: string
  specialty: string
  credentials: string
  initials: string
}

export interface ClinicStat {
  value: string
  label: string
}

export interface AppointmentSubmission {
  id: string
  fullName: string
  phone: string
  email: string
  serviceId: ServiceId
  preferredDate: string
  timeSlot: string
  notes: string
  createdAt: string
}

export interface CallRequestSubmission {
  id: string
  fullName: string
  phone: string
  preferredWindow: string
  topic: string
  createdAt: string
}
