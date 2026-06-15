import { useState, useEffect } from 'react'
import { X, Calendar, AlignLeft, Tag, Flag } from 'lucide-react'
import { PRIORITIES } from '../../context/TaskContext'
import { PRIORITY_CONFIG } from '../../utils/helpers'

const STATUS_OPTIONS = [
  { value: 'todo',       label: 'To Do' },
  { value: 'inprogress', label: 'In Progress' },
  { value: 'done',       label: 'Done' },
]

export default function TaskModal({ task, onSave, onClose, defaultStatus = 'todo' }) {
  const isEdit = Boolean(task)

  const [title,       setTitle]       = useState(task?.title       || '')
  const [description, setDescription] = useState(task?.description || '')
  const [dueDate,     setDueDate]     = useState(task?.dueDate     || '')
  const [priority,    setPriority]    = useState(task?.priority    || 'medium')
  const [status,      setStatus]      = useState(task?.status      || defaultStatus)
  const [error,       setError]       = useState('')

  // Close on Escape
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  function handleSubmit(e) {
    e.preventDefault()
    if (!title.trim()) { setError('Title is required.'); return }
    onSave({ title: title.trim(), description: description.trim(), dueDate, priority, status })
    onClose()
  }

  return (
    /* Backdrop */
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
      onClick={e => { if (e.target === e.currentTarget) onClose() }}
    >
      <div className="card w-full max-w-lg animate-bounce-in">
        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-5 pb-4 border-b border-gray-100 dark:border-gray-700">
          <h2 className="font-display font-semibold text-lg text-gray-900 dark:text-white">
            {isEdit ? 'Edit Task' : 'New Task'}
          </h2>
          <button onClick={onClose} className="btn-ghost">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
          {/* Title */}
          <div>
            <label className="flex items-center gap-1.5 text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
              <Tag size={14} /> Title
            </label>
            <input
              className="input"
              type="text"
              placeholder="What needs to be done?"
              value={title}
              onChange={e => { setTitle(e.target.value); setError('') }}
              autoFocus
            />
            {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
          </div>

          {/* Description */}
          <div>
            <label className="flex items-center gap-1.5 text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
              <AlignLeft size={14} /> Description
            </label>
            <textarea
              className="input resize-none"
              placeholder="Add more details… (optional)"
              rows={3}
              value={description}
              onChange={e => setDescription(e.target.value)}
            />
          </div>

          {/* Due date + Priority row */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="flex items-center gap-1.5 text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                <Calendar size={14} /> Due Date
              </label>
              <input
                className="input"
                type="date"
                value={dueDate}
                onChange={e => setDueDate(e.target.value)}
              />
            </div>

            <div>
              <label className="flex items-center gap-1.5 text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                <Flag size={14} /> Priority
              </label>
              <select
                className="input"
                value={priority}
                onChange={e => setPriority(e.target.value)}
              >
                {PRIORITIES.map(p => (
                  <option key={p} value={p}>{PRIORITY_CONFIG[p].label}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Status */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Status</label>
            <div className="flex gap-2">
              {STATUS_OPTIONS.map(opt => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setStatus(opt.value)}
                  className={`flex-1 py-2 px-3 rounded-xl text-sm font-medium border transition-all duration-150
                              ${status === opt.value
                                ? 'bg-brand-500 border-brand-500 text-white shadow-sm'
                                : 'border-gray-200 dark:border-gray-600 text-gray-600 dark:text-gray-400 hover:border-brand-300'
                              }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="btn-secondary flex-1 justify-center">
              Cancel
            </button>
            <button type="submit" className="btn-primary flex-1 justify-center">
              {isEdit ? 'Save Changes' : 'Create Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
