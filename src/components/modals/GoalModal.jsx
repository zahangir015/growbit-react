import { useState } from 'react'
import { Button } from '../Button'
import { ModalField, ModalShell, modalInputClass } from './ModalShell'

const cx = (...classes) => classes.filter(Boolean).join(' ')
const todayISO = new Date().toISOString().slice(0, 10)
const nextMonthISO = new Date(
  new Date().setDate(new Date().getDate() + 30),
).toISOString().slice(0, 10)

export function GoalModal({ goal, onClose, onSave }) {
  const [form, setForm] = useState(
    goal || {
      title: '',
      description: '',
      priority: 'medium',
      startDate: todayISO,
      endDate: nextMonthISO,
    },
  )
  const update = (key, value) =>
    setForm((current) => ({ ...current, [key]: value }))

  return (
    <ModalShell
      title={goal ? 'Edit goal' : 'New goal'}
      onClose={onClose}
      footer={
        <>
          <Button onClick={onClose}>Cancel</Button>
          <Button
            primary
            disabled={!form.title.trim()}
            onClick={() => onSave(form)}
          >
            Save goal
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        <ModalField label="Goal title">
          <input
            autoFocus
            className={modalInputClass}
            value={form.title}
            onChange={(event) => update('title', event.target.value)}
            placeholder="What do you want to achieve?"
          />
        </ModalField>
        <ModalField label="Description">
          <textarea
            className={cx(modalInputClass, 'h-24 resize-none py-2.5')}
            value={form.description}
            onChange={(event) => update('description', event.target.value)}
            placeholder="Add a little context"
          />
        </ModalField>
        <div className="grid grid-cols-2 gap-3">
          <ModalField label="Start date">
            <input
              type="date"
              className={modalInputClass}
              value={form.startDate}
              onChange={(event) => update('startDate', event.target.value)}
            />
          </ModalField>
          <ModalField label="End date">
            <input
              type="date"
              className={modalInputClass}
              value={form.endDate}
              onChange={(event) => update('endDate', event.target.value)}
            />
          </ModalField>
        </div>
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
      </div>
    </ModalShell>
  )
}
