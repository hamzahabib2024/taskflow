import { useState, useCallback } from 'react'

let idCounter = 0

/**
 * Simple toast notification system.
 * Returns { notifications, notify, dismiss }
 * notify(message, type) — type: 'success' | 'error' | 'info'
 */
export function useNotifications() {
  const [notifications, setNotifications] = useState([])

  const dismiss = useCallback((id) => {
    setNotifications(prev => prev.filter(n => n.id !== id))
  }, [])

  const notify = useCallback((message, type = 'info') => {
    const id = ++idCounter
    setNotifications(prev => [...prev, { id, message, type }])
    setTimeout(() => dismiss(id), 3500)
  }, [dismiss])

  return { notifications, notify, dismiss }
}
