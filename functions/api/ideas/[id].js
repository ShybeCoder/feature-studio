import { requireUser } from '../../_lib/auth.js'
import { error, json } from '../../_lib/response.js'

function mapIdea(record) {
  return {
    id: record.id,
    title: record.title,
    audience: record.audience,
    vibe: record.vibe,
    summary: record.summary,
    status: record.status,
    isFavorite: Boolean(record.is_favorite),
    createdAt: record.created_at,
    updatedAt: record.updated_at,
  }
}

async function getIdea(context, userId, ideaId) {
  return context.env.DB.prepare(
    `SELECT id, title, audience, vibe, summary, status, is_favorite, created_at, updated_at
     FROM ideas
     WHERE id = ? AND user_id = ?`,
  )
    .bind(ideaId, userId)
    .first()
}

export async function onRequestPut(context) {
  const session = await requireUser(context)

  if (session.response) {
    return session.response
  }

  const ideaId = context.params.id
  const existingIdea = await getIdea(context, session.user.id, ideaId)

  if (!existingIdea) {
    return error('Idea not found.', 404)
  }

  const payload = await context.request.json()
  const nextIdea = {
    ...existingIdea,
    status: payload.status?.trim() ?? existingIdea.status,
    is_favorite:
      typeof payload.isFavorite === 'boolean'
        ? Number(payload.isFavorite)
        : existingIdea.is_favorite,
    updated_at: new Date().toISOString(),
  }

  await context.env.DB.prepare(
    `UPDATE ideas
     SET status = ?, is_favorite = ?, updated_at = ?
     WHERE id = ? AND user_id = ?`,
  )
    .bind(
      nextIdea.status,
      nextIdea.is_favorite,
      nextIdea.updated_at,
      ideaId,
      session.user.id,
    )
    .run()

  return json({
    idea: mapIdea({
      ...existingIdea,
      ...nextIdea,
    }),
  })
}

export async function onRequestDelete(context) {
  const session = await requireUser(context)

  if (session.response) {
    return session.response
  }

  await context.env.DB.prepare('DELETE FROM ideas WHERE id = ? AND user_id = ?')
    .bind(context.params.id, session.user.id)
    .run()

  return json({ success: true })
}
