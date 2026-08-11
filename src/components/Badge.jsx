import {
  CheckCircle2,
  Circle,
  SkipForward,
} from 'lucide-react'
import { STATUS_LABELS, GOAL_STATUS_LABELS } from '../status'

const cx = (...classes) => classes.filter(Boolean).join(' ')

export function Badge({ children, strong = false, dashed = false }) {
  return (
    <span
      className={cx(
        'inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap',
        strong ? 'border-zinc-950 bg-zinc-950 text-white' : 'border-zinc-300 text-zinc-600',
        dashed && 'border-dashed text-zinc-400 line-through',
      )}
    >
      {children}
    </span>
  )
}

export function StatusBadge({ status, goal = false }) {
  const label = goal ? GOAL_STATUS_LABELS[status] : STATUS_LABELS[status]
  const complete = goal ? status === 'completed' : status === 'DONE'
  const skipped = status === 'SKIPPED'
  return (
    <Badge strong={complete} dashed={skipped}>
      {complete ? <CheckCircle2 size={12} /> : skipped ? <SkipForward size={12} /> : <Circle size={10} />}
      {label}
    </Badge>
  )
}