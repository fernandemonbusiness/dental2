import { useEffect, useState } from 'react'
import { CheckCircle2, PhoneCall, X } from 'lucide-react'
import { CALL_WINDOWS, DENTAL_SERVICES } from '../data/clinicData'
import type { CallRequestSubmission } from '../types/clinic'

interface CallModalProps {
  open: boolean
  onClose: () => void
}

const CALL_STORAGE_KEY = 'cares_call_requests_v1'

export function CallModal({ open, onClose }: CallModalProps) {
  const [fullName, setFullName] = useState('')
  const [phone, setPhone] = useState('')
  const [preferredWindow, setPreferredWindow] = useState(CALL_WINDOWS[0])
  const [topic, setTopic] = useState(DENTAL_SERVICES[0].name)
  const [submitted, setSubmitted] = useState<CallRequestSubmission | null>(null)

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

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    if (!fullName.trim() || !phone.trim()) return
    const record: CallRequestSubmission = {
      id: `CALL-${Math.floor(1000 + Math.random() * 9000)}`,
      fullName: fullName.trim(),
      phone: phone.trim(),
      preferredWindow,
      topic,
      createdAt: new Date().toISOString(),
    }
    try {
      const existing = JSON.parse(localStorage.getItem(CALL_STORAGE_KEY) ?? '[]') as CallRequestSubmission[]
      localStorage.setItem(CALL_STORAGE_KEY, JSON.stringify([record, ...existing].slice(0, 20)))
    } catch {
      // Ignorar si localStorage no está disponible
    }
    setSubmitted(record)
  }

  const handleClose = () => {
    setSubmitted(null)
    setFullName('')
    setPhone('')
    onClose()
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="call-modal-title"
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#1A365D]/55 p-4 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose()
      }}
    >
      <div className="animate-fade-up relative w-full max-w-md rounded-[2rem] bg-white p-7 shadow-[0_32px_90px_rgba(26,54,93,0.35)] sm:p-8">
        <button
          type="button"
          onClick={handleClose}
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
              id="call-modal-title"
              className="font-display mt-5 text-2xl font-extrabold text-[#1A365D]"
            >
              Te llamaremos pronto
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#1A365D]/72">
              Gracias, <strong>{submitted.fullName}</strong>. Una asesora de CARES Clínica Dental te
              contactará al <strong>{submitted.phone}</strong> en la franja:{' '}
              {submitted.preferredWindow.toLowerCase()}.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-7 w-full cursor-pointer rounded-full bg-[#1A365D] py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#0B4A5A]"
            >
              Entendido
            </button>
          </div>
        ) : (
          <>
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#5B9BD5]/15 text-[#0B4A5A]">
              <PhoneCall className="h-6 w-6" />
            </div>
            <h2
              id="call-modal-title"
              className="font-display mt-4 text-2xl font-extrabold tracking-tight text-[#1A365D]"
            >
              Agendar llamada
            </h2>
            <p className="mt-1.5 text-sm text-[#1A365D]/70">
              Déjanos tus datos y un especialista te orientará sin compromiso sobre tu tratamiento.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="call-name"
                  className="mb-1.5 block text-xs font-semibold tracking-wide text-[#1A365D]/80 uppercase"
                >
                  Nombre
                </label>
                <input
                  id="call-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Tu nombre"
                  className="w-full rounded-xl border border-slate-200 bg-[#F8FBFF] px-4 py-2.5 text-sm text-[#1A365D] outline-none focus:border-[#5B9BD5] focus:bg-white"
                />
              </div>

              <div>
                <label
                  htmlFor="call-phone"
                  className="mb-1.5 block text-xs font-semibold tracking-wide text-[#1A365D]/80 uppercase"
                >
                  Teléfono
                </label>
                <input
                  id="call-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 (555) 000-0000"
                  className="w-full rounded-xl border border-slate-200 bg-[#F8FBFF] px-4 py-2.5 text-sm text-[#1A365D] outline-none focus:border-[#5B9BD5] focus:bg-white"
                />
              </div>

              <div>
                <label
                  htmlFor="call-topic"
                  className="mb-1.5 block text-xs font-semibold tracking-wide text-[#1A365D]/80 uppercase"
                >
                  Motivo de consulta
                </label>
                <select
                  id="call-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-[#F8FBFF] px-4 py-2.5 text-sm text-[#1A365D] outline-none focus:border-[#5B9BD5] focus:bg-white"
                >
                  {DENTAL_SERVICES.map((service) => (
                    <option key={service.id} value={service.name}>
                      {service.name}
                    </option>
                  ))}
                  <option value="Urgencia o consulta general">Urgencia o consulta general</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="call-window"
                  className="mb-1.5 block text-xs font-semibold tracking-wide text-[#1A365D]/80 uppercase"
                >
                  ¿Cuándo prefieres la llamada?
                </label>
                <select
                  id="call-window"
                  value={preferredWindow}
                  onChange={(e) => setPreferredWindow(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-[#F8FBFF] px-4 py-2.5 text-sm text-[#1A365D] outline-none focus:border-[#5B9BD5] focus:bg-white"
                >
                  {CALL_WINDOWS.map((windowLabel) => (
                    <option key={windowLabel} value={windowLabel}>
                      {windowLabel}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="w-full cursor-pointer rounded-full bg-[#1A365D] py-3.5 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-[#0B4A5A]"
              >
                Solicitar llamada gratuita
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}
