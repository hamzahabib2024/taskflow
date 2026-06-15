import { Search, X, SlidersHorizontal } from 'lucide-react'

const PRIORITY_OPTIONS = [
  { value: 'all',    label: 'All Priorities' },
  { value: 'high',   label: '🔴 High' },
  { value: 'medium', label: '🟡 Medium' },
  { value: 'low',    label: '🔵 Low' },
]

const STATUS_OPTIONS = [
  { value: 'all',        label: 'All Statuses' },
  { value: 'todo',       label: 'To Do' },
  { value: 'inprogress', label: 'In Progress' },
  { value: 'done',       label: 'Done' },
]

export default function FilterBar({ search, setSearch, priority, setPriority, status, setStatus, onReset }) {
  const hasFilters = search || priority !== 'all' || status !== 'all'

  return (
    <div className="flex flex-wrap gap-3 items-center">
      {/* Search */}
      <div className="relative flex-1 min-w-48">
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          className="input pl-9 pr-8"
          type="text"
          placeholder="Search tasks…"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        {search && (
          <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
            <X size={14} />
          </button>
        )}
      </div>

      {/* Priority filter */}
      <div className="relative">
        <select
          className="input appearance-none pr-8 min-w-36"
          value={priority}
          onChange={e => setPriority(e.target.value)}
        >
          {PRIORITY_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
        <SlidersHorizontal size={13} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
      </div>

      {/* Status filter */}
      <div className="relative">
        <select
          className="input appearance-none pr-8 min-w-36"
          value={status}
          onChange={e => setStatus(e.target.value)}
        >
          {STATUS_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
        <SlidersHorizontal size={13} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
      </div>

      {/* Reset */}
      {hasFilters && (
        <button onClick={onReset} className="btn-ghost text-sm text-gray-500 flex items-center gap-1">
          <X size={14} /> Clear
        </button>
      )}
    </div>
  )
}
