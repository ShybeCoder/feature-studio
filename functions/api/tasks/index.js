import { requireUser } from '../../_lib/auth.js'
import { error, json } from '../../_lib/response.js'

function mapTask(record) {
  return {
    id: record.id,
    title: record.title,
    category: record.category,
    priority: record.priority,
    dueDate: record.due_date,
    notes: record.notes,
    isDone: Boolean(record.is_done),
    createdAt: record.created_at,
    updatedAt: record.updated_at,
  }
}

export async function onRequestGet(context) {
  const session = await requireUser(context)

  if (session.response) {
    return session.response
  }

  const { results } = await context.env.DB.prepare(
    `SELECT id, title, category, priority, due_date, notes, is_done, created_at, updated_at
     FROM launch_tasks
     WHERE user_id = ?
     ORDER BY is_done ASC, created_at DESC`,
  )
    .bind(session.user.id)
    .all()

  return json({ tasks: results.map(mapTask) })
}

export async function onRequestPost(context) {
  const session = await requireUser(context)

  if (session.response) {
    return session.response
  }

  const { title, category, priority, dueDate, notes = '' } = await context.request.json()

  if (!title || !category || !priority) {
    return error('Please add a title, category, and priority.')
  }

  const id = crypto.randomUUID()
  const now = new Date().toISOString()

  await context.env.DB.prepare(
    `INSERT INTO launch_tasks (
      id,
      user_id,
      title,
      category,
      priority,
      due_date,
      notes,
      is_done,
      created_at,
      updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
  )
    .bind(
      id,
      session.user.id,
      title.trim(),
      category.trim(),
      priority.trim(),
      dueDate || null,
      notes.trim(),
      0,
      now,
      now,
    )
    .run()

  return json(
    {
      task: mapTask({
        id,
        title: title.trim(),
        category: category.trim(),
        priority: priority.trim(),
        due_date: dueDate || null,
        notes: notes.trim(),
        is_done: 0,
        created_at: now,
        updated_at: now,
      }),
    },
    { status: 201 },
  )
}
