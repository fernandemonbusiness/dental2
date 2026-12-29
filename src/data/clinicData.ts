import type { ClinicStat, DentalService, Specialist } from '../types/clinic'

export const CLINIC_INFO = {
  brandName: 'CARES',
  brandSubtitle: 'CLÍNICA DENTAL',
  tagline: 'Odontología de excelencia',
  city: 'Tu Ciudad',
  address: 'Av. Principal 450, Torre Médica Plaza, Piso 6',
  addressDetail: 'Estacionamiento privado y acceso sin barreras',
  phoneDisplay: '+1 (555) 234-8900',
  phoneHref: 'tel:+15552348900',
  emergencyDisplay: '+1 (555) 234-8911',
  emergencyHref: 'tel:+15552348911',
  whatsappHref: 'https://wa.me/15552348900?text=Hola%2C%20quisiera%20agendar%20una%20cita%20en%20CARES%20Cl%C3%ADnica%20Dental.',
  email: 'citas@caresclinicadental.com',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=CARES+Clinica+Dental',
  hours: [
    { days: 'Lunes a Viernes', time: '08:30 – 19:30' },
    { days: 'Sábados', time: '09:00 – 14:30' },
    { days: 'Urgencias Dentales', time: 'Atención prioritaria 24h' },
  ],
}

export const CLINIC_STATS: ClinicStat[] = [
  { value: '15+', label: 'Años de experiencia clínica' },
  { value: '4.800+', label: 'Sonrisas rehabilitadas' },
  { value: '98%', label: 'Satisfacción de pacientes' },
  { value: '3D', label: 'Flujo digital CAD/CAM' },
]

export const DENTAL_SERVICES: DentalService[] = [
  {
    id: 'estetica',
    name: 'Estética dental',
    shortLabel: 'Estética dental',
    tagline: 'Diseño digital de sonrisa con acabados naturales.',
    description:
      'Transformamos la armonía de tu sonrisa mediante carillas de porcelana ultrafina, blanqueamiento LED controlado y simulación digital 3D antes de iniciar.',
    duration: '1 a 3 sesiones',
    technology: 'Diseño Digital DSD + Porcelana E.max',
    highlights: [
      'Carillas cerámicas ultrafinas sin desgaste excesivo',
      'Blanqueamiento clínico de mínima sensibilidad',
      'Prueba estética previa en boca (mock-up)',
    ],
    icon: 'sparkles',
  },
  {
    id: 'implantes',
    name: 'Implantes',
    shortLabel: 'Implantes',
    tagline: 'Coronas cerámicas sobre implantes de titanio pulido.',
    description:
      'Recupera la función y estética de tus dientes con cirugía guiada por tomografía 3D, implantes biocompatibles de titanio y coronas de cerámica translúcida.',
    duration: 'Planificación en 45 min',
    technology: 'Tomografía CBCT + Cirugía Guiada',
    highlights: [
      'Implantes de titanio grado médico de alta integración',
      'Procedimiento preciso y mínimamente invasivo',
      'Coronas de zirconio y cerámica translúcida a medida',
    ],
    icon: 'shield',
  },
  {
    id: 'ortodoncia',
    name: 'Ortodoncia',
    shortLabel: 'Ortodoncia',
    tagline: 'Alineadores invisibles y ortodoncia de precisión.',
    description:
      'Alineamos tu mordida y sonrisa con comodidad y discreción usando alineadores transparentes escaneados digitalmente o brackets estéticos de autoligado.',
    duration: '6 a 18 meses',
    technology: 'Escáner Intraoral 3D sin moldes',
    highlights: [
      'Alineadores transparentes removibles e higiénicos',
      'Visualización previa del movimiento dental',
      'Controles ágiles con seguimiento personalizado',
    ],
    icon: 'smile',
  },
  {
    id: 'odontopediatria',
    name: 'Odontopediatría',
    shortLabel: 'Odontopediatría',
    tagline: 'Cuidado cálido y preventivo para niños y jóvenes.',
    description:
      'Creamos una primera experiencia dental positiva, libre de miedo y enfocada en la prevención, educación en higiene y desarrollo saludable de la sonrisa.',
    duration: '30 a 45 min',
    technology: 'Atención lúdica + Radiografía baja dosis',
    highlights: [
      'Ambiente amigable adaptado para pacientes infantiles',
      'Sellantes preventivos y control de caries temprano',
      'Acompañamiento cercano para padres en cada etapa',
    ],
    icon: 'heart',
  },
]

export const SPECIALISTS: Specialist[] = [
  {
    id: 'dra-valeria',
    name: 'Dra. Valeria Mendoza',
    role: 'Directora Clínica',
    specialty: 'Estética Dental y Rehabilitación Oral',
    credentials: 'Especialista en porcelana biomimética y diseño de sonrisa digital.',
    initials: 'VM',
  },
  {
    id: 'dr-andres',
    name: 'Dr. Andrés Salazar',
    role: 'Implantología',
    specialty: 'Implantes y Cirugía Guiada 3D',
    credentials: 'Más de 1.200 implantes de titanio colocados con planificación CBCT.',
    initials: 'AS',
  },
  {
    id: 'dra-camila',
    name: 'Dra. Camila Herrera',
    role: 'Ortodoncia & Infantil',
    specialty: 'Alineadores Digitales y Odontopediatría',
    credentials: 'Enfoque preventivo y atención delicada para todas las edades.',
    initials: 'CH',
  },
]

export const TIME_SLOTS = ['09:00', '10:30', '12:00', '15:00', '16:30', '18:00']

export const CALL_WINDOWS = [
  'Lo antes posible (siguiente hora)',
  'Mañana (08:30 – 12:30)',
  'Tarde (14:00 – 19:00)',
]
