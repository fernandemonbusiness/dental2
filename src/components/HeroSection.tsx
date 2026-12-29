import { RotatingStamp } from './RotatingStamp'

interface HeroSectionProps {
  onBookAppointment: () => void
  onGoToDirections: () => void
  onScrollDown: () => void
}

export function HeroSection({
  onBookAppointment,
  onGoToDirections,
  onScrollDown,
}: HeroSectionProps) {
  return (
    <section
      id="inicio"
      className="bg-architectural-grid relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden text-white"
    >
      {/* Brillo ambiental muy sutil para dar profundidad sin perder el #5B9BD5 plano */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_55%,rgba(255,255,255,0.10),transparent_48%)]"
      />

      {/* Contenido principal del hero */}
      <div className="pointer-events-none relative z-30 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-5 pb-12 pt-28 sm:px-8 lg:px-12 lg:pb-16 lg:pt-28">
        <div className="pointer-events-auto max-w-[660px] lg:max-w-[680px]">
          {/* Línea horizontal blanca + titular masivo */}
          <h1 className="font-display text-[clamp(2.65rem,6vw,5.4rem)] font-extrabold uppercase leading-[0.94] tracking-[-0.035em] text-white">
            <span className="flex items-center gap-4 sm:gap-5">
              <span
                aria-hidden="true"
                className="inline-block h-[4px] w-10 shrink-0 rounded-full bg-white sm:h-[5px] sm:w-14 md:w-16"
              />
              <span>ODONTOLOGÍA</span>
            </span>
            <span className="mt-1 block">DE EXCELENCIA</span>
          </h1>

          {/* Párrafo descriptivo limpio y legible */}
          <p className="mt-6 max-w-[490px] text-base font-normal leading-relaxed text-white/92 sm:mt-7 sm:text-lg">
            La clínica de confianza para el cuidado integral de tu sonrisa. Combinamos tecnología
            digital avanzada con especialistas expertos para priorizar tu salud y estética bucal.
          </p>

          {/* Botón cápsula blanco ancho con punto verde esmeralda #10B981 */}
          <div className="mt-8 sm:mt-10">
            <button
              type="button"
              onClick={onBookAppointment}
              className="group inline-flex min-w-[260px] cursor-pointer items-center justify-between gap-8 rounded-full bg-white px-7 py-4 text-base font-semibold text-[#1A365D] shadow-[0_18px_40px_rgba(26,54,93,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#F8FAFC] hover:shadow-[0_22px_48px_rgba(26,54,93,0.24)] focus:outline-none focus-visible:ring-4 focus-visible:ring-white/70 sm:min-w-[300px] sm:px-8 sm:py-[18px]"
            >
              <span>Agendar cita</span>
              <span
                aria-hidden="true"
                className="animate-status-pulse h-3 w-3 shrink-0 rounded-full bg-[#10B981] transition-transform duration-300 group-hover:scale-110"
              />
            </button>
          </div>
        </div>
      </div>

      {/* Escultura 3D hiperrealista de corona cerámica + implante de titanio (esquina inferior derecha)
          con el sello amarillo #FCD34D anclado exactamente a la base inferior izquierda del diente */}
      <div className="pointer-events-none relative z-10 mt-auto flex justify-end lg:absolute lg:inset-y-0 lg:right-0 lg:items-end">
        <div className="relative flex items-end justify-end">
          <img
            src="/assets/hero-implant-3d.png"
            alt="Escultura 3D de corona dental de cerámica translúcida sobre implante de titanio pulido"
            className="h-[340px] w-auto max-w-none translate-x-6 select-none object-contain object-bottom drop-shadow-[0_32px_60px_rgba(26,54,93,0.28)] sm:h-[460px] sm:translate-x-4 lg:h-[90vh] lg:max-h-[860px] lg:translate-x-[6%] lg:translate-y-[3%]"
          />

          {/* Sello circular amarillo #FCD34D superpuesto en la base inferior izquierda del implante */}
          <div className="pointer-events-auto absolute bottom-[11%] left-[26%] z-30 sm:bottom-[12%] sm:left-[30%] lg:bottom-[13%] lg:left-[41%]">
            <RotatingStamp onClick={onGoToDirections} />
          </div>
        </div>
      </div>

      {/* Indicador discreto inferior izquierdo "— W" */}
      <div className="absolute bottom-6 left-5 z-30 sm:bottom-8 sm:left-8 lg:bottom-9 lg:left-12">
        <button
          type="button"
          onClick={onScrollDown}
          aria-label="Desplazarse a la sección Nosotros"
          className="group flex cursor-pointer items-center gap-3 text-xs font-semibold tracking-[0.18em] text-white/90 transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-md"
        >
          <span className="inline-block h-[1.5px] w-8 bg-white/85 transition-all duration-300 group-hover:w-12" />
          <span>W</span>
        </button>
      </div>
    </section>
  )
}
