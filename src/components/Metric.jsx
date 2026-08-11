import { Card } from './Card'

export function Metric({ icon: Icon, label, value, subtitle }) {
  return (
    <Card className="p-4">
      <div className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold tracking-[.06em] text-zinc-500 uppercase">
        <Icon size={13} aria-hidden="true" />
        {label}
      </div>
      <div className="font-display text-[26px] font-extrabold tracking-tight tabular-nums">
        {value}
      </div>
      <p className="mt-1 text-xs text-zinc-500">{subtitle}</p>
    </Card>
  )
}
