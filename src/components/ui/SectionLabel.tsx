interface SectionLabelProps {
  index: string
  label: string
  accent?: 'neon' | 'blue' | 'violet'
}

const ACCENT_MAP = {
  neon: 'text-[#22ff88] bg-[#22ff88]',
  blue: 'text-[#38bdf8] bg-[#38bdf8]',
  violet: 'text-[#a78bfa] bg-[#8b5cf6]',
}

export function SectionLabel({ index, label, accent = 'neon' }: SectionLabelProps) {
  const [textColor, barColor] = ACCENT_MAP[accent].split(' ')
  return (
    <div className="mb-5 flex items-center gap-3">
      <span className={`h-[1.5px] w-7 rounded-full ${barColor}`} />
      <span className={`font-mono-tech text-[11px] font-medium uppercase tracking-[0.26em] ${textColor}`}>
        {index} / {label}
      </span>
    </div>
  )
}
