import { AnimatePresence } from 'framer-motion'
import {
  Home,
  Lightbulb,
  LogOut,
  Moon,
  Rocket,
  Sun,
  SquareCheckBig,
  WifiOff,
} from 'lucide-react'
import { createElement, useEffect, useMemo, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { useStudio } from '../context/StudioContext.jsx'

const links = [
  { to: '/', label: 'Overview', icon: Home },
  { to: '/ideas', label: 'Ideas', icon: Lightbulb },
  { to: '/launch-plan', label: 'Launch plan', icon: SquareCheckBig },
]

function NavButton({ to, label, icon }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${
          isActive
            ? 'bg-ink-900 text-paper-50 shadow-lg shadow-ink-900/10 dark:bg-paper-50 dark:text-ink-900'
            : 'text-ink-800/75 hover:bg-ink-900/5 dark:text-paper-50/75 dark:hover:bg-white/10'
        }`
      }
    >
      {createElement(icon, { className: 'h-4 w-4' })}
      {label}
    </NavLink>
  )
}

export default function AppLayout({ children }) {
  const { user, logout } = useAuth()
  const { connectionMessage } = useStudio()
  const [theme, setTheme] = useState(() => localStorage.getItem('feature-studio-theme') ?? 'light')
  const [isOnline, setIsOnline] = useState(() => navigator.onLine)

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', theme === 'dark')
    localStorage.setItem('feature-studio-theme', theme)
  }, [theme])

  useEffect(() => {
    function updateOnlineStatus() {
      setIsOnline(navigator.onLine)
    }

    window.addEventListener('online', updateOnlineStatus)
    window.addEventListener('offline', updateOnlineStatus)

    return () => {
      window.removeEventListener('online', updateOnlineStatus)
      window.removeEventListener('offline', updateOnlineStatus)
    }
  }, [])

  const statusMessage = useMemo(() => {
    if (!isOnline) {
      return "You're offline right now. Your data will be here when you reconnect."
    }

    if (connectionMessage) {
      return connectionMessage
    }

    return ''
  }, [connectionMessage, isOnline])

  return (
    <div className="min-h-screen px-4 py-4 sm:px-6 sm:py-6">
      <div className="mx-auto max-w-7xl">
        <header className="rounded-[2rem] border border-ink-900/10 bg-paper-50/85 px-5 py-5 shadow-xl shadow-ink-900/8 backdrop-blur dark:border-white/10 dark:bg-ink-900/80 dark:shadow-black/20">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-[1.3rem] bg-coral-500 text-2xl font-black text-paper-50 shadow-lg shadow-coral-500/30">
                F
              </div>
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-sun-500/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-sun-500 dark:bg-sun-500/20">
                  <Rocket className="h-3.5 w-3.5" />
                  Website demo
                </div>
                <h1 className="mt-2 font-display text-3xl font-bold text-ink-900 dark:text-paper-50">
                  Feature Studio
                </h1>
                <p className="text-sm text-ink-800/70 dark:text-paper-50/65">
                  Welcome back, {user?.email}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <nav className="flex flex-wrap gap-2">
                {links.map((link) => (
                  <NavButton key={link.to} {...link} />
                ))}
              </nav>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setTheme((current) => (current === 'light' ? 'dark' : 'light'))}
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-ink-900/10 bg-white/80 px-4 text-sm font-semibold text-ink-900 transition hover:bg-white dark:border-white/10 dark:bg-white/8 dark:text-paper-50 dark:hover:bg-white/12"
                >
                  {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
                  {theme === 'light' ? 'Dark mode' : 'Light mode'}
                </button>

                <button
                  type="button"
                  onClick={logout}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-ink-900 px-4 text-sm font-semibold text-paper-50 transition hover:bg-ink-800 dark:bg-coral-500 dark:hover:bg-coral-600"
                >
                  <LogOut className="h-4 w-4" />
                  Log out
                </button>
              </div>
            </div>
          </div>

          <AnimatePresence>
            {statusMessage ? (
              <div
                className="mt-4 flex items-center gap-3 rounded-[1.4rem] border border-sun-500/20 bg-sun-500/10 px-4 py-3 text-sm text-ink-900 dark:border-sun-500/30 dark:bg-sun-500/15 dark:text-paper-50"
              >
                <WifiOff className="h-4 w-4 shrink-0" />
                {statusMessage}
              </div>
            ) : null}
          </AnimatePresence>
        </header>

        <main className="mt-6">{children}</main>
      </div>
    </div>
  )
}
