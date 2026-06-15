import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { TaskProvider } from './context/TaskContext'
import { ThemeProvider } from './context/ThemeContext'
import { useNotifications } from './hooks/useNotifications'
import ProtectedRoute from './components/auth/ProtectedRoute'
import AppLayout from './components/layout/AppLayout'
import ToastContainer from './components/layout/ToastContainer'
import AuthPage from './pages/AuthPage'
import DashboardPage from './pages/DashboardPage'
import BoardPage from './pages/BoardPage'
import TasksPage from './pages/TasksPage'

/**
 * Inner app that has access to auth (for TaskProvider).
 * We keep notify here so it's shared across all pages.
 */
function InnerApp() {
  const { notifications, notify, dismiss } = useNotifications()

  return (
    <TaskProvider>
      <Routes>
        {/* Public */}
        <Route path="/login" element={<AuthPage />} />

        {/* Protected layout */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <AppLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<DashboardPage notify={notify} />} />
          <Route path="board"     element={<BoardPage     notify={notify} />} />
          <Route path="tasks"     element={<TasksPage     notify={notify} />} />
        </Route>

        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>

      {/* Toast notifications overlay */}
      <ToastContainer notifications={notifications} onDismiss={dismiss} />
    </TaskProvider>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <InnerApp />
      </AuthProvider>
    </ThemeProvider>
  )
}
