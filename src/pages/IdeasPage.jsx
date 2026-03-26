import { AnimatePresence } from 'framer-motion'
import { Heart, Lightbulb, Trash2 } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useStudio } from '../context/StudioContext.jsx'
import { formatLongDate } from '../lib/formatters.js'

const statusOptions = ['Sketching', 'Designing', 'Ready to build']

const initialForm = {
  title: '',
  audience: '',
  vibe: '',
  summary: '',
  status: 'Sketching',
}

export default function IdeasPage() {
  const { ideas, createIdea, deleteIdea, updateIdea } = useStudio()
  const [form, setForm] = useState(initialForm)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const sortedIdeas = useMemo(
    () =>
      [...ideas].sort((a, b) => {
        if (a.isFavorite === b.isFavorite) {
          return b.updatedAt.localeCompare(a.updatedAt)
        }

        return Number(b.isFavorite) - Number(a.isFavorite)
      }),
    [ideas],
  )

  function updateForm(field, value) {
    setForm((current) => ({ ...current, [field]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setBusy(true)
    setError('')

    try {
      await createIdea(form)
      setForm(initialForm)
    } catch (submitError) {
      setError(submitError.message)
    } finally {
      setBusy(false)
    }
  }

  async function toggleFavorite(idea) {
    await updateIdea(idea.id, { isFavorite: !idea.isFavorite })
  }

  async function cycleStatus(idea) {
    const index = statusOptions.indexOf(idea.status)
    const nextStatus = statusOptions[(index + 1) % statusOptions.length]
    await updateIdea(idea.id, { status: nextStatus })
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
      <section className="rounded-[2rem] border border-ink-900/10 bg-paper-50/82 p-6 shadow-lg shadow-ink-900/6 dark:border-white/10 dark:bg-white/5">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-coral-500 text-paper-50">
            <Lightbulb className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-display text-3xl font-bold text-ink-900 dark:text-paper-50">
              Idea board
            </h2>
            <p className="text-sm text-ink-800/70 dark:text-paper-50/65">
              A simple, pretty place to capture website directions.
            </p>
          </div>
        </div>

        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-ink-900 dark:text-paper-50">
              Project title
            </span>
            <input
              required
              value={form.title}
              onChange={(event) => updateForm('title', event.target.value)}
              className="w-full rounded-2xl border border-ink-900/10 bg-white px-4 py-3 text-ink-900 outline-none transition focus:border-coral-500 focus:ring-4 focus:ring-coral-500/20 dark:border-white/10 dark:bg-white/6 dark:text-paper-50"
              placeholder="Weekend recipe club"
            />
          </label>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-ink-900 dark:text-paper-50">
                Audience
              </span>
              <input
                required
                value={form.audience}
                onChange={(event) => updateForm('audience', event.target.value)}
                className="w-full rounded-2xl border border-ink-900/10 bg-white px-4 py-3 text-ink-900 outline-none transition focus:border-coral-500 focus:ring-4 focus:ring-coral-500/20 dark:border-white/10 dark:bg-white/6 dark:text-paper-50"
                placeholder="Busy families"
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-ink-900 dark:text-paper-50">
                Vibe
              </span>
              <input
                required
                value={form.vibe}
                onChange={(event) => updateForm('vibe', event.target.value)}
                className="w-full rounded-2xl border border-ink-900/10 bg-white px-4 py-3 text-ink-900 outline-none transition focus:border-coral-500 focus:ring-4 focus:ring-coral-500/20 dark:border-white/10 dark:bg-white/6 dark:text-paper-50"
                placeholder="Warm, editorial, easy"
              />
            </label>
          </div>

          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-ink-900 dark:text-paper-50">
              Short summary
            </span>
            <textarea
              required
              rows="5"
              value={form.summary}
              onChange={(event) => updateForm('summary', event.target.value)}
              className="w-full rounded-2xl border border-ink-900/10 bg-white px-4 py-3 text-ink-900 outline-none transition focus:border-coral-500 focus:ring-4 focus:ring-coral-500/20 dark:border-white/10 dark:bg-white/6 dark:text-paper-50"
              placeholder="What makes this one special?"
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-ink-900 dark:text-paper-50">
              Stage
            </span>
            <select
              value={form.status}
              onChange={(event) => updateForm('status', event.target.value)}
              className="w-full rounded-2xl border border-ink-900/10 bg-white px-4 py-3 text-ink-900 outline-none transition focus:border-coral-500 focus:ring-4 focus:ring-coral-500/20 dark:border-white/10 dark:bg-white/6 dark:text-paper-50"
            >
              {statusOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>

          {error ? (
            <p className="rounded-2xl border border-coral-500/20 bg-coral-500/10 px-4 py-3 text-sm text-coral-600 dark:border-coral-500/30 dark:bg-coral-500/15 dark:text-coral-400">
              {error}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={busy}
            className="w-full rounded-2xl bg-ink-900 px-5 py-3 text-base font-semibold text-paper-50 transition hover:bg-ink-800 disabled:cursor-not-allowed disabled:opacity-70 dark:bg-coral-500 dark:hover:bg-coral-600"
          >
            {busy ? 'Saving your idea...' : 'Save idea'}
          </button>
        </form>
      </section>

      <section className="rounded-[2rem] border border-ink-900/10 bg-paper-50/82 p-6 shadow-lg shadow-ink-900/6 dark:border-white/10 dark:bg-white/5">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl font-bold text-ink-900 dark:text-paper-50">
              Saved concepts
            </h2>
            <p className="text-sm text-ink-800/70 dark:text-paper-50/65">
              Mark favorites and tap through the stages as your idea sharpens.
            </p>
          </div>
          <span className="rounded-full bg-teal-500/15 px-4 py-2 text-sm font-semibold text-teal-500">
            {ideas.length} total
          </span>
        </div>

        <AnimatePresence mode="popLayout">
          {sortedIdeas.length ? (
            <div className="mt-6 grid gap-4">
              {sortedIdeas.map((idea) => (
                <article
                  key={idea.id}
                  className="rounded-[1.6rem] border border-ink-900/10 bg-white/80 p-5 dark:border-white/10 dark:bg-white/6"
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-coral-500/12 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-coral-600 dark:bg-coral-500/15 dark:text-coral-400">
                          {idea.status}
                        </span>
                        {idea.isFavorite ? (
                          <span className="rounded-full bg-sun-500/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-sun-500">
                            Favorite
                          </span>
                        ) : null}
                      </div>
                      <h3 className="mt-4 font-display text-2xl font-bold text-ink-900 dark:text-paper-50">
                        {idea.title}
                      </h3>
                      <p className="mt-2 text-sm uppercase tracking-[0.2em] text-ink-800/55 dark:text-paper-50/55">
                        {idea.audience} • {idea.vibe}
                      </p>
                      <p className="mt-4 text-sm leading-6 text-ink-800/72 dark:text-paper-50/68">
                        {idea.summary}
                      </p>
                      <p className="mt-4 text-xs uppercase tracking-[0.18em] text-ink-800/55 dark:text-paper-50/52">
                        Updated {formatLongDate(idea.updatedAt)}
                      </p>
                    </div>

                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => toggleFavorite(idea)}
                        className="inline-flex h-11 items-center gap-2 rounded-full border border-ink-900/10 px-4 text-sm font-semibold text-ink-900 transition hover:bg-ink-900/5 dark:border-white/10 dark:text-paper-50 dark:hover:bg-white/8"
                      >
                        <Heart className={`h-4 w-4 ${idea.isFavorite ? 'fill-current text-coral-500' : ''}`} />
                        {idea.isFavorite ? 'Loved' : 'Favorite'}
                      </button>
                      <button
                        type="button"
                        onClick={() => cycleStatus(idea)}
                        className="inline-flex h-11 items-center rounded-full bg-ink-900 px-4 text-sm font-semibold text-paper-50 transition hover:bg-ink-800 dark:bg-teal-500 dark:text-ink-900 dark:hover:bg-teal-400"
                      >
                        Next stage
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteIdea(idea.id)}
                        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-coral-500/20 text-coral-600 transition hover:bg-coral-500/10 dark:border-coral-500/30 dark:text-coral-400 dark:hover:bg-coral-500/15"
                        aria-label={`Delete ${idea.title}`}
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
                No ideas saved yet
              </p>
              <p className="mt-3 text-sm leading-6 text-ink-800/72 dark:text-paper-50/65">
                Add your first concept on the left and this board turns into a gorgeous little planning wall.
              </p>
            </div>
          )}
        </AnimatePresence>
      </section>
    </div>
  )
}
