import { useState } from 'react'
import { Plus } from 'lucide-react'
import { useTasks, COLUMNS } from '../context/TaskContext'
import KanbanColumn from '../components/kanban/KanbanColumn'
import TaskModal from '../components/tasks/TaskModal'
import FilterBar from '../components/tasks/FilterBar'
import { useTaskFilters } from '../hooks/useTaskFilters'

export default function BoardPage({ notify }) {
  const { addTask, editTask, deleteTask, toggleComplete, moveTask } = useTasks()
  const { filtered, search, setSearch, priority, setPriority, status, setStatus, reset } = useTaskFilters()

  const [modalState, setModalState] = useState(null)
  // modalState: null | { mode: 'add', defaultStatus } | { mode: 'edit', task }

  function openAdd(defaultStatus = 'todo') {
    setModalState({ mode: 'add', defaultStatus })
  }

  function openEdit(task) {
    setModalState({ mode: 'edit', task })
  }

  function handleSave(data) {
    if (modalState.mode === 'add') {
      addTask({ ...data, status: modalState.defaultStatus })
      notify?.('Task created!', 'success')
    } else {
      editTask(modalState.task.id, data)
      notify?.('Task updated!', 'success')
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
    notify?.('Task updated!', 'success')
  }

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">Kanban Board</h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Drag and drop tasks between columns</p>
        </div>
        <button onClick={() => openAdd()} className="btn-primary">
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

      {/* Board */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pb-4">
        {COLUMNS.map(col => (
          <KanbanColumn
            key={col.id}
            column={col}
            tasks={filtered.filter(t => t.status === col.id)}
            onAddTask={openAdd}
            onEditTask={openEdit}
            onDeleteTask={handleDelete}
            onToggle={handleToggle}
            onDrop={moveTask}
          />
        ))}
      </div>

      {modalState && (
        <TaskModal
          task={modalState.mode === 'edit' ? modalState.task : undefined}
          defaultStatus={modalState.defaultStatus}
          onSave={handleSave}
          onClose={() => setModalState(null)}
        />
      )}
    </div>
  )
}
