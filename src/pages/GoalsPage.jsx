import { useState } from 'react'
import { Plus } from 'lucide-react'
import { StatusBadge } from '../components/Badge'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { FilterBar } from '../components/FilterBar'
import { PageHeader } from '../components/Header'
import { Priority } from '../components/Priority'
import { ProgressBar } from '../components/ProgressBar'
import { formatDate, goalStatus, progressForGoal } from '../utils/growbit'

export function GoalsPage({ goals, tasks, onNewGoal, onOpenGoal }) {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('all')
  const filteredGoals = goals.filter((goal) => {
    const matchesSearch = `${goal.title} ${goal.description}`
      .toLowerCase()
      .includes(search.toLowerCase())
    return (
      matchesSearch &&
      (status === 'all' || goalStatus(goal, tasks) === status)
    )
  })

  return (
    <>
      <PageHeader
        title="Goals"
        subtitle={`${goals.length} total · ${filteredGoals.length} shown`}
        action={
          <Button primary onClick={onNewGoal}>
            <Plus size={14} /> New goal
          </Button>
        }
      />
      <FilterBar
        type="goals"
        search={search}
        setSearch={setSearch}
        status={status}
        setStatus={setStatus}
      />
      <Card className="overflow-hidden">
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full min-w-[760px] border-collapse text-[13px]">
            <thead>
              <tr className="border-b border-zinc-200 text-left text-[11px] font-semibold tracking-wide text-zinc-500 uppercase">
                <th className="px-4 py-3">Goal</th>
                <th>Status</th>
                <th>Priority</th>
                <th className="w-60">Progress</th>
                <th>Due</th>
              </tr>
            </thead>
            <tbody>
              {filteredGoals.map((goal) => {
                const progress = progressForGoal(goal.id, tasks)
                return (
                  <tr
                    key={goal.id}
                    onClick={() => onOpenGoal(goal.id)}
                    className="cursor-pointer border-b border-zinc-100 last:border-0 hover:bg-zinc-50"
                  >
                    <td className="px-4 py-4">
                      <p className="font-semibold">{goal.title}</p>
                      <p className="mt-0.5 max-w-sm truncate text-xs text-zinc-500">
                        {goal.description}
                      </p>
                    </td>
                    <td><StatusBadge goal status={goalStatus(goal, tasks)} /></td>
                    <td><Priority value={goal.priority} /></td>
                    <td className="pr-6"><ProgressBar value={progress} /></td>
                    <td>{formatDate(goal.endDate)}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        <div className="space-y-2 p-3 md:hidden">
          {filteredGoals.map((goal) => (
            <button
              key={goal.id}
              type="button"
              onClick={() => onOpenGoal(goal.id)}
              className="w-full rounded-lg border border-zinc-200 p-4 text-left"
            >
              <div className="flex items-start justify-between gap-3">
                <p className="font-semibold">{goal.title}</p>
                <StatusBadge goal status={goalStatus(goal, tasks)} />
              </div>
              <div className="mt-3">
                <ProgressBar value={progressForGoal(goal.id, tasks)} />
              </div>
              <div className="mt-2 flex justify-between">
                <Priority value={goal.priority} />
                <span className="text-xs text-zinc-500">
                  Due {formatDate(goal.endDate)}
                </span>
              </div>
            </button>
          ))}
        </div>
      </Card>
    </>
  )
}
