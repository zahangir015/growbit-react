import { X } from 'lucide-react'
import { IconButton } from '../Button'

const cx = (...classes) => classes.filter(Boolean).join(' ')

export const modalInputClass =
  'h-10 w-full rounded-md border border-zinc-300 bg-white px-3 text-[13px] outline-none transition focus:border-zinc-950 focus:ring-1 focus:ring-zinc-950'

export function ModalShell({
  title,
  onClose,
  children,
  footer,
  wide = false,
}) {
  return (
    <div
      className="fixed inset-0 z-[70] grid place-items-center bg-black/25 p-4 backdrop-blur-[1px]"
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={cx(
          'max-h-[90vh] w-full overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-2xl',
          wide ? 'max-w-xl' : 'max-w-md',
        )}
      >
        <div className="flex items-center justify-between border-b border-zinc-200 px-6 py-4">
          <h2 className="font-display text-[15px] font-bold">{title}</h2>
          <IconButton label="Close" onClick={onClose}>
            <X size={17} />
          </IconButton>
        </div>
        <div className="max-h-[68vh] overflow-y-auto p-6">{children}</div>
        {footer && (
          <div className="flex justify-end gap-2 border-t border-zinc-200 px-6 py-4">
            {footer}
          </div>
        )}
      </div>
    </div>
  )
}

export function ModalField({ label, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold">{label}</span>
      {children}
    </label>
  )
}
