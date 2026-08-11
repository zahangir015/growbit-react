import {
  AlertTriangle,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock3,
  Plus,
  Target,
} from 'lucide-react'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { PageHeader, SectionHeader } from '../components/Header'
import { LineChart } from '../components/LineChart'
import { Metric } from '../components/Metric'
import { Priority } from '../components/Priority'
import { ProgressBar } from '../components/ProgressBar'
import { StatusBadge } from '../components/Badge'
import {
  dayDiff,
  dueLabel,
  formatDate,
  formatMinutes,
  goalStatus,
  progressForGoal,
} from '../utils/growbit'

export function DashboardPage({
  goals,
  tasks,
  onNavigate,
  onNewGoal,
  onEditTask,
  onComplete,
}) {
  const activeGoals = goals.filter(
    (goal) => goalStatus(goal, tasks) !== 'completed',
  )
  const dueToday = tasks.filter(
    (task) => dayDiff(task.dueDate) === 0 && task.status !== 'DONE',
  )
  const overdue = tasks.filter(
    (task) =>
      dayDiff(task.dueDate) < 0 &&
      !['DONE', 'SKIPPED'].includes(task.status),
  )
  const completedThisWeek = tasks.filter(
    (task) =>
      task.status === 'DONE' &&
      task.completedAt &&
      dayDiff(task.completedAt) >= -6,
  ).length
  const focus = tasks
    .filter(
      (task) =>
        dayDiff(task.dueDate) <= 0 &&
        !['DONE', 'SKIPPED'].includes(task.status),
    )
    .sort((a, b) => dayDiff(a.dueDate) - dayDiff(b.dueDate))
    .slice(0, 5)
  const focusMinutes = focus.reduce(
    (total, task) => total + task.estimatedMinutes,
    0,
  )
  const chartPoints = [8, 11, 14, 16, 22, 25, 28, 31, 35, 39, 42, 47, 51, 54, 58]

  return (
    <>
      <PageHeader
        title="Good morning, Jordan"
        subtitle={`${formatDate(new Date(), true)} · Here is where things stand`}
        action={
          <Button primary onClick={onNewGoal}>
            <Plus size={14} /> New goal
          </Button>
        }
      />
      <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Metric
          icon={Target}
          label="Active goals"
          value={activeGoals.length}
          subtitle={`${activeGoals.filter((goal) => ['at_risk', 'off_track'].includes(goalStatus(goal, tasks))).length} need attention`}
        />
        <Metric
          icon={CalendarDays}
          label="Tasks due today"
          value={dueToday.length}
          subtitle={overdue.length ? `${overdue.length} overdue` : 'On schedule'}
        />
        <Metric
          icon={CheckCircle2}
          label="Completed this week"
          value={completedThisWeek}
          subtitle="Across all goals"
        />
        <Metric
          icon={Clock3}
          label="Focus minutes"
          value={formatMinutes(focusMinutes)}
          subtitle="Estimated for today"
        />
      </div>
      <div className="grid items-start gap-6 lg:grid-cols-[1.3fr_1fr]">
        <div className="space-y-4">
          <Card className="p-6">
            <SectionHeader
              title="Today’s focus"
              action="All tasks"
              onAction={() => onNavigate('tasks')}
            />
            {focus.map((task) => (
              <div
                key={task.id}
                className="flex gap-3 border-b border-zinc-100 py-3 last:border-0"
              >
                <button
                  type="button"
                  onClick={() => onComplete(task.id)}
                  aria-label={`Complete ${task.title}`}
                  className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border border-zinc-400 hover:border-zinc-950"
                >
                  {task.status === 'DONE' && <Check size={12} />}
                </button>
                <button
                  type="button"
                  onClick={() => onEditTask(task)}
                  className="min-w-0 flex-1 text-left"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="text-[13px] font-semibold">{task.title}</span>
                    <Priority value={task.priority} />
                  </div>
                  <div className="mt-2">
                    <ProgressBar value={task.progressPercentage} thin />
                  </div>
                  <p className="mt-1.5 text-xs text-zinc-500">
                    {goals.find((goal) => goal.id === task.goalId)?.title || 'General'} ·{' '}
                    {dueLabel(task.dueDate)} · {formatMinutes(task.estimatedMinutes)}
                  </p>
                </button>
              </div>
            ))}
          </Card>
          {overdue.length > 0 && (
            <Card className="border-zinc-950 p-6">
              <div className="mb-4 flex items-center gap-2">
                <AlertTriangle size={15} />
                <h2 className="font-display text-[15px] font-bold">Needs attention</h2>
              </div>
              {overdue.slice(0, 3).map((task) => (
                <button
                  key={task.id}
                  type="button"
                  onClick={() => onEditTask(task)}
                  className="flex w-full items-center justify-between gap-3 border-b border-zinc-100 py-3 text-left last:border-0"
                >
                  <div>
                    <p className="text-[13px] font-semibold">{task.title}</p>
                    <p className="mt-1 text-xs text-zinc-500">
                      Due {formatDate(task.dueDate)}
                    </p>
                  </div>
                  <StatusBadge status={task.status} />
                </button>
              ))}
            </Card>
          )}
          <Card className="p-6">
            <SectionHeader
              title="Active goals"
              action="View all"
              onAction={() => onNavigate('goals')}
            />
            {activeGoals.slice(0, 4).map((goal) => {
              const linkedTasks = tasks.filter((task) => task.goalId === goal.id)
              const progress = progressForGoal(goal.id, tasks)

              return (
                <button
                  key={goal.id}
                  type="button"
                  onClick={() => onNavigate('goal', goal.id)}
                  className="block w-full border-b border-zinc-100 py-3 text-left last:border-0"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[13px] font-semibold">{goal.title}</span>
                    <StatusBadge goal status={goalStatus(goal, tasks)} />
                  </div>
                  <div className="mt-2">
                    <ProgressBar value={progress} />
                  </div>
                  <p className="mt-1.5 text-xs text-zinc-500">
                    {linkedTasks.filter((task) => task.status === 'DONE').length}/
                    {linkedTasks.length} tasks · Due {formatDate(goal.endDate)}
                  </p>
                </button>
              )
            })}
          </Card>
        </div>
        <Card className="p-6">
          <SectionHeader title="Weekly progress" />
          <p className="text-xs text-zinc-500">
            Average progress across all goals, last 14 days
          </p>
          <LineChart points={chartPoints} />
        </Card>
      </div>
    </>
  )
}
