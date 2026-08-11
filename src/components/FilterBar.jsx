import { Search } from 'lucide-react'

const optionsByType = {
  goals: [
    ['all', 'All statuses'],
    ['on_track', 'On track'],
    ['at_risk', 'At risk'],
    ['off_track', 'Off track'],
    ['completed', 'Completed'],
  ],
  tasks: [
    ['all', 'All statuses'],
    ['OPEN', 'Not started'],
    ['IN_PROGRESS', 'In progress'],
    ['DONE', 'Completed'],
    ['SKIPPED', 'Skipped'],
  ],
}

export function FilterBar({ search, setSearch, status, setStatus, type }) {
  const options = optionsByType[type] ?? optionsByType.tasks

  return (
    <div className="mb-4 flex flex-wrap items-center gap-2">
      <label className="flex h-9 min-w-48 max-w-80 flex-1 items-center gap-2 rounded-md border border-zinc-300 px-3">
        <Search size={15} className="text-zinc-500" aria-hidden="true" />
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder={`Search ${type}`}
          className="w-full border-0 bg-transparent text-[13px] outline-none"
        />
      </label>
      <select
        value={status}
        onChange={(event) => setStatus(event.target.value)}
        aria-label={`Filter ${type} by status`}
        className="h-9 rounded-md border border-zinc-300 bg-white px-3 text-[13px] font-medium outline-none"
      >
        {options.map(([value, label]) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>
    </div>
  )
}
