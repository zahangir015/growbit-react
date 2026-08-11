const startOfDay = (date) => new Date(new Date(date).setHours(0, 0, 0, 0))

export const dayDiff = (a, b = new Date()) =>
  Math.round((startOfDay(a) - startOfDay(b)) / 86400000)

export const formatDate = (date, year = false) =>
  date
    ? new Date(date).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        ...(year ? { year: 'numeric' } : {}),
      })
    : '—'

export const formatMinutes = (value) => {
  const hours = Math.floor(value / 60)
  const minutes = value % 60

  if (!hours) return `${minutes}m`
  return minutes ? `${hours}h ${minutes}m` : `${hours}h`
}

export const dueLabel = (date) => {
  if (!date) return 'No due date'

  const difference = dayDiff(date)
  if (difference === 0) return 'Today'
  if (difference === 1) return 'Tomorrow'
  if (difference === -1) return 'Yesterday'
  if (difference < 0) return `${Math.abs(difference)}d overdue`
  if (difference < 7) return `In ${difference}d`
  return formatDate(date)
}

export const progressForGoal = (goalId, tasks) => {
  const linkedTasks = tasks.filter(
    (task) => task.goalId === goalId && task.status !== 'SKIPPED',
  )
  const totalMinutes = linkedTasks.reduce(
    (total, task) => total + task.estimatedMinutes,
    0,
  )
  const completedMinutes = linkedTasks.reduce(
    (total, task) =>
      total + task.estimatedMinutes * (task.progressPercentage / 100),
    0,
  )

  return totalMinutes
    ? Math.round((completedMinutes / totalMinutes) * 100)
    : 0
}

export const goalStatus = (goal, tasks) => {
  const progress = progressForGoal(goal.id, tasks)
  if (progress === 100) return 'completed'
  if (progress === 0) return 'not_started'

  const duration = Math.max(dayDiff(goal.endDate, goal.startDate), 1)
  const elapsed = Math.max(dayDiff(new Date(), goal.startDate), 0)
  const expectedProgress = Math.min((elapsed / duration) * 100, 100)

  if (progress < expectedProgress - 20) return 'off_track'
  if (progress < expectedProgress - 8) return 'at_risk'
  return 'on_track'
}
