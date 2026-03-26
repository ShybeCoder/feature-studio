import {
  BarChart3,
  CheckCircle2,
  LockKeyhole,
  Rocket,
  Smartphone,
  Sparkles,
} from 'lucide-react'
import { createElement, useMemo, useState } from 'react'
import { useAuth } from '../context/AuthContext.jsx'

const highlights = [
  {
    title: 'Private accounts',
    description: 'Create a sign-in so your ideas stay personal and sync across devices.',
    icon: LockKeyhole,
    color: 'bg-coral-500',
  },
  {
    title: 'Saved planning tools',
    description: 'Track ideas, launch steps, and progress in one tidy place.',
    icon: CheckCircle2,
    color: 'bg-teal-500',
  },
  {
    title: 'Charts and dashboards',
    description: 'Turn everyday information into visuals that feel simple at a glance.',
    icon: BarChart3,
    color: 'bg-sun-500',
  },
  {
    title: 'Phone-friendly feel',
    description: 'Works beautifully in a browser and can live on your home screen like an app.',
    icon: Smartphone,
    color: 'bg-ink-900',
  },
]

const previewStats = [
  { label: 'Ideas saved', value: '12' },
  { label: 'Steps finished', value: '78%' },
  { label: 'Launches planned', value: '4' },
]

function StatTile({ label, value }) {
  return (
    <div className="rounded-2xl border border-ink-900/10 bg-white/75 p-4 dark:border-white/10 dark:bg-white/5">
      <p className="text-sm uppercase tracking-[0.22em] text-ink-800/60 dark:text-paper-50/55">
        {label}
      </p>
      <p className="mt-2 font-display text-3xl font-bold text-ink-900 dark:text-paper-50">
        {value}
      </p>
    </div>
  )
}

export default function AuthLanding() {
  const { login, register } = useAuth()
  const [mode, setMode] = useState('register')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const title = useMemo(
    () => (mode === 'register' ? 'Create account' : 'Log in'),
    [mode],
  )

  async function handleSubmit(event) {
    event.preventDefault()
    setBusy(true)
    setError('')

    try {
      const action = mode === 'register' ? register : login
      await action({ email, password })
    } catch (submitError) {
      setError(submitError.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 -z-10 h-[28rem] bg-[radial-gradient(circle_at_top,_rgba(255,107,74,0.18),_transparent_48%),radial-gradient(circle_at_top_right,_rgba(87,200,177,0.2),_transparent_28%)] dark:bg-[radial-gradient(circle_at_top,_rgba(255,107,74,0.12),_transparent_44%),radial-gradient(circle_at_top_right,_rgba(87,200,177,0.16),_transparent_24%)]" />
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col justify-center gap-12 px-6 py-10 lg:flex-row lg:items-center lg:px-10">
        <section className="w-full max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-coral-500/20 bg-coral-500/10 px-4 py-2 text-sm font-semibold text-coral-600 dark:border-coral-500/30 dark:bg-coral-500/15 dark:text-coral-500">
            <Sparkles className="h-4 w-4" />
            A little website that shows what I can build for you
          </div>
          <h1 className="mt-6 font-display text-5xl font-bold tracking-tight text-ink-900 sm:text-6xl dark:text-paper-50">
            Feature Studio
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-ink-800/80 dark:text-paper-50/72">
            This demo blends beautiful design with useful tools: private sign-in,
            saved ideas, progress tracking, charts, and a layout that feels just
            as good on your phone as it does on your laptop.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {highlights.map(({ title: highlightTitle, description, icon, color }) => (
              <div
                key={highlightTitle}
                className="rounded-[1.75rem] border border-ink-900/10 bg-white/70 p-5 shadow-lg shadow-ink-900/5 backdrop-blur dark:border-white/10 dark:bg-white/5 dark:shadow-black/10"
              >
                <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${color} text-paper-50`}>
                  {createElement(icon, { className: 'h-5 w-5' })}
                </div>
                <h2 className="mt-4 font-display text-xl font-bold text-ink-900 dark:text-paper-50">
                  {highlightTitle}
                </h2>
                <p className="mt-2 text-sm leading-6 text-ink-800/75 dark:text-paper-50/70">
                  {description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-[2rem] border border-ink-900/10 bg-ink-900 px-6 py-6 text-paper-50 shadow-xl shadow-ink-900/10 dark:border-white/10">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-paper-50/10">
                <Rocket className="h-6 w-6 text-sun-400" />
              </div>
              <div>
                <p className="font-display text-xl font-bold">Built like a real app</p>
                <p className="text-sm text-paper-50/70">
                  Sign in, save your own ideas, and explore the pieces that make modern websites feel special.
                </p>
              </div>
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {previewStats.map((stat) => (
                <StatTile key={stat.label} {...stat} />
              ))}
            </div>
          </div>
        </section>

        <section className="w-full max-w-md">
          <div className="rounded-[2rem] border border-ink-900/10 bg-paper-50/90 p-7 shadow-2xl shadow-ink-900/10 backdrop-blur dark:border-white/10 dark:bg-ink-900/85 dark:shadow-black/20">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-[1.2rem] bg-coral-500 text-2xl font-black text-paper-50">
                F
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-ink-900 dark:text-paper-50">
                  {title}
                </p>
                <p className="mt-1 text-sm text-ink-800/70 dark:text-paper-50/65">
                  Use this to step inside the demo and save your own data.
                </p>
              </div>
            </div>

            <div className="mt-6 inline-flex rounded-full bg-ink-900/5 p-1 dark:bg-white/10">
              <button
                type="button"
                onClick={() => setMode('register')}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  mode === 'register'
                    ? 'bg-ink-900 text-paper-50 dark:bg-paper-50 dark:text-ink-900'
                    : 'text-ink-800/70 dark:text-paper-50/70'
                }`}
              >
                Create account
              </button>
              <button
                type="button"
                onClick={() => setMode('login')}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  mode === 'login'
                    ? 'bg-ink-900 text-paper-50 dark:bg-paper-50 dark:text-ink-900'
                    : 'text-ink-800/70 dark:text-paper-50/70'
                }`}
              >
                Log in
              </button>
            </div>

            <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-ink-900 dark:text-paper-50">
                  Email
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="w-full rounded-2xl border border-ink-900/10 bg-white px-4 py-3 text-base text-ink-900 shadow-sm outline-none transition focus:border-coral-500 focus:ring-4 focus:ring-coral-500/20 dark:border-white/10 dark:bg-white/6 dark:text-paper-50"
                  placeholder="you@example.com"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-ink-900 dark:text-paper-50">
                  Password
                </span>
                <input
                  type="password"
                  required
                  minLength={8}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="w-full rounded-2xl border border-ink-900/10 bg-white px-4 py-3 text-base text-ink-900 shadow-sm outline-none transition focus:border-coral-500 focus:ring-4 focus:ring-coral-500/20 dark:border-white/10 dark:bg-white/6 dark:text-paper-50"
                  placeholder="At least 8 characters"
                />
              </label>

              {error ? (
                <p className="rounded-2xl border border-coral-500/20 bg-coral-500/10 px-4 py-3 text-sm text-coral-600 dark:border-coral-500/30 dark:bg-coral-500/15 dark:text-coral-400">
                  {error}
                </p>
              ) : null}

              <button
                type="submit"
                disabled={busy}
                className="w-full rounded-2xl bg-ink-900 px-5 py-3 text-base font-semibold text-paper-50 transition hover:bg-ink-800 disabled:cursor-not-allowed disabled:opacity-70 dark:bg-coral-500 dark:text-paper-50 dark:hover:bg-coral-600"
              >
                {busy ? 'Please wait...' : mode === 'register' ? 'Create my account' : 'Log me in'}
              </button>
            </form>

            <p className="mt-4 text-sm text-ink-800/70 dark:text-paper-50/60">
              Your information stays behind your login, so this feels like a real private app instead of a throwaway demo.
            </p>
          </div>
        </section>
      </div>
    </main>
  )
}
