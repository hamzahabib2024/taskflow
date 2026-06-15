# TaskFlow ⚡

A smart, modern task management app built with React + Vite.

## Features

- **Authentication** — Signup / login stored in localStorage (no server needed)
- **Task Management** — Create, edit, delete, and complete tasks with title, description, due date, and priority
- **Kanban Board** — Three columns (To Do / In Progress / Done) with **drag-and-drop**
- **All Tasks View** — Grouped list view with live search and filters
- **Dashboard** — Stats overview with completion progress, recent tasks, and upcoming due dates
- **Dark Mode** — System-aware, toggleable from the sidebar
- **Toast Notifications** — Lightweight in-app alerts
- **Fully Responsive** — Works on mobile, tablet, and desktop

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | React 18 + Vite |
| Routing | React Router v6 |
| Styling | Tailwind CSS v3 |
| Icons | Lucide React |
| Dates | date-fns |
| Storage | localStorage |

## Project Structure

```
src/
├── components/
│   ├── auth/
│   │   └── ProtectedRoute.jsx       # Redirect unauthenticated users
│   ├── dashboard/
│   │   └── StatCard.jsx             # Metric card widget
│   ├── kanban/
│   │   └── KanbanColumn.jsx         # Drag-and-drop kanban column
│   ├── layout/
│   │   ├── AppLayout.jsx            # Shell with sidebar + mobile drawer
│   │   ├── Sidebar.jsx              # Navigation sidebar
│   │   └── ToastContainer.jsx       # Notification toasts
│   └── tasks/
│       ├── FilterBar.jsx            # Search + priority/status filters
│       ├── TaskCard.jsx             # Reusable task card (list + kanban)
│       └── TaskModal.jsx            # Create/edit task modal
├── context/
│   ├── AuthContext.jsx              # Auth state (signup, login, logout)
│   ├── TaskContext.jsx              # Task CRUD + localStorage persistence
│   └── ThemeContext.jsx             # Dark mode toggle
├── hooks/
│   ├── useNotifications.js          # Toast notification manager
│   └── useTaskFilters.js            # Search + filter logic
├── pages/
│   ├── AuthPage.jsx                 # Login / Signup screen
│   ├── BoardPage.jsx                # Kanban board page
│   ├── DashboardPage.jsx            # Overview dashboard
│   └── TasksPage.jsx                # All tasks list page
├── utils/
│   └── helpers.js                   # formatDate, PRIORITY_CONFIG, etc.
├── App.jsx                          # Root: providers + routes
├── main.jsx                         # React entry point
└── index.css                        # Tailwind + custom utilities
```

## Quick Start

### Prerequisites
- Node.js 18+
- npm 9+

### Installation

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open in browser
# http://localhost:5173
```

### Build for Production

```bash
npm run build
npm run preview   # preview the production build locally
```

## Usage

1. **Create an account** — Click "Create Account" on the login screen, or use the **demo credentials** link.
2. **Add tasks** — Click "New Task" from any page, or the "+" button in a Kanban column.
3. **Drag & drop** — Drag task cards between Kanban columns (desktop).
4. **Filter** — Use the search bar and dropdowns to filter by name, priority, or status.
5. **Dark mode** — Toggle from the bottom of the sidebar.

## Demo Credentials

After first run, click **"Fill demo credentials"** on the login page.  
Or create your own account — all data is stored locally in your browser.

---

Built with ❤️ using React + Vite + Tailwind CSS
