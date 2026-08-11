const cx = (...classes) => classes.filter(Boolean).join(' ')

export function IconButton({ label, children, className, ...props }) {
  return (
    <button
      type="button"
      aria-label={label}
      className={cx('grid size-9 place-items-center rounded-full text-zinc-700 transition hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950', className)}
      {...props}
    >
      {children}
    </button>
  )
}

export function Button({ children, primary = false, danger = false, className, ...props }) {
  return (
    <button
      type="button"
      className={cx(
        'inline-flex h-9 items-center justify-center gap-2 rounded-md border px-4 text-[13px] font-semibold transition active:scale-[.98] disabled:pointer-events-none disabled:opacity-40',
        primary
          ? 'border-zinc-950 bg-zinc-950 text-white hover:bg-black/85'
          : danger
            ? 'border-zinc-300 bg-white hover:border-zinc-950 hover:bg-zinc-950 hover:text-white'
            : 'border-zinc-300 bg-white hover:border-zinc-500 hover:bg-zinc-50',
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}

