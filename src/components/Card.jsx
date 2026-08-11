const cx = (...classes) => classes.filter(Boolean).join(' ')

export function Card({ children, className }) {
  return (
    <section
      className={cx(
        'rounded-lg border border-zinc-200 bg-white shadow-[0_1px_2px_rgba(17,17,17,.06)]',
        className,
      )}
    >
      {children}
    </section>
  )
}
