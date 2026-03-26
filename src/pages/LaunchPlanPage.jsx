import { CalendarDays, CheckCircle2, SquareCheckBig, Trash2 } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useStudio } from '../context/StudioContext.jsx'
import { getDueDateLabel } from '../lib/formatters.js'

const initialForm = {
  title: '',
  category: 'Design',
  priority: 'Medium',
  dueDate: '',
  notes: '',
}

const categories = ['Design', 'Words', 'Photos', 'Launch', 'Nice extras']
const priorities = ['Low', 'Medium', 'High']
const priorityRank = {
  High: 0,
  Medium: 1,
  Low: 2,
}

function ProgressPill({ complete, total }) {
  const value = total ? Math.round((complete / total) * 100) : 0

  return (
    <div className="rounded-[1.8rem] border border-ink-900/10 bg-white/75 p-5 dark:border-white/10 dark:bg-white/6">
      <p className="text-sm uppercase tracking-[0.2em] text-ink-800/60 dark:text-paper-50/55">
        Completed
      </p>
      <p className="mt-3 font-display text-4xl font-bold text-ink-900 dark:text-paper-50">
        {value}%
      </p>
      <div className="mt-4 h-3 overflow-hidden rounded-full bg-ink-900/10 dark:bg-white/10">
        <div
          className="h-full rounded-full bg-teal-500 transition-all duration-300"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  )
}

export default function LaunchPlanPage() {
  const { tasks, createTask, deleteTask, updateTask } = useStudio()
  const [form, setForm] = useState(initialForm)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const sortedTasks = useMemo(
    () =>
      [...tasks].sort((a, b) => {
        if (a.isDone === b.isDone) {
          return priorityRank[a.priority] - priorityRank[b.priority]
        }

        return Number(a.isDone) - Number(b.isDone)
      }),
    [tasks],
  )

  const completeTasks = tasks.filter((task) => task.isDone)

  function updateForm(field, value) {
    setForm((current) => ({ ...current, [field]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setBusy(true)
    setError('')

    try {
      await createTask(form)
      setForm(initialForm)
    } catch (submitError) {
      setError(submitError.message)
    } finally {
      setBusy(false)
    }
  }

  async function toggleTask(task) {
    await updateTask(task.id, { isDone: !task.isDone })
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[0.92fr_1.08fr]">
      <section className="rounded-[2rem] border border-ink-900/10 bg-paper-50/82 p-6 shadow-lg shadow-ink-900/6 dark:border-white/10 dark:bg-white/5">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-500 text-paper-50">
            <SquareCheckBig className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-display text-3xl font-bold text-ink-900 dark:text-paper-50">
              Launch plan
            </h2>
            <p className="text-sm text-ink-800/70 dark:text-paper-50/65">
              A friendly checklist for getting a site ready to share.
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <ProgressPill complete={completeTasks.length} total={tasks.length} />
          <div className="rounded-[1.8rem] border border-ink-900/10 bg-ink-900 p-5 text-paper-50 dark:border-white/10">
            <p className="text-sm uppercase tracking-[0.2em] text-paper-50/60">
              Open items
            </p>
            <p className="mt-3 font-display text-4xl font-bold">
              {tasks.length - completeTasks.length}
            </p>
            <p className="mt-4 text-sm text-paper-50/70">
              The list below makes it easy to see what still needs attention.
            </p>
          </div>
        </div>

        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-ink-900 dark:text-paper-50">
              Step title
            </span>
            <input
              required
              value={form.title}
              onChange={(event) => updateForm('title', event.target.value)}
              className="w-full rounded-2xl border border-ink-900/10 bg-white px-4 py-3 text-ink-900 outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-500/20 dark:border-white/10 dark:bg-white/6 dark:text-paper-50"
              placeholder="Write the welcome message"
            />
          </label>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-ink-900 dark:text-paper-50">
                Category
              </span>
              <select
                value={form.category}
                onChange={(event) => updateForm('category', event.target.value)}
                className="w-full rounded-2xl border border-ink-900/10 bg-white px-4 py-3 text-ink-900 outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-500/20 dark:border-white/10 dark:bg-white/6 dark:text-paper-50"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-ink-900 dark:text-paper-50">
                Priority
              </span>
              <select
                value={form.priority}
                onChange={(event) => updateForm('priority', event.target.value)}
                className="w-full rounded-2xl border border-ink-900/10 bg-white px-4 py-3 text-ink-900 outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-500/20 dark:border-white/10 dark:bg-white/6 dark:text-paper-50"
              >
                {priorities.map((priority) => (
                  <option key={priority} value={priority}>
                    {priority}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-ink-900 dark:text-paper-50">
              Due date
            </span>
            <input
              type="date"
              value={form.dueDate}
              onChange={(event) => updateForm('dueDate', event.target.value)}
              className="w-full rounded-2xl border border-ink-900/10 bg-white px-4 py-3 text-ink-900 outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-500/20 dark:border-white/10 dark:bg-white/6 dark:text-paper-50"
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-ink-900 dark:text-paper-50">
              Notes
            </span>
            <textarea
              rows="4"
              value={form.notes}
              onChange={(event) => updateForm('notes', event.target.value)}
              className="w-full rounded-2xl border border-ink-900/10 bg-white px-4 py-3 text-ink-900 outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-500/20 dark:border-white/10 dark:bg-white/6 dark:text-paper-50"
              placeholder="What should happen here?"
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
            className="w-full rounded-2xl bg-ink-900 px-5 py-3 text-base font-semibold text-paper-50 transition hover:bg-ink-800 disabled:cursor-not-allowed disabled:opacity-70 dark:bg-teal-500 dark:text-ink-900 dark:hover:bg-teal-400"
          >
            {busy ? 'Saving your step...' : 'Add launch step'}
          </button>
        </form>
      </section>

      <section className="rounded-[2rem] border border-ink-900/10 bg-paper-50/82 p-6 shadow-lg shadow-ink-900/6 dark:border-white/10 dark:bg-white/5">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl font-bold text-ink-900 dark:text-paper-50">
              Saved checklist
            </h2>
            <p className="text-sm text-ink-800/70 dark:text-paper-50/65">
              Tick things off as the site gets closer to launch day.
            </p>
          </div>
          <div className="rounded-full bg-sun-500/15 px-4 py-2 text-sm font-semibold text-sun-500">
            {completeTasks.length}/{tasks.length || 0} done
          </div>
        </div>

        {sortedTasks.length ? (
          <div className="mt-6 grid gap-4">
            {sortedTasks.map((task) => (
              <article
                key={task.id}
                className={`rounded-[1.6rem] border p-5 transition ${
                  task.isDone
                    ? 'border-teal-500/20 bg-teal-500/10 dark:border-teal-500/25 dark:bg-teal-500/12'
                    : 'border-ink-900/10 bg-white/80 dark:border-white/10 dark:bg-white/6'
                }`}
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-ink-900/7 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-ink-800/65 dark:bg-white/10 dark:text-paper-50/65">
                        {task.category}
                      </span>
                      <span className="rounded-full bg-sun-500/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-sun-500">
                        {task.priority}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-bold text-ink-900 dark:text-paper-50">
                      {task.title}
                    </h3>
                    <p className="mt-2 flex items-center gap-2 text-sm text-ink-800/70 dark:text-paper-50/65">
                      <CalendarDays className="h-4 w-4" />
                      {getDueDateLabel(task.dueDate)}
                    </p>
                    {task.notes ? (
                      <p className="mt-4 text-sm leading-6 text-ink-800/72 dark:text-paper-50/68">
                        {task.notes}
                      </p>
                    ) : null}
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => toggleTask(task)}
                      className="inline-flex h-11 items-center gap-2 rounded-full bg-ink-900 px-4 text-sm font-semibold text-paper-50 transition hover:bg-ink-800 dark:bg-paper-50 dark:text-ink-900 dark:hover:bg-paper-100"
                    >
                      <CheckCircle2 className="h-4 w-4" />
                      {task.isDone ? 'Mark open' : 'Mark done'}
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteTask(task.id)}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-coral-500/20 text-coral-600 transition hover:bg-coral-500/10 dark:border-coral-500/30 dark:text-coral-400 dark:hover:bg-coral-500/15"
                      aria-label={`Delete ${task.title}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-[1.8rem] border border-dashed border-ink-900/15 bg-white/55 p-8 text-center dark:border-white/15 dark:bg-white/4">
            <p className="font-display text-2xl font-bold text-ink-900 dark:text-paper-50">
              Your checklist starts empty
            </p>
            <p className="mt-3 text-sm leading-6 text-ink-800/72 dark:text-paper-50/65">
              Add a few launch steps and this becomes a calm, satisfying progress board.
            </p>
          </div>
        )}
      </section>
    </div>
  )
}
