import { ChevronRight } from 'lucide-react'

export function PageHeader({ title, subtitle, action }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="font-display text-[26px] font-bold tracking-tight">{title}</h1>
        <p className="mt-1 text-sm text-zinc-500">{subtitle}</p>
      </div>
      {action}
    </div>
  )
}

export function SectionHeader({ title, action, onAction }) {
  return (
    <div className="mb-4 flex items-center justify-between">
      <h2 className="font-display text-[15px] font-bold">{title}</h2>
      {action && (
        <button type="button" onClick={onAction} className="flex items-center gap-1 text-xs font-semibold text-zinc-500 hover:text-zinc-950">
          {action} <ChevronRight size={12} />
        </button>
      )}
    </div>
  )
}