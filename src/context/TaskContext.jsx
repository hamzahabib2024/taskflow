import { createContext, useContext, useState, useEffect } from 'react'
import { useAuth } from './AuthContext'

const TaskContext = createContext(null)

// Column definitions for the Kanban board
export const COLUMNS = [
  { id: 'todo',        label: 'To Do',       color: 'bg-slate-100 dark:bg-slate-800' },
  { id: 'inprogress',  label: 'In Progress',  color: 'bg-amber-50  dark:bg-amber-900/20' },
  { id: 'done',        label: 'Done',         color: 'bg-green-50  dark:bg-green-900/20' },
]

export const PRIORITIES = ['low', 'medium', 'high']

function storageKey(userId) {
  return `taskflow_tasks_${userId}`
}

export function TaskProvider({ children }) {
  const { user } = useAuth()
  const [tasks, setTasks] = useState([])

  // Load tasks whenever user changes
  useEffect(() => {
    if (!user) { setTasks([]); return }
    const stored = localStorage.getItem(storageKey(user.id))
    setTasks(stored ? JSON.parse(stored) : [])
  }, [user])

  // Persist tasks to localStorage whenever they change
  useEffect(() => {
    if (!user) return
    localStorage.setItem(storageKey(user.id), JSON.stringify(tasks))
  }, [tasks, user])

  // --- Add task ---
  function addTask(data) {
    const task = {
      id:          crypto.randomUUID(),
      title:       data.title,
      description: data.description || '',
      dueDate:     data.dueDate || '',
      priority:    data.priority || 'medium',
      status:      data.status || 'todo',
      createdAt:   new Date().toISOString(),
      updatedAt:   new Date().toISOString(),
    }
    setTasks(prev => [task, ...prev])
    return task
  }

  // --- Edit task ---
  function editTask(id, updates) {
    setTasks(prev =>
      prev.map(t => t.id === id ? { ...t, ...updates, updatedAt: new Date().toISOString() } : t)
    )
  }

  // --- Delete task ---
  function deleteTask(id) {
    setTasks(prev => prev.filter(t => t.id !== id))
  }

  // --- Toggle complete (moves to "done" or back to "todo") ---
  function toggleComplete(id) {
    setTasks(prev =>
      prev.map(t => {
        if (t.id !== id) return t
        const newStatus = t.status === 'done' ? 'todo' : 'done'
        return { ...t, status: newStatus, updatedAt: new Date().toISOString() }
      })
    )
  }

  // --- Move task to a different column ---
  function moveTask(id, newStatus) {
    editTask(id, { status: newStatus })
  }

  return (
    <TaskContext.Provider value={{ tasks, addTask, editTask, deleteTask, toggleComplete, moveTask }}>
      {children}
    </TaskContext.Provider>
  )
}

export function useTasks() {
  return useContext(TaskContext)
}
