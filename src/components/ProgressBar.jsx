const clamp = (value) => Math.min(100, Math.max(0, Number(value) || 0))

export function ProgressBar({ value, thin = false }) {
  const progress = clamp(value)

  return (
    <div className="flex items-center gap-2.5">
      <div
        className={`w-full overflow-hidden rounded-full bg-zinc-200 ${
          thin ? 'h-1' : 'h-1.5'
        }`}
        role="progressbar"
        aria-label="Progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progress}
      >
        <div
          className="h-full rounded-full bg-zinc-950 transition-all"
          style={{ width: `${progress}%` }}
        />
      </div>
      <span className="w-9 shrink-0 text-right text-xs font-bold tabular-nums">
        {progress}%
      </span>
    </div>
  )
}
