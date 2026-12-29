interface RotatingStampProps {
  onClick: () => void
  label?: string
}

export function RotatingStamp({
  onClick,
  label = 'VISITA NUESTRA CLÍNICA • CÓMO LLEGAR • ',
}: RotatingStampProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Ir a la ubicación y cómo llegar a CARES Clínica Dental"
      className="group relative flex h-28 w-28 cursor-pointer items-center justify-center rounded-full bg-[#FCD34D] text-[#111827] shadow-[0_18px_40px_rgba(26,54,93,0.28)] transition-all duration-300 hover:scale-105 hover:bg-[#FFD54F] focus:outline-none focus-visible:ring-4 focus-visible:ring-white/80 sm:h-32 sm:w-32 md:h-36 md:w-36"
    >
      {/* Texto circular rotativo */}
      <svg
        viewBox="0 0 160 160"
        className="animate-slow-spin h-full w-full p-2"
        aria-hidden="true"
      >
        <defs>
          <path
            id="cares-stamp-circle"
            d="M 80, 80 m -56, 0 a 56,56 0 1,1 112,0 a 56,56 0 1,1 -112,0"
          />
        </defs>
        <text
          fill="#111827"
          fontSize="11.4"
          fontWeight="700"
          letterSpacing="2.35"
          className="font-display uppercase"
        >
          <textPath href="#cares-stamp-circle" startOffset="0%">
            {label}
          </textPath>
        </text>
      </svg>

      {/* Flecha diagonal fija en el centro */}
      <span
        className="pointer-events-none absolute inset-0 flex items-center justify-center text-3xl font-semibold text-[#111827] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:text-4xl"
        aria-hidden="true"
      >
        ↗
      </span>
    </button>
  )
}
