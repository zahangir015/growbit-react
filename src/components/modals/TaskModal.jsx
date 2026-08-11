import { useState } from 'react'
import { Trash2 } from 'lucide-react'
import { Button } from '../Button'
import { ModalField, ModalShell, modalInputClass } from './ModalShell'

const cx = (...classes) => classes.filter(Boolean).join(' ')
const nextDayISO = new Date(
  new Date().setDate(new Date().getDate() + 1),
).toISOString().slice(0, 10)

export function TaskModal({
  task,
  presetGoalId,
  goals,
  onClose,
  onSave,
  onDelete,
}) {
  const [form, setForm] = useState(
    task || {
      title: '',
      description: '',
      goalId: presetGoalId || '',
      priority: 'medium',
      status: 'OPEN',
      progressPercentage: 0,
      estimatedMinutes: 30,
      dueDate: nextDayISO,
    },
  )
  const update = (key, value) =>
    setForm((current) => ({ ...current, [key]: value }))
  const updateProgress = (value) => {
    const progress = Number(value)
    setForm((current) => ({
      ...current,
      progressPercentage: progress,
      status:
        progress === 100 ? 'DONE' : progress > 0 ? 'IN_PROGRESS' : 'OPEN',
    }))
  }

  return (
    <ModalShell
      wide
      title={task ? 'Edit task' : 'New task'}
      onClose={onClose}
      footer={
        <>
          {task && (
            <Button danger className="mr-auto" onClick={() => onDelete(task.id)}>
              <Trash2 size={14} /> Delete
            </Button>
          )}
          <Button onClick={onClose}>Cancel</Button>
          <Button
            primary
            disabled={!form.title.trim()}
            onClick={() => onSave(form)}
          >
            Save task
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        <ModalField label="Task title">
          <input
            autoFocus
            className={modalInputClass}
            value={form.title}
            onChange={(event) => update('title', event.target.value)}
            placeholder="What needs to be done?"
          />
        </ModalField>
        <ModalField label="Description">
          <textarea
            className={cx(modalInputClass, 'h-20 resize-none py-2.5')}
            value={form.description}
            onChange={(event) => update('description', event.target.value)}
          />
        </ModalField>
        <ModalField label="Goal">
          <select
            className={modalInputClass}
            value={form.goalId || ''}
            onChange={(event) => update('goalId', event.target.value)}
          >
            <option value="">No goal</option>
            {goals.map((goal) => (
              <option key={goal.id} value={goal.id}>{goal.title}</option>
            ))}
          </select>
        </ModalField>
        <div className="grid grid-cols-2 gap-3">
          <ModalField label="Priority">
            <select
              className={modalInputClass}
              value={form.priority}
              onChange={(event) => update('priority', event.target.value)}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </ModalField>
          <ModalField label="Due date">
            <input
              type="date"
              className={modalInputClass}
              value={form.dueDate}
              onChange={(event) => update('dueDate', event.target.value)}
            />
          </ModalField>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <ModalField label="Estimate (minutes)">
            <input
              type="number"
              min="0"
              className={modalInputClass}
              value={form.estimatedMinutes}
              onChange={(event) =>
                update('estimatedMinutes', Number(event.target.value))
              }
            />
          </ModalField>
          <ModalField label="Status">
            <select
              className={modalInputClass}
              value={form.status}
              onChange={(event) => {
                update('status', event.target.value)
                if (event.target.value === 'DONE') {
                  update('progressPercentage', 100)
                }
              }}
            >
              <option value="OPEN">Not started</option>
              <option value="IN_PROGRESS">In progress</option>
              <option value="DONE">Completed</option>
              <option value="SKIPPED">Skipped</option>
            </select>
          </ModalField>
        </div>
        <ModalField label={`Progress · ${form.progressPercentage}%`}>
          <input
            type="range"
            min="0"
            max="100"
            value={form.progressPercentage}
            onChange={(event) => updateProgress(event.target.value)}
            className="w-full accent-zinc-950"
          />
        </ModalField>
      </div>
    </ModalShell>
  )
}
