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

async function getTask(context, userId, taskId) {
  return context.env.DB.prepare(
    `SELECT id, title, category, priority, due_date, notes, is_done, created_at, updated_at
     FROM launch_tasks
     WHERE id = ? AND user_id = ?`,
  )
    .bind(taskId, userId)
    .first()
}

export async function onRequestPut(context) {
  const session = await requireUser(context)

  if (session.response) {
    return session.response
  }

  const taskId = context.params.id
  const existingTask = await getTask(context, session.user.id, taskId)

  if (!existingTask) {
    return error('Launch step not found.', 404)
  }

  const payload = await context.request.json()
  const nextTask = {
    ...existingTask,
    is_done:
      typeof payload.isDone === 'boolean'
        ? Number(payload.isDone)
        : existingTask.is_done,
    updated_at: new Date().toISOString(),
  }

  await context.env.DB.prepare(
    `UPDATE launch_tasks
     SET is_done = ?, updated_at = ?
     WHERE id = ? AND user_id = ?`,
  )
    .bind(nextTask.is_done, nextTask.updated_at, taskId, session.user.id)
    .run()

  return json({
    task: mapTask({
      ...existingTask,
      ...nextTask,
    }),
  })
}

export async function onRequestDelete(context) {
  const session = await requireUser(context)

  if (session.response) {
    return session.response
  }

  await context.env.DB.prepare('DELETE FROM launch_tasks WHERE id = ? AND user_id = ?')
    .bind(context.params.id, session.user.id)
    .run()

  return json({ success: true })
}
