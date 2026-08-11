import { useState } from 'react'
import { Check, Edit3, Plus, SkipForward } from 'lucide-react'
import { StatusBadge } from '../components/Badge'
import { Button, IconButton } from '../components/Button'
import { Card } from '../components/Card'
import { FilterBar } from '../components/FilterBar'
import { PageHeader } from '../components/Header'
import { Priority } from '../components/Priority'
import { ProgressBar } from '../components/ProgressBar'
import { dayDiff, dueLabel, formatMinutes } from '../utils/growbit'

const cx = (...classes) => classes.filter(Boolean).join(' ')

export function TasksPage({
  goals,
  tasks,
  onNewTask,
  onEditTask,
  onComplete,
  onSkip,
}) {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('all')
  const filteredTasks = tasks.filter(
    (task) =>
      `${task.title} ${task.description}`
        .toLowerCase()
        .includes(search.toLowerCase()) &&
      (status === 'all' || task.status === status),
  )

  return (
    <>
      <PageHeader
        title="Tasks"
        subtitle={`${tasks.length} total · ${filteredTasks.length} shown`}
        action={
          <Button primary onClick={onNewTask}>
            <Plus size={14} /> New task
          </Button>
        }
      />
      <FilterBar
        type="tasks"
        search={search}
        setSearch={setSearch}
        status={status}
        setStatus={setStatus}
      />
      <Card className="overflow-hidden">
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full min-w-[900px] border-collapse text-[13px]">
            <thead>
              <tr className="border-b border-zinc-200 text-left text-[11px] font-semibold tracking-wide text-zinc-500 uppercase">
                <th className="px-4 py-3">Task</th>
                <th>Status</th>
                <th>Priority</th>
                <th className="w-48">Progress</th>
                <th>Due</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredTasks.map((task) => (
                <TaskRow
                  key={task.id}
                  task={task}
                  goal={goals.find((goal) => goal.id === task.goalId)}
                  onEdit={onEditTask}
                  onComplete={onComplete}
                  onSkip={onSkip}
                />
              ))}
            </tbody>
          </table>
        </div>
        <div className="space-y-2 p-3 md:hidden">
          {filteredTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              goal={goals.find((goal) => goal.id === task.goalId)}
              onEdit={onEditTask}
              onComplete={onComplete}
              onSkip={onSkip}
            />
          ))}
        </div>
      </Card>
    </>
  )
}

function TaskRow({ task, goal, onEdit, onComplete, onSkip }) {
  return (
    <tr className="border-b border-zinc-100 last:border-0 hover:bg-zinc-50">
      <td className="px-4 py-4">
        <button type="button" onClick={() => onEdit(task)} className="text-left">
          <p className={cx('font-semibold', task.status === 'DONE' && 'text-zinc-400 line-through')}>
            {task.title}
          </p>
          <p className="mt-0.5 text-xs text-zinc-500">
            {goal?.title || 'General task'} · {formatMinutes(task.estimatedMinutes)}
          </p>
        </button>
      </td>
      <td><StatusBadge status={task.status} /></td>
      <td><Priority value={task.priority} /></td>
      <td className="pr-5"><ProgressBar value={task.progressPercentage} /></td>
      <td className={cx(dayDiff(task.dueDate) < 0 && task.status !== 'DONE' && 'font-semibold')}>
        {dueLabel(task.dueDate)}
      </td>
      <td>
        <TaskActions
          task={task}
          onEdit={onEdit}
          onComplete={onComplete}
          onSkip={onSkip}
        />
      </td>
    </tr>
  )
}

function TaskCard({ task, goal, onEdit, onComplete, onSkip }) {
  return (
    <div className="rounded-lg border border-zinc-200 p-4">
      <button type="button" onClick={() => onEdit(task)} className="w-full text-left">
        <div className="flex items-start justify-between gap-3">
          <p className="font-semibold">{task.title}</p>
          <StatusBadge status={task.status} />
        </div>
        <p className="mt-1 text-xs text-zinc-500">
          {goal?.title || 'General task'} · {dueLabel(task.dueDate)}
        </p>
        <div className="mt-3">
          <ProgressBar value={task.progressPercentage} />
        </div>
      </button>
      <div className="mt-3 flex items-center justify-between border-t border-zinc-100 pt-2">
        <Priority value={task.priority} />
        <TaskActions
          task={task}
          onEdit={onEdit}
          onComplete={onComplete}
          onSkip={onSkip}
        />
      </div>
    </div>
  )
}

function TaskActions({ task, onEdit, onComplete, onSkip }) {
  return (
    <div className="flex justify-end gap-1 pr-3">
      <IconButton
        label="Complete task"
        disabled={task.status === 'DONE'}
        onClick={() => onComplete(task.id)}
      >
        <Check size={15} />
      </IconButton>
      <IconButton
        label="Skip task"
        disabled={['DONE', 'SKIPPED'].includes(task.status)}
        onClick={() => onSkip(task.id)}
      >
        <SkipForward size={15} />
      </IconButton>
      <IconButton label="Edit task" onClick={() => onEdit(task)}>
        <Edit3 size={15} />
      </IconButton>
    </div>
  )
}
