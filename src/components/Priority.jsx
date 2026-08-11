import { Flag } from 'lucide-react'

const colorByPriority = {
  high: 'text-zinc-950',
  medium: 'text-zinc-600',
  low: 'text-zinc-400',
}

export function Priority({ value }) {
  const normalizedValue = value?.toLowerCase() || 'low'

  return (
    <span
      className={`inline-flex items-center gap-1 text-[11px] font-semibold capitalize ${
        colorByPriority[normalizedValue] ?? colorByPriority.low
      }`}
    >
      <Flag
        size={12}
        fill={normalizedValue === 'high' ? 'currentColor' : 'none'}
      />
      {normalizedValue}
    </span>
  )
}
