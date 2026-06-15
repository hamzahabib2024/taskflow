import { useState } from 'react'
import { Calendar, Check, Pencil, Trash2, GripVertical, ChevronDown, ChevronUp } from 'lucide-react'
import { PRIORITY_CONFIG, formatDate, dueDateClass, truncate } from '../../utils/helpers'

export default function TaskCard({
  task,
  onEdit,
  onDelete,
  onToggle,
  // Drag-and-drop props (optional)
  draggable = false,
  onDragStart,
}) {
  const [expanded, setExpanded] = useState(false)
  const pc = PRIORITY_CONFIG[task.priority] || PRIORITY_CONFIG.medium

  return (
    <div
      draggable={draggable}
      onDragStart={onDragStart}
      className={`card p-4 cursor-default select-none transition-all duration-150 hover:shadow-md
                  ${task.status === 'done' ? 'opacity-70' : ''}
                  ${draggable ? 'cursor-grab active:cursor-grabbing' : ''}`}
    >
      {/* Top row */}
      <div className="flex items-start gap-2">
        {draggable && (
          <GripVertical size={16} className="text-gray-300 dark:text-gray-600 flex-shrink-0 mt-0.5" />
        )}

        {/* Complete toggle */}
        <button
          onClick={() => onToggle(task.id)}
          className={`flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center mt-0.5 transition-all duration-150
                      ${task.status === 'done'
                        ? 'bg-brand-500 border-brand-500 text-white'
                        : 'border-gray-300 dark:border-gray-600 hover:border-brand-400'
                      }`}
        >
          {task.status === 'done' && <Check size={11} strokeWidth={3} />}
        </button>

        {/* Title + description */}
        <div className="flex-1 min-w-0">
          <p className={`text-sm font-medium text-gray-800 dark:text-gray-100 leading-snug
                         ${task.status === 'done' ? 'line-through text-gray-400 dark:text-gray-500' : ''}`}>
            {task.title}
          </p>

          {task.description && (
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 leading-relaxed">
              {expanded ? task.description : truncate(task.description, 60)}
              {task.description.length > 60 && (
                <button
                  onClick={() => setExpanded(x => !x)}
                  className="ml-1 text-brand-500 hover:text-brand-600 inline-flex items-center gap-0.5"
                >
                  {expanded ? <><ChevronUp size={11} /> less</> : <><ChevronDown size={11} /> more</>}
                </button>
              )}
            </p>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1 flex-shrink-0">
          <button onClick={() => onEdit(task)} className="btn-ghost !p-1.5 text-gray-400 hover:text-brand-500">
            <Pencil size={13} />
          </button>
          <button onClick={() => onDelete(task.id)} className="btn-ghost !p-1.5 text-gray-400 hover:text-red-500">
            <Trash2 size={13} />
          </button>
        </div>
      </div>

      {/* Footer: priority + due date */}
      <div className="flex items-center gap-2 mt-3 pl-7">
        {/* Priority badge */}
        <span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full ${pc.badge}`}>
          <span className={`w-1.5 h-1.5 rounded-full ${pc.dot}`} />
          {pc.label}
        </span>

        {/* Due date */}
        {task.dueDate && (
          <span className={`flex items-center gap-1 text-xs ${dueDateClass(task.dueDate)}`}>
            <Calendar size={11} />
            {formatDate(task.dueDate)}
          </span>
        )}
      </div>
    </div>
  )
}
