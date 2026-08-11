import { ArrowLeft, Edit3, Plus, Target, Trash2 } from 'lucide-react'
import { StatusBadge } from '../components/Badge'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { PageHeader, SectionHeader } from '../components/Header'
import { Priority } from '../components/Priority'
import { ProgressBar } from '../components/ProgressBar'
import {
  dueLabel,
  formatDate,
  formatMinutes,
  goalStatus,
  progressForGoal,
} from '../utils/growbit'

export function GoalDetailPage({
  goal,
  tasks,
  onBack,
  onEditGoal,
  onNewTask,
  onEditTask,
  onDelete,
}) {
  const linkedTasks = tasks.filter((task) => task.goalId === goal.id)
  const progress = progressForGoal(goal.id, tasks)
  const completedMinutes = Math.round(
    linkedTasks.reduce(
      (total, task) =>
        total + task.estimatedMinutes * (task.progressPercentage / 100),
      0,
    ),
  )

  return (
    <>
      <button
        type="button"
        onClick={onBack}
        className="mb-4 flex items-center gap-2 text-[13px] font-semibold text-zinc-500 hover:text-zinc-950"
      >
        <ArrowLeft size={15} /> Back to goals
      </button>
      <PageHeader
        title={goal.title}
        subtitle={goal.description}
        action={
          <div className="flex gap-2">
            <Button onClick={() => onEditGoal(goal)}>
              <Edit3 size={14} /> Edit goal
            </Button>
            <Button primary onClick={() => onNewTask(goal.id)}>
              <Plus size={14} /> Add task
            </Button>
          </div>
        }
      />
      <div className="grid items-start gap-6 lg:grid-cols-[.72fr_1.28fr]">
        <div className="space-y-4">
          <Card className="p-6 text-center">
            <ProgressRing value={progress} />
            <div className="mt-5 flex justify-center">
              <StatusBadge goal status={goalStatus(goal, tasks)} />
            </div>
          </Card>
          <Card className="divide-y divide-zinc-100 p-6">
            <KeyValue label="Priority" value={<Priority value={goal.priority} />} />
            <KeyValue
              label="Date range"
              value={`${formatDate(goal.startDate)} – ${formatDate(goal.endDate)}`}
            />
            <KeyValue label="Total tasks" value={linkedTasks.length} />
            <KeyValue
              label="Completed"
              value={linkedTasks.filter((task) => task.status === 'DONE').length}
            />
            <KeyValue
              label="Completed work"
              value={formatMinutes(completedMinutes)}
            />
          </Card>
          <Button danger className="w-full" onClick={() => onDelete(goal.id)}>
            <Trash2 size={14} /> Delete goal
          </Button>
        </div>
        <Card className="p-6">
          <SectionHeader
            title="Tasks"
            action="Add task"
            onAction={() => onNewTask(goal.id)}
          />
          {linkedTasks.length ? (
            linkedTasks.map((task) => (
              <button
                key={task.id}
                type="button"
                onClick={() => onEditTask(task)}
                className="block w-full border-b border-zinc-100 py-3 text-left last:border-0"
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="text-[13px] font-semibold">{task.title}</p>
                  <StatusBadge status={task.status} />
                </div>
                <div className="mt-2">
                  <ProgressBar value={task.progressPercentage} thin />
                </div>
                <p className="mt-1.5 text-xs text-zinc-500">
                  {dueLabel(task.dueDate)} · {formatMinutes(task.estimatedMinutes)}
                </p>
              </button>
            ))
          ) : (
            <EmptyState
              title="No tasks yet"
              description="Break this goal into tasks to start tracking weighted progress."
              action="Add task"
              onAction={() => onNewTask(goal.id)}
            />
          )}
        </Card>
      </div>
    </>
  )
}

function ProgressRing({ value }) {
  const radius = 52
  const circumference = 2 * Math.PI * radius

  return (
    <div className="relative mx-auto size-32">
      <svg className="-rotate-90" viewBox="0 0 128 128" role="img" aria-label={`${value}% complete`}>
        <circle cx="64" cy="64" r={radius} fill="none" stroke="#e4e4e7" strokeWidth="10" />
        <circle
          cx="64"
          cy="64"
          r={radius}
          fill="none"
          stroke="#18181b"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - value / 100)}
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <div>
          <strong className="font-display text-3xl">{value}%</strong>
          <p className="text-[11px] font-semibold tracking-wide text-zinc-500 uppercase">
            complete
          </p>
        </div>
      </div>
    </div>
  )
}

function KeyValue({ label, value }) {
  return (
    <div className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0">
      <span className="text-xs text-zinc-500">{label}</span>
      <span className="text-[13px] font-semibold">{value}</span>
    </div>
  )
}

function EmptyState({ title, description, action, onAction }) {
  return (
    <div className="grid place-items-center px-4 py-12 text-center">
      <Target size={34} className="text-zinc-400" />
      <h3 className="mt-4 font-display text-base font-bold">{title}</h3>
      <p className="mt-1 max-w-xs text-xs leading-5 text-zinc-500">{description}</p>
      <Button primary className="mt-5" onClick={onAction}>
        <Plus size={14} /> {action}
      </Button>
    </div>
  )
}
