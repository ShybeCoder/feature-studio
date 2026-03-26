import {
  BarChart3,
  CheckCircle2,
  Heart,
  Lightbulb,
  Sparkles,
  TrendingUp,
} from 'lucide-react'
import { createElement } from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from 'recharts'
import { Link } from 'react-router-dom'
import { useStudio } from '../context/StudioContext.jsx'
import { formatDateLabel, getDueDateLabel } from '../lib/formatters.js'

function MetricCard({ icon, label, value, accent }) {
  return (
    <div className="rounded-[1.8rem] border border-ink-900/10 bg-paper-50/80 p-5 shadow-lg shadow-ink-900/6 dark:border-white/10 dark:bg-white/5">
      <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${accent} text-paper-50`}>
        {createElement(icon, { className: 'h-5 w-5' })}
      </div>
      <p className="mt-4 text-sm uppercase tracking-[0.2em] text-ink-800/60 dark:text-paper-50/55">
        {label}
      </p>
      <p className="mt-2 font-display text-4xl font-bold text-ink-900 dark:text-paper-50">
        {value}
      </p>
    </div>
  )
}

export default function DashboardPage() {
  const { ideas, tasks, loading } = useStudio()

  const completeTasks = tasks.filter((task) => task.isDone)
  const favoriteIdeas = ideas.filter((idea) => idea.isFavorite)
  const pendingTasks = tasks.filter((task) => !task.isDone)
  const progress = tasks.length ? Math.round((completeTasks.length / tasks.length) * 100) : 0

  const chartData = [
    { name: 'Ideas', value: ideas.length, color: '#ff6b4a' },
    { name: 'Favorites', value: favoriteIdeas.length, color: '#57c8b1' },
    { name: 'Done', value: completeTasks.length, color: '#ffc96b' },
  ]

  return (
    <div className="grid gap-6">
      <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-[2rem] border border-ink-900/10 bg-ink-900 p-7 text-paper-50 shadow-2xl shadow-ink-900/15 dark:border-white/10">
          <div className="inline-flex items-center gap-2 rounded-full bg-paper-50/10 px-4 py-2 text-sm font-semibold">
            <Sparkles className="h-4 w-4 text-sun-400" />
            A polished little tour of what I can build
          </div>
          <h2 className="mt-5 font-display text-4xl font-bold leading-tight">
            Beautiful design in front, useful tools underneath.
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-paper-50/75">
            This dashboard shows private saved content, visual progress, mobile-friendly navigation,
            and an app-like experience that still works perfectly in a regular browser.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/ideas"
              className="rounded-full bg-coral-500 px-5 py-3 text-sm font-semibold text-paper-50 transition hover:bg-coral-600"
            >
              Add an idea
            </Link>
            <Link
              to="/launch-plan"
              className="rounded-full border border-paper-50/20 px-5 py-3 text-sm font-semibold text-paper-50 transition hover:bg-paper-50/10"
            >
              Plan a launch
            </Link>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          <MetricCard icon={Lightbulb} label="Ideas saved" value={ideas.length} accent="bg-coral-500" />
          <MetricCard icon={Heart} label="Favorites" value={favoriteIdeas.length} accent="bg-teal-500" />
          <MetricCard icon={CheckCircle2} label="Launch progress" value={`${progress}%`} accent="bg-sun-500" />
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1fr_1fr]">
        <article className="rounded-[2rem] border border-ink-900/10 bg-paper-50/82 p-6 shadow-lg shadow-ink-900/6 dark:border-white/10 dark:bg-white/5">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-500 text-paper-50">
              <BarChart3 className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-2xl font-bold text-ink-900 dark:text-paper-50">
                At-a-glance overview
              </h3>
              <p className="text-sm text-ink-800/70 dark:text-paper-50/65">
                Numbers become easier to read when they look this friendly.
              </p>
            </div>
          </div>

          <div className="mt-6 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} barSize={44}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(21, 36, 59, 0.12)" />
                <XAxis dataKey="name" stroke="currentColor" />
                <YAxis allowDecimals={false} stroke="currentColor" />
                <Bar dataKey="value" radius={[18, 18, 0, 0]}>
                  {chartData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="rounded-[2rem] border border-ink-900/10 bg-paper-50/82 p-6 shadow-lg shadow-ink-900/6 dark:border-white/10 dark:bg-white/5">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-coral-500 text-paper-50">
              <TrendingUp className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-2xl font-bold text-ink-900 dark:text-paper-50">
                Coming up next
              </h3>
              <p className="text-sm text-ink-800/70 dark:text-paper-50/65">
                A quick snapshot of your unfinished launch steps.
              </p>
            </div>
          </div>

          {loading ? (
            <p className="mt-8 text-sm text-ink-800/70 dark:text-paper-50/65">Loading your saved pieces...</p>
          ) : pendingTasks.length ? (
            <div className="mt-6 space-y-3">
              {pendingTasks.slice(0, 4).map((task) => (
                <div
                  key={task.id}
                  className="rounded-[1.4rem] border border-ink-900/10 bg-white/80 p-4 dark:border-white/10 dark:bg-white/6"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-semibold text-ink-900 dark:text-paper-50">{task.title}</p>
                      <p className="mt-1 text-sm text-ink-800/70 dark:text-paper-50/65">
                        {task.category} • {getDueDateLabel(task.dueDate)}
                      </p>
                    </div>
                    <span className="rounded-full bg-sun-500/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-sun-500">
                      {task.priority}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-6 rounded-[1.6rem] border border-dashed border-ink-900/15 bg-white/55 p-6 dark:border-white/15 dark:bg-white/4">
              <p className="font-display text-xl font-bold text-ink-900 dark:text-paper-50">
                Nothing in the queue yet
              </p>
              <p className="mt-2 text-sm leading-6 text-ink-800/70 dark:text-paper-50/65">
                Add a few launch steps and this area becomes your quick daily guide.
              </p>
            </div>
          )}
        </article>
      </section>

      <section className="rounded-[2rem] border border-ink-900/10 bg-paper-50/82 p-6 shadow-lg shadow-ink-900/6 dark:border-white/10 dark:bg-white/5">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h3 className="font-display text-2xl font-bold text-ink-900 dark:text-paper-50">
              Favorite ideas
            </h3>
            <p className="text-sm text-ink-800/70 dark:text-paper-50/65">
              Save the concepts you want to come back to first.
            </p>
          </div>
          <Link
            to="/ideas"
            className="rounded-full border border-ink-900/10 px-4 py-2 text-sm font-semibold text-ink-900 transition hover:bg-ink-900/5 dark:border-white/10 dark:text-paper-50 dark:hover:bg-white/8"
          >
            View all ideas
          </Link>
        </div>

        {favoriteIdeas.length ? (
          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {favoriteIdeas.slice(0, 3).map((idea) => (
              <div
                key={idea.id}
                className="rounded-[1.6rem] border border-ink-900/10 bg-white/80 p-5 dark:border-white/10 dark:bg-white/6"
              >
                <div className="inline-flex rounded-full bg-coral-500/12 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-coral-600 dark:bg-coral-500/15 dark:text-coral-400">
                  {idea.status}
                </div>
                <h4 className="mt-4 font-display text-xl font-bold text-ink-900 dark:text-paper-50">
                  {idea.title}
                </h4>
                <p className="mt-2 text-sm leading-6 text-ink-800/70 dark:text-paper-50/65">
                  {idea.summary}
                </p>
                <p className="mt-4 text-xs uppercase tracking-[0.2em] text-ink-800/55 dark:text-paper-50/55">
                  {idea.audience} • {formatDateLabel(idea.updatedAt)}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-[1.6rem] border border-dashed border-ink-900/15 bg-white/55 p-6 dark:border-white/15 dark:bg-white/4">
            <p className="font-display text-xl font-bold text-ink-900 dark:text-paper-50">
              Your favorite ideas will land here
            </p>
            <p className="mt-2 text-sm leading-6 text-ink-800/70 dark:text-paper-50/65">
              Mark a concept as a favorite and it becomes part of this quick-glance showcase.
            </p>
          </div>
        )}
      </section>
    </div>
  )
}
