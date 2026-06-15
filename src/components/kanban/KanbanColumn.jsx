import { useState } from 'react'
import { Plus } from 'lucide-react'
import TaskCard from '../tasks/TaskCard'

const COLUMN_STYLES = {
  todo:       { header: 'bg-slate-500',  dot: 'bg-slate-500',  label: 'text-slate-600  dark:text-slate-300' },
  inprogress: { header: 'bg-amber-500',  dot: 'bg-amber-500',  label: 'text-amber-600  dark:text-amber-300' },
  done:       { header: 'bg-green-500',  dot: 'bg-green-500',  label: 'text-green-600  dark:text-green-300' },
}

export default function KanbanColumn({
  column,     // { id, label }
  tasks,      // tasks for this column
  onAddTask,
  onEditTask,
  onDeleteTask,
  onToggle,
  onDrop,     // (taskId, newStatus) => void
}) {
  const [isDragOver, setIsDragOver] = useState(false)
  const style = COLUMN_STYLES[column.id]

  function handleDragOver(e) {
    e.preventDefault()
    setIsDragOver(true)
  }

  function handleDragLeave(e) {
    // Only clear if leaving the column entirely
    if (!e.currentTarget.contains(e.relatedTarget)) {
      setIsDragOver(false)
    }
  }

  function handleDrop(e) {
    e.preventDefault()
    setIsDragOver(false)
    const taskId = e.dataTransfer.getData('taskId')
    if (taskId) onDrop(taskId, column.id)
  }

  function handleDragStart(e, taskId) {
    e.dataTransfer.setData('taskId', taskId)
    e.dataTransfer.effectAllowed = 'move'
  }

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`flex flex-col rounded-2xl bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700
                  transition-all duration-150 min-h-[400px]
                  ${isDragOver ? 'ring-2 ring-brand-400 ring-offset-2 dark:ring-offset-gray-950 bg-brand-50/30 dark:bg-brand-900/10' : ''}`}
    >
      {/* Column header */}
      <div className="flex items-center justify-between px-4 py-3.5 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-2">
          <span className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${style.dot}`} />
          <h3 className={`font-display font-semibold text-sm ${style.label}`}>{column.label}</h3>
          <span className="text-xs text-gray-400 dark:text-gray-500 bg-gray-200 dark:bg-gray-700 px-2 py-0.5 rounded-full font-mono">
            {tasks.length}
          </span>
        </div>
        <button
          onClick={() => onAddTask(column.id)}
          className="btn-ghost !p-1.5 text-gray-400 hover:text-brand-500"
          title={`Add to ${column.label}`}
        >
          <Plus size={16} />
        </button>
      </div>

      {/* Task list */}
      <div className="flex-1 p-3 space-y-2.5 overflow-y-auto">
        {tasks.length === 0 ? (
          <div className={`flex flex-col items-center justify-center py-12 text-center
                           border-2 border-dashed rounded-xl transition-colors
                           ${isDragOver
                             ? 'border-brand-400 text-brand-500'
                             : 'border-gray-200 dark:border-gray-700 text-gray-300 dark:text-gray-600'
                           }`}>
            <div className="text-3xl mb-2">{isDragOver ? '📥' : '📋'}</div>
            <p className="text-xs">{isDragOver ? 'Drop here' : 'No tasks yet'}</p>
          </div>
        ) : (
          tasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={onEditTask}
              onDelete={onDeleteTask}
              onToggle={onToggle}
              draggable
              onDragStart={e => handleDragStart(e, task.id)}
            />
          ))
        )}
      </div>

      {/* Add task button at bottom */}
      <div className="p-3 pt-0">
        <button
          onClick={() => onAddTask(column.id)}
          className="w-full flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm text-gray-400 dark:text-gray-500
                     hover:bg-white dark:hover:bg-gray-700 hover:text-gray-600 dark:hover:text-gray-300
                     border border-dashed border-gray-200 dark:border-gray-700 hover:border-brand-300 dark:hover:border-brand-600
                     transition-all duration-150"
        >
          <Plus size={14} /> Add task
        </button>
      </div>
    </div>
  )
}
