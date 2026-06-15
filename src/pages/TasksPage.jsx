import { useState } from 'react'
import { Plus, ListTodo } from 'lucide-react'
import { useTasks } from '../context/TaskContext'
import { useTaskFilters } from '../hooks/useTaskFilters'
import TaskCard from '../components/tasks/TaskCard'
import TaskModal from '../components/tasks/TaskModal'
import FilterBar from '../components/tasks/FilterBar'

export default function TasksPage({ notify }) {
  const { addTask, editTask, deleteTask, toggleComplete } = useTasks()
  const { filtered, search, setSearch, priority, setPriority, status, setStatus, reset } = useTaskFilters()

  const [modalState, setModalState] = useState(null)

  function handleSave(data) {
    if (modalState?.mode === 'edit') {
      editTask(modalState.task.id, data)
      notify?.('Task updated!', 'success')
    } else {
      addTask(data)
      notify?.('Task created!', 'success')
    }
  }

  function handleDelete(id) {
    if (window.confirm('Delete this task?')) {
      deleteTask(id)
      notify?.('Task deleted.', 'info')
    }
  }

  function handleToggle(id) {
    toggleComplete(id)
  }

  // Group by status for display
  const grouped = {
    todo:       filtered.filter(t => t.status === 'todo'),
    inprogress: filtered.filter(t => t.status === 'inprogress'),
    done:       filtered.filter(t => t.status === 'done'),
  }

  const GROUPS = [
    { key: 'todo',       label: 'To Do',       dot: 'bg-slate-400'  },
    { key: 'inprogress', label: 'In Progress',  dot: 'bg-amber-400'  },
    { key: 'done',       label: 'Done',         dot: 'bg-green-400'  },
  ]

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">All Tasks</h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">{filtered.length} task{filtered.length !== 1 ? 's' : ''}</p>
        </div>
        <button onClick={() => setModalState({ mode: 'add' })} className="btn-primary">
          <Plus size={16} /> New Task
        </button>
      </div>

      {/* Filters */}
      <FilterBar
        search={search} setSearch={setSearch}
        priority={priority} setPriority={setPriority}
        status={status} setStatus={setStatus}
        onReset={reset}
      />

      {/* Task groups */}
      {filtered.length === 0 ? (
        <div className="card p-16 text-center">
          <ListTodo size={48} className="mx-auto text-gray-200 dark:text-gray-700 mb-4" />
          <p className="text-gray-400 font-medium">No tasks found</p>
          <p className="text-gray-300 dark:text-gray-600 text-sm mt-1">
            {search ? 'Try a different search term' : 'Create your first task to get started'}
          </p>
        </div>
      ) : (
        GROUPS.map(group => {
          const groupTasks = grouped[group.key]
          if (groupTasks.length === 0) return null
          return (
            <section key={group.key}>
              <div className="flex items-center gap-2 mb-3">
                <span className={`w-2.5 h-2.5 rounded-full ${group.dot}`} />
                <h2 className="font-display font-semibold text-sm text-gray-600 dark:text-gray-400">
                  {group.label}
                </h2>
                <span className="text-xs text-gray-400 bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded-full font-mono">
                  {groupTasks.length}
                </span>
              </div>
              <div className="space-y-2.5">
                {groupTasks.map(task => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onEdit={t => setModalState({ mode: 'edit', task: t })}
                    onDelete={handleDelete}
                    onToggle={handleToggle}
                  />
                ))}
              </div>
            </section>
          )
        })
      )}

      {modalState && (
        <TaskModal
          task={modalState.mode === 'edit' ? modalState.task : undefined}
          onSave={handleSave}
          onClose={() => setModalState(null)}
        />
      )}
    </div>
  )
}
