import { useState } from 'react'
import { CalendarDays, CheckCircle2, Clock3, TrendingUp } from 'lucide-react'
import { Card } from '../components/Card'
import { PageHeader, SectionHeader } from '../components/Header'
import { LineChart } from '../components/LineChart'
import { Metric } from '../components/Metric'
import { STATUS_LABELS } from '../status'
import {
  dayDiff,
  formatDate,
  formatMinutes,
  progressForGoal,
} from '../utils/growbit'

export function ProgressPage({ goals, tasks }) {
  const [goalId, setGoalId] = useState(goals[0]?.id)
  const goal = goals.find((item) => item.id === goalId) || goals[0]
  const progress = goal ? progressForGoal(goal.id, tasks) : 0
  const linkedTasks = goal
    ? tasks.filter((task) => task.goalId === goal.id)
    : []
  const points = [2, 4, 6, 9, 11, 16, 18, 24, 29, 33, 39, 43, 49, 54, progress]
  const completedMinutes = Math.round(
    linkedTasks.reduce(
      (total, task) =>
        total + task.estimatedMinutes * (task.progressPercentage / 100),
      0,
    ),
  )

  return (
    <>
      <PageHeader
        title="Progress history"
        subtitle="Daily movement toward each goal"
        action={
          <select
            value={goal?.id || ''}
            onChange={(event) => setGoalId(event.target.value)}
            aria-label="Select goal"
            className="h-9 rounded-md border border-zinc-300 bg-white px-3 text-[13px] font-semibold"
          >
            {goals.map((item) => (
              <option key={item.id} value={item.id}>{item.title}</option>
            ))}
          </select>
        }
      />
      <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Metric icon={TrendingUp} label="Current progress" value={`${progress}%`} subtitle="Weighted by estimates" />
        <Metric icon={CheckCircle2} label="Completed tasks" value={linkedTasks.filter((task) => task.status === 'DONE').length} subtitle={`${linkedTasks.length} total tasks`} />
        <Metric icon={Clock3} label="Completed work" value={formatMinutes(completedMinutes)} subtitle="Estimated contribution" />
        <Metric icon={CalendarDays} label="Days remaining" value={Math.max(dayDiff(goal?.endDate), 0)} subtitle={`Due ${formatDate(goal?.endDate)}`} />
      </div>
      <div className="grid items-start gap-6 lg:grid-cols-[1.4fr_.8fr]">
        <Card className="p-6">
          <SectionHeader title={goal?.title} />
          <p className="text-xs text-zinc-500">Progress over the last 14 days</p>
          <LineChart points={points} />
        </Card>
        <Card className="p-6">
          <SectionHeader title="Recent activity" />
          {linkedTasks
            .slice()
            .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
            .slice(0, 5)
            .map((task) => (
              <div key={task.id} className="flex gap-3 border-b border-zinc-100 py-3 last:border-0">
                <div className="mt-1 size-2 rounded-full bg-zinc-950" />
                <div>
                  <p className="text-[13px] font-semibold">{task.title}</p>
                  <p className="mt-1 text-xs text-zinc-500">
                    Moved to {(STATUS_LABELS[task.status] || task.status).toLowerCase()} ·{' '}
                    {task.progressPercentage}%
                  </p>
                </div>
              </div>
            ))}
        </Card>
      </div>
    </>
  )
}
