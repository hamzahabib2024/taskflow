import { format, isPast, isToday, parseISO } from 'date-fns'

/** Format a date string for display */
export function formatDate(dateStr) {
  if (!dateStr) return ''
  try {
    return format(parseISO(dateStr), 'MMM d, yyyy')
  } catch {
    return dateStr
  }
}

/** Return a CSS class based on due date urgency */
export function dueDateClass(dateStr) {
  if (!dateStr) return 'text-gray-400'
  try {
    const d = parseISO(dateStr)
    if (isPast(d) && !isToday(d)) return 'text-red-500 dark:text-red-400'
    if (isToday(d)) return 'text-amber-500 dark:text-amber-400'
    return 'text-gray-500 dark:text-gray-400'
  } catch {
    return 'text-gray-400'
  }
}

/** Priority label → display config */
export const PRIORITY_CONFIG = {
  low:    { label: 'Low',    dot: 'bg-blue-400',  badge: 'badge-low'    },
  medium: { label: 'Medium', dot: 'bg-amber-400', badge: 'badge-medium' },
  high:   { label: 'High',   dot: 'bg-red-400',   badge: 'badge-high'   },
}

/** Truncate text to maxLen characters */
export function truncate(str, maxLen = 80) {
  if (!str || str.length <= maxLen) return str
  return str.slice(0, maxLen) + '…'
}

/** Get user initials for avatar */
export function getInitials(name = '') {
  return name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()
}
