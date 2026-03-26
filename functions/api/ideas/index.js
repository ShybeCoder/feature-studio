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

export async function onRequestGet(context) {
  const session = await requireUser(context)

  if (session.response) {
    return session.response
  }

  const { results } = await context.env.DB.prepare(
    `SELECT id, title, audience, vibe, summary, status, is_favorite, created_at, updated_at
     FROM ideas
     WHERE user_id = ?
     ORDER BY updated_at DESC`,
  )
    .bind(session.user.id)
    .all()

  return json({ ideas: results.map(mapIdea) })
}

export async function onRequestPost(context) {
  const session = await requireUser(context)

  if (session.response) {
    return session.response
  }

  const { title, audience, vibe, summary, status } = await context.request.json()

  if (!title || !audience || !vibe || !summary || !status) {
    return error('Please fill out every idea field.')
  }

  const id = crypto.randomUUID()
  const now = new Date().toISOString()

  await context.env.DB.prepare(
    `INSERT INTO ideas (
      id,
      user_id,
      title,
      audience,
      vibe,
      summary,
      status,
      is_favorite,
      created_at,
      updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
  )
    .bind(
      id,
      session.user.id,
      title.trim(),
      audience.trim(),
      vibe.trim(),
      summary.trim(),
      status.trim(),
      0,
      now,
      now,
    )
    .run()

  return json(
    {
      idea: mapIdea({
        id,
        title: title.trim(),
        audience: audience.trim(),
        vibe: vibe.trim(),
        summary: summary.trim(),
        status: status.trim(),
        is_favorite: 0,
        created_at: now,
        updated_at: now,
      }),
    },
    { status: 201 },
  )
}
