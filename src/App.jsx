import { useState } from 'react'
import {
  Bell,
  CheckCircle2,
  Home,
  ListTodo,
  MoreHorizontal,
  Search,
  Target,
  TrendingUp,
} from 'lucide-react'
import { IconButton } from './components/Button'
import { initialGoals, initialTasks } from './data'
import { GoalModal } from './components/modals/GoalModal'
import { TaskModal } from './components/modals/TaskModal'
import { SearchPopover } from './components/popovers/SearchPopover'
import { DashboardPage } from './pages/DashboardPage'
import { GoalDetailPage } from './pages/GoalDetailPage'
import { GoalsPage } from './pages/GoalsPage'
import { ProfilePage } from './pages/ProfilePage'
import { ProgressPage } from './pages/ProgressPage'
import { TasksPage } from './pages/TasksPage'

const NAV = [
  { id: 'dashboard', label: 'Dashboard', icon: Home },
  { id: 'goals', label: 'Goals', icon: Target },
  { id: 'tasks', label: 'Tasks', icon: ListTodo },
  {
    id: 'progress',
    label: 'Progress History',
    shortLabel: 'Progress',
    icon: TrendingUp,
  },
]

const cx = (...classes) => classes.filter(Boolean).join(' ')

export default function App() {
  const [view, setView] = useState('dashboard')
  const [selectedGoalId, setSelectedGoalId] = useState(null)
  const [goals, setGoals] = useState(initialGoals)
  const [tasks, setTasks] = useState(initialTasks)
  const [goalModal, setGoalModal] = useState(null)
  const [taskModal, setTaskModal] = useState(null)
  const [searchOpen, setSearchOpen] = useState(false)
  const [toast, setToast] = useState('')
  const selectedGoal = goals.find((goal) => goal.id === selectedGoalId)
  const activeView = view === 'goal' ? 'goals' : view

  const notify = (message) => {
    setToast(message)
    window.setTimeout(() => setToast(''), 2200)
  }
  const navigate = (next, goalId) => {
    setView(next)
    if (goalId) setSelectedGoalId(goalId)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  const completeTask = (id) => {
    setTasks((current) =>
      current.map((task) =>
        task.id === id
          ? {
              ...task,
              status: 'DONE',
              progressPercentage: 100,
              completedAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
            }
          : task,
      ),
    )
    notify('Task completed')
  }
  const skipTask = (id) => {
    setTasks((current) =>
      current.map((task) =>
        task.id === id
          ? {
              ...task,
              status: 'SKIPPED',
              progressPercentage: 0,
              updatedAt: new Date().toISOString(),
            }
          : task,
      ),
    )
    notify('Task skipped')
  }
  const saveGoal = (form) => {
    if (form.id) {
      setGoals((current) =>
        current.map((goal) => (goal.id === form.id ? form : goal)),
      )
    } else {
      setGoals((current) => [
        ...current,
        { ...form, id: crypto.randomUUID(), targetMinutes: 0 },
      ])
    }
    setGoalModal(null)
    notify(form.id ? 'Goal updated' : 'Goal created')
  }
  const saveTask = (form) => {
    const normalized = {
      ...form,
      goalId: form.goalId || null,
      updatedAt: new Date().toISOString(),
      completedAt: form.status === 'DONE' ? new Date().toISOString() : null,
    }
    if (form.id) {
      setTasks((current) =>
        current.map((task) => (task.id === form.id ? normalized : task)),
      )
    } else {
      setTasks((current) => [
        ...current,
        { ...normalized, id: crypto.randomUUID() },
      ])
    }
    setTaskModal(null)
    notify(form.id ? 'Task updated' : 'Task created')
  }
  const deleteTask = (id) => {
    setTasks((current) => current.filter((task) => task.id !== id))
    setTaskModal(null)
    notify('Task deleted')
  }
  const deleteGoal = (id) => {
    setGoals((current) => current.filter((goal) => goal.id !== id))
    setTasks((current) =>
      current.map((task) =>
        task.goalId === id ? { ...task, goalId: null } : task,
      ),
    )
    navigate('goals')
    notify('Goal deleted')
  }

  const renderCurrentPage = () => {
    const common = { goals, tasks }
    if (view === 'dashboard') {
      return (
        <DashboardPage
          {...common}
          onNavigate={navigate}
          onNewGoal={() => setGoalModal({})}
          onEditTask={(task) => setTaskModal({ task })}
          onComplete={completeTask}
        />
      )
    }
    if (view === 'goals') {
      return (
        <GoalsPage
          {...common}
          onNewGoal={() => setGoalModal({})}
          onOpenGoal={(id) => navigate('goal', id)}
        />
      )
    }
    if (view === 'goal' && selectedGoal) {
      return (
        <GoalDetailPage
          goal={selectedGoal}
          tasks={tasks}
          onBack={() => navigate('goals')}
          onEditGoal={(goal) => setGoalModal({ goal })}
          onNewTask={(goalId) => setTaskModal({ presetGoalId: goalId })}
          onEditTask={(task) => setTaskModal({ task })}
          onDelete={deleteGoal}
        />
      )
    }
    if (view === 'tasks') {
      return (
        <TasksPage
          {...common}
          onNewTask={() => setTaskModal({})}
          onEditTask={(task) => setTaskModal({ task })}
          onComplete={completeTask}
          onSkip={skipTask}
        />
      )
    }
    if (view === 'progress') return <ProgressPage {...common} />
    if (view === 'profile') return <ProfilePage goals={goals} />
    return null
  }

  return (
    <div className="min-h-screen bg-white text-zinc-950">
      <header className="sticky top-0 z-40 h-16 border-b border-zinc-200 bg-white/92 px-4 backdrop-blur-md md:px-6">
        <div className="relative mx-auto grid h-full max-w-7xl grid-cols-[1fr_auto] items-center gap-6 lg:grid-cols-[1fr_auto_1fr]">
          <button
            type="button"
            onClick={() => navigate('dashboard')}
            className="w-fit text-left leading-none"
          >
            <span className="block font-display text-lg font-extrabold tracking-tight">
              Growbit
            </span>
            <span className="mt-1 hidden text-[11px] text-zinc-500 sm:block">
              Small progress every day
            </span>
          </button>
          <nav className="hidden items-center gap-1 rounded-full bg-zinc-100 p-1 lg:flex">
            {NAV.map((item) => (
              <button
                type="button"
                key={item.id}
                onClick={() => navigate(item.id)}
                className={cx(
                  'rounded-full px-4 py-2 text-[13px] font-semibold transition',
                  activeView === item.id
                    ? 'bg-zinc-950 text-white'
                    : 'text-zinc-600 hover:text-zinc-950',
                )}
              >
                {item.label}
              </button>
            ))}
          </nav>
          <div className="flex items-center justify-end gap-1">
            <IconButton
              label="Search"
              onClick={() => setSearchOpen((open) => !open)}
            >
              <Search size={18} />
            </IconButton>
            <IconButton label="Notifications" className="relative">
              <Bell size={18} />
              <span className="absolute top-1.5 right-1.5 size-2 rounded-full border border-white bg-zinc-950" />
            </IconButton>
            <button
              type="button"
              onClick={() => navigate('profile')}
              className="ml-1 grid size-9 place-items-center rounded-full bg-zinc-950 text-xs font-bold text-white"
            >
              JT
            </button>
          </div>
          {searchOpen && (
            <SearchPopover
              goals={goals}
              tasks={tasks}
              onClose={() => setSearchOpen(false)}
              onSelect={(item) => {
                setSearchOpen(false)
                if (item.type === 'Goal') {
                  navigate('goal', item.id)
                } else {
                  navigate('tasks')
                  setTaskModal({ task: item })
                }
              }}
            />
          )}
        </div>
      </header>
      <main className="mx-auto w-full max-w-7xl px-4 pt-6 pb-24 md:px-6 md:pt-8 lg:pb-12">
        {renderCurrentPage()}
      </main>
      <nav className="fixed inset-x-0 bottom-0 z-40 flex h-16 items-center border-t border-zinc-200 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden">
        {[...NAV, { id: 'profile', label: 'Profile', icon: MoreHorizontal }].map(
          (item) => {
            const Icon = item.icon
            return (
              <button
                type="button"
                key={item.id}
                onClick={() => navigate(item.id)}
                className={cx(
                  'flex h-full flex-1 flex-col items-center justify-center gap-0.5 text-[10px] font-semibold',
                  activeView === item.id ? 'text-zinc-950' : 'text-zinc-500',
                )}
              >
                <Icon size={19} />
                <span>{item.shortLabel || item.label}</span>
              </button>
            )
          },
        )}
      </nav>
      {goalModal && (
        <GoalModal
          goal={goalModal.goal}
          onClose={() => setGoalModal(null)}
          onSave={saveGoal}
        />
      )}
      {taskModal && (
        <TaskModal
          task={taskModal.task}
          presetGoalId={taskModal.presetGoalId}
          goals={goals}
          onClose={() => setTaskModal(null)}
          onSave={saveTask}
          onDelete={deleteTask}
        />
      )}
      {toast && (
        <div className="fixed right-4 bottom-20 z-[80] flex items-center gap-2 rounded-lg bg-zinc-950 px-4 py-3 text-[13px] font-semibold text-white shadow-xl lg:bottom-5">
          <CheckCircle2 size={16} /> {toast}
        </div>
      )}
    </div>
  )
}


