import { CheckCircle, XCircle, Info, X } from 'lucide-react'

const ICONS = {
  success: <CheckCircle size={16} className="text-green-500 flex-shrink-0" />,
  error:   <XCircle    size={16} className="text-red-500   flex-shrink-0" />,
  info:    <Info       size={16} className="text-blue-500  flex-shrink-0" />,
}

/** Renders a single toast */
function Toast({ notification, onDismiss }) {
  const { id, message, type } = notification
  return (
    <div className="flex items-center gap-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700
                    shadow-lg rounded-xl px-4 py-3 max-w-xs w-full animate-slide-in">
      {ICONS[type] || ICONS.info}
      <p className="text-sm text-gray-700 dark:text-gray-200 flex-1">{message}</p>
      <button onClick={() => onDismiss(id)} className="btn-ghost !p-1">
        <X size={14} />
      </button>
    </div>
  )
}

/** Container rendered at top-level; receives the notifications array */
export default function ToastContainer({ notifications, onDismiss }) {
  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 items-end">
      {notifications.map(n => (
        <Toast key={n.id} notification={n} onDismiss={onDismiss} />
      ))}
    </div>
  )
}
