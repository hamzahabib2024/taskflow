import { useState, useMemo } from 'react'
import { useTasks } from '../context/TaskContext'

/**
 * Wraps useTasks with search + filter capabilities.
 * Returns filteredTasks + filter state + setters.
 */
export function useTaskFilters() {
  const { tasks } = useTasks()
  const [search, setSearch]     = useState('')
  const [priority, setPriority] = useState('all')   // 'all' | 'low' | 'medium' | 'high'
  const [status, setStatus]     = useState('all')   // 'all' | 'todo' | 'inprogress' | 'done'

  const filtered = useMemo(() => {
    return tasks.filter(t => {
      const matchSearch   = !search   || t.title.toLowerCase().includes(search.toLowerCase())
                                      || t.description.toLowerCase().includes(search.toLowerCase())
      const matchPriority = priority === 'all' || t.priority === priority
      const matchStatus   = status   === 'all' || t.status   === status
      return matchSearch && matchPriority && matchStatus
    })
  }, [tasks, search, priority, status])

  function reset() {
    setSearch('')
    setPriority('all')
    setStatus('all')
  }

  return { filtered, search, setSearch, priority, setPriority, status, setStatus, reset }
}
