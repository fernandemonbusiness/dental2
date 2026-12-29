import { useEffect, useState } from 'react'
import { Calendar, CheckCircle2, X } from 'lucide-react'
import { DENTAL_SERVICES, TIME_SLOTS } from '../data/clinicData'
import type { AppointmentSubmission, ServiceId } from '../types/clinic'

interface AppointmentModalProps {
  open: boolean
  initialServiceId: ServiceId
  onClose: () => void
}

const STORAGE_KEY = 'cares_appointments_v1'

export function AppointmentModal({ open, initialServiceId, onClose }: AppointmentModalProps) {
  const [fullName, setFullName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [serviceId, setServiceId] = useState<ServiceId>(initialServiceId)
  const [preferredDate, setPreferredDate] = useState('')
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[0])
  const [notes, setNotes] = useState('')
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState<AppointmentSubmission | null>(null)

  useEffect(() => {
    setServiceId(initialServiceId)
  }, [initialServiceId])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open, onClose])

  if (!open) return null

  const todayIso = new Date().toISOString().split('T')[0]

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    if (!fullName.trim() || !phone.trim() || !preferredDate) {
      setError('Por favor completa tu nombre, teléfono y fecha preferida.')
      return
    }
    setError('')
    const entry: AppointmentSubmission = {
      id: `CARES-${Math.floor(1000 + Math.random() * 9000)}`,
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      serviceId,
      preferredDate,
      timeSlot,
      notes: notes.trim(),
      createdAt: new Date().toISOString(),
    }
    try {
      const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]') as AppointmentSubmission[]
      localStorage.setItem(STORAGE_KEY, JSON.stringify([entry, ...existing].slice(0, 20)))
    } catch {
      // Ignorar si el almacenamiento local no está disponible
    }
    setSubmitted(entry)
  }

  const handleResetAndClose = () => {
    setSubmitted(null)
    setError('')
    setFullName('')
    setPhone('')
    setEmail('')
    setPreferredDate('')
    setNotes('')
    onClose()
  }

  const selectedService = DENTAL_SERVICES.find((s) => s.id === (submitted?.serviceId ?? serviceId))

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="appointment-modal-title"
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#1A365D]/55 p-4 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleResetAndClose()
      }}
    >
      <div className="animate-fade-up relative max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-[2rem] bg-white p-7 shadow-[0_32px_90px_rgba(26,54,93,0.35)] sm:p-9">
        <button
          type="button"
          onClick={handleResetAndClose}
          aria-label="Cerrar ventana"
          className="absolute right-5 top-5 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-slate-100 text-[#1A365D] transition-colors hover:bg-slate-200"
        >
          <X className="h-5 w-5" />
        </button>

        {submitted ? (
          <div className="py-4 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#10B981]/15 text-[#10B981]">
              <CheckCircle2 className="h-9 w-9" />
            </div>
            <h2
              id="appointment-modal-title"
              className="font-display mt-5 text-2xl font-extrabold text-[#1A365D]"
            >
              ¡Solicitud de cita registrada!
            </h2>
            <p className="mt-2 text-sm text-[#1A365D]/70">
              Nuestro equipo de coordinación confirmará tu horario muy pronto.
            </p>

            <div className="mt-6 rounded-2xl border border-[#1A365D]/10 bg-[#F4F8FC] p-5 text-left text-sm">
              <div className="flex justify-between py-1">
                <span className="text-[#1A365D]/65">Código</span>
                <span className="font-bold text-[#0B4A5A]">{submitted.id}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-[#1A365D]/65">Paciente</span>
                <span className="font-semibold text-[#1A365D]">{submitted.fullName}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-[#1A365D]/65">Tratamiento</span>
                <span className="font-semibold text-[#1A365D]">{selectedService?.name}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-[#1A365D]/65">Fecha y hora</span>
                <span className="font-semibold text-[#1A365D]">
                  {submitted.preferredDate} • {submitted.timeSlot}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleResetAndClose}
              className="mt-7 w-full cursor-pointer rounded-full bg-[#1A365D] py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#0B4A5A]"
            >
              Volver a CARES Clínica Dental
            </button>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-3">
              <img
                src="/assets/cares-mark-color.png"
                alt=""
                aria-hidden="true"
                className="h-9 w-auto"
              />
              <div>
                <h2
                  id="appointment-modal-title"
                  className="font-display text-2xl font-extrabold tracking-tight text-[#1A365D]"
                >
                  Agendar cita
                </h2>
                <p className="text-xs font-medium text-[#2BB5B0] uppercase tracking-wider">
                  Valoración personalizada • Respuesta rápida
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {error && (
                <p className="rounded-xl bg-red-50 px-4 py-2.5 text-sm font-medium text-red-700">
                  {error}
                </p>
              )}

              <div>
                <label className="mb-1.5 block text-xs font-semibold tracking-wide text-[#1A365D]/80 uppercase">
                  Tratamiento de interés
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {DENTAL_SERVICES.map((service) => (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => setServiceId(service.id)}
                      className={`cursor-pointer rounded-xl border px-3.5 py-2.5 text-left text-sm font-semibold transition-all ${
                        serviceId === service.id
                          ? 'border-[#5B9BD5] bg-[#5B9BD5]/12 text-[#1A365D]'
                          : 'border-slate-200 bg-white text-[#1A365D]/70 hover:border-slate-300'
                      }`}
                    >
                      {service.shortLabel}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="appt-name"
                    className="mb-1.5 block text-xs font-semibold tracking-wide text-[#1A365D]/80 uppercase"
                  >
                    Nombre completo *
                  </label>
                  <input
                    id="appt-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Ej. María Gómez"
                    className="w-full rounded-xl border border-slate-200 bg-[#F8FBFF] px-4 py-2.5 text-sm text-[#1A365D] outline-none transition-colors focus:border-[#5B9BD5] focus:bg-white"
                  />
                </div>
                <div>
                  <label
                    htmlFor="appt-phone"
                    className="mb-1.5 block text-xs font-semibold tracking-wide text-[#1A365D]/80 uppercase"
                  >
                    Teléfono / WhatsApp *
                  </label>
                  <input
                    id="appt-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 (555) 000-0000"
                    className="w-full rounded-xl border border-slate-200 bg-[#F8FBFF] px-4 py-2.5 text-sm text-[#1A365D] outline-none transition-colors focus:border-[#5B9BD5] focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="appt-email"
                    className="mb-1.5 block text-xs font-semibold tracking-wide text-[#1A365D]/80 uppercase"
                  >
                    Correo electrónico
                  </label>
                  <input
                    id="appt-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="tu@correo.com"
                    className="w-full rounded-xl border border-slate-200 bg-[#F8FBFF] px-4 py-2.5 text-sm text-[#1A365D] outline-none transition-colors focus:border-[#5B9BD5] focus:bg-white"
                  />
                </div>
                <div>
                  <label
                    htmlFor="appt-date"
                    className="mb-1.5 block text-xs font-semibold tracking-wide text-[#1A365D]/80 uppercase"
                  >
                    Fecha preferida *
                  </label>
                  <div className="relative">
                    <input
                      id="appt-date"
                      type="date"
                      min={todayIso}
                      required
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-[#F8FBFF] px-4 py-2.5 text-sm text-[#1A365D] outline-none transition-colors focus:border-[#5B9BD5] focus:bg-white"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#1A365D]/80 uppercase">
                  <Calendar className="h-3.5 w-3.5 text-[#5B9BD5]" />
                  Horario preferido
                </label>
                <div className="flex flex-wrap gap-2">
                  {TIME_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTimeSlot(slot)}
                      className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                        timeSlot === slot
                          ? 'bg-[#1A365D] text-white'
                          : 'bg-slate-100 text-[#1A365D]/75 hover:bg-slate-200'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="appt-notes"
                  className="mb-1.5 block text-xs font-semibold tracking-wide text-[#1A365D]/80 uppercase"
                >
                  Comentarios adicionales (opcional)
                </label>
                <textarea
                  id="appt-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Cuéntanos brevemente tu motivo de consulta..."
                  className="w-full resize-none rounded-xl border border-slate-200 bg-[#F8FBFF] px-4 py-2.5 text-sm text-[#1A365D] outline-none transition-colors focus:border-[#5B9BD5] focus:bg-white"
                />
              </div>

              <button
                type="submit"
                className="flex w-full cursor-pointer items-center justify-between rounded-full bg-[#1A365D] px-7 py-4 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-[#0B4A5A]"
              >
                <span>Confirmar solicitud de cita</span>
                <span className="h-3 w-3 rounded-full bg-[#10B981]" />
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}
