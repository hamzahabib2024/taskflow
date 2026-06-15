import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ListTodo, CheckCircle, Clock, AlertTriangle, Plus, Columns, TrendingUp } from 'lucide-react'
import { useTasks } from '../context/TaskContext'
import { useAuth } from '../context/AuthContext'
import { PRIORITY_CONFIG, formatDate, dueDateClass } from '../utils/helpers'
import StatCard from '../components/dashboard/StatCard'
import TaskModal from '../components/tasks/TaskModal'
import { isPast, parseISO, isToday } from 'date-fns'

export default function DashboardPage({ notify }) {
  const { user } = useAuth()
  const { tasks, addTask, editTask, deleteTask, toggleComplete } = useTasks()
  const navigate = useNavigate()
  const [showModal, setShowModal] = useState(false)

  // Stats
  const total     = tasks.length
  const completed = tasks.filter(t => t.status === 'done').length
  const pending   = tasks.filter(t => t.status !== 'done').length
  const overdue   = tasks.filter(t =>
    t.dueDate && t.status !== 'done' && isPast(parseISO(t.dueDate)) && !isToday(parseISO(t.dueDate))
  ).length

  // Recent 5 tasks (newest first)
  const recent = [...tasks].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 5)

  // Upcoming due (next 7 days, not done)
  const upcoming = tasks
    .filter(t => t.dueDate && t.status !== 'done')
    .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
    .slice(0, 5)

  function handleSave(data) {
    addTask(data)
    notify?.('Task created!', 'success')
  }

  const completionPct = total ? Math.round((completed / total) * 100) : 0

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Welcome header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
            Welcome back, {user?.name?.split(' ')[0]} 👋
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1 text-sm">
            {total === 0
              ? "You're all clear! Create your first task to get started."
              : `You have ${pending} pending task${pending !== 1 ? 's' : ''}.`
            }
          </p>
        </div>

        <div className="flex gap-2">
          <button onClick={() => navigate('/board')} className="btn-secondary">
            <Columns size={16} /> Board
          </button>
          <button onClick={() => setShowModal(true)} className="btn-primary">
            <Plus size={16} /> New Task
          </button>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="Total Tasks"     value={total}     icon={ListTodo}     color="bg-brand-500"  />
        <StatCard label="Completed"       value={completed} icon={CheckCircle}  color="bg-green-500"  sub={`${completionPct}% done`} />
        <StatCard label="Pending"         value={pending}   icon={Clock}        color="bg-amber-500"  />
        <StatCard label="Overdue"         value={overdue}   icon={AlertTriangle} color={overdue > 0 ? 'bg-red-500' : 'bg-gray-400'} />
      </div>

      {/* Progress bar */}
      {total > 0 && (
        <div className="card p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <TrendingUp size={16} className="text-brand-500" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Overall Progress</span>
            </div>
            <span className="text-sm font-bold text-brand-600 dark:text-brand-400">{completionPct}%</span>
          </div>
          <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-2.5 overflow-hidden">
            <div
              className="bg-gradient-to-r from-brand-400 to-brand-600 h-full rounded-full transition-all duration-700"
              style={{ width: `${completionPct}%` }}
            />
          </div>
          <div className="flex justify-between text-xs text-gray-400 mt-2">
            <span>{completed} completed</span>
            <span>{pending} remaining</span>
          </div>
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-6">
        {/* Recent tasks */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-semibold text-gray-800 dark:text-white">Recent Tasks</h2>
            <button onClick={() => navigate('/tasks')} className="text-xs text-brand-500 hover:text-brand-600 font-medium">View all</button>
          </div>
          {recent.length === 0 ? (
            <div className="text-center py-8 text-gray-400">
              <ListTodo size={32} className="mx-auto mb-2 opacity-30" />
              <p className="text-sm">No tasks yet</p>
            </div>
          ) : (
            <ul className="space-y-2.5">
              {recent.map(task => {
                const pc = PRIORITY_CONFIG[task.priority]
                return (
                  <li key={task.id} className="flex items-center gap-3 group">
                    <button
                      onClick={() => { toggleComplete(task.id); notify?.('Task updated!', 'success') }}
                      className={`flex-shrink-0 w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all
                                  ${task.status === 'done'
                                    ? 'bg-brand-500 border-brand-500'
                                    : 'border-gray-300 dark:border-gray-600 hover:border-brand-400'
                                  }`}
                    />
                    <span className={`flex-1 text-sm truncate ${task.status === 'done' ? 'line-through text-gray-400' : 'text-gray-700 dark:text-gray-200'}`}>
                      {task.title}
                    </span>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${pc.badge}`}>{pc.label}</span>
                  </li>
                )
              })}
            </ul>
          )}
        </div>

        {/* Upcoming due dates */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-semibold text-gray-800 dark:text-white">Upcoming Due</h2>
            <button onClick={() => navigate('/tasks')} className="text-xs text-brand-500 hover:text-brand-600 font-medium">View all</button>
          </div>
          {upcoming.length === 0 ? (
            <div className="text-center py-8 text-gray-400">
              <Clock size={32} className="mx-auto mb-2 opacity-30" />
              <p className="text-sm">Nothing due soon</p>
            </div>
          ) : (
            <ul className="space-y-2.5">
              {upcoming.map(task => (
                <li key={task.id} className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full flex-shrink-0 ${PRIORITY_CONFIG[task.priority].dot}`} />
                  <span className="flex-1 text-sm text-gray-700 dark:text-gray-200 truncate">{task.title}</span>
                  <span className={`text-xs ${dueDateClass(task.dueDate)}`}>{formatDate(task.dueDate)}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {showModal && (
        <TaskModal
          onSave={handleSave}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  )
}
