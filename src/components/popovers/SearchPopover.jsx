import { useState } from 'react'
import { Search, X } from 'lucide-react'
import { IconButton } from '../Button'

export function SearchPopover({ goals, tasks, onClose, onSelect }) {
  const [query, setQuery] = useState('')
  const normalizedQuery = query.trim().toLowerCase()
  const results = normalizedQuery
    ? [
        ...goals.map((item) => ({ ...item, type: 'Goal' })),
        ...tasks.map((item) => ({ ...item, type: 'Task' })),
      ]
        .filter((item) => item.title.toLowerCase().includes(normalizedQuery))
        .slice(0, 8)
    : []

  return (
    <div className="absolute top-14 right-4 z-50 w-[min(420px,calc(100vw-32px))] rounded-lg border border-zinc-200 bg-white p-4 shadow-xl">
      <label className="flex h-10 items-center gap-2 rounded-md border border-zinc-300 px-3">
        <Search size={16} aria-hidden="true" />
        <input
          autoFocus
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="w-full text-sm outline-none"
          placeholder="Search goals and tasks…"
        />
        <IconButton className="size-7" label="Close search" onClick={onClose}>
          <X size={14} />
        </IconButton>
      </label>
      <div className="mt-2 max-h-72 overflow-y-auto">
        {!normalizedQuery && (
          <p className="p-2 text-xs text-zinc-500">
            Search across goals and tasks
          </p>
        )}
        {results.map((item) => (
          <button
            key={`${item.type}-${item.id}`}
            type="button"
            onClick={() => onSelect(item)}
            className="flex w-full items-center justify-between rounded-md px-2 py-2.5 text-left text-[13px] hover:bg-zinc-100"
          >
            <span className="font-medium">{item.title}</span>
            <span className="text-[11px] text-zinc-500">{item.type}</span>
          </button>
        ))}
        {normalizedQuery && results.length === 0 && (
          <p className="p-2 text-xs text-zinc-500">No matching goals or tasks</p>
        )}
      </div>
    </div>
  )
}
