import { PGlite } from '@electric-sql/pglite'
import type { NoteRecord, WorkspaceSnapshot } from '@/lib/types'

const DB_URL = 'idb://aether-workspace'

const seedNotes: NoteRecord[] = [
  {
    id: 'systems-brief',
    title: 'Systems Brief',
    body: 'Local-first architecture means the board state should survive refreshes before any backend ever matters.',
    x: 320,
    y: 280,
    width: 300,
    height: 200,
    tone: 'glow',
    cluster: 'systems',
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'motion-study',
    title: 'Motion Study',
    body: 'Use compositor-safe transforms for cards and reserve React work for intent, not every pixel of drag.',
    x: 760,
    y: 210,
    width: 288,
    height: 188,
    tone: 'sea',
    cluster: 'motion',
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'research-loop',
    title: 'Research Loop',
    body: 'Semantic proximity can steer default layout suggestions while users keep final authorship over placement.',
    x: 560,
    y: 540,
    width: 312,
    height: 196,
    tone: 'ember',
    cluster: 'ai',
    updatedAt: new Date().toISOString(),
  },
]

let dbPromise: Promise<PGlite> | null = null

async function getDb() {
  if (!dbPromise) {
    dbPromise = (async () => {
      const db = new PGlite(DB_URL)
      await db.query(`
        create table if not exists notes (
          id text primary key,
          title text not null,
          body text not null,
          x real not null,
          y real not null,
          width real not null,
          height real not null,
          tone text not null,
          cluster text not null,
          updated_at text not null
        );
      `)
      await db.query(`
        create table if not exists board_state (
          id integer primary key,
          viewport_x real not null,
          viewport_y real not null,
          updated_at text not null
        );
      `)
      return db
    })()
  }

  return dbPromise
}

export async function loadWorkspaceSnapshot(): Promise<WorkspaceSnapshot> {
  const db = await getDb()
  const notesResult = await db.query<{
    id: string
    title: string
    body: string
    x: number
    y: number
    width: number
    height: number
    tone: NoteRecord['tone']
    cluster: string
    updated_at: string
  }>('select * from notes order by updated_at desc;')
  const viewportResult = await db.query<{ viewport_x: number; viewport_y: number }>(
    'select viewport_x, viewport_y from board_state where id = 1 limit 1;',
  )

  return {
    notes:
      notesResult.rows.length > 0
        ? notesResult.rows.map((row) => ({
            id: row.id,
            title: row.title,
            body: row.body,
            x: Number(row.x),
            y: Number(row.y),
            width: Number(row.width),
            height: Number(row.height),
            tone: row.tone,
            cluster: row.cluster,
            updatedAt: row.updated_at,
          }))
        : seedNotes,
    viewport: viewportResult.rows[0]
      ? {
          x: Number(viewportResult.rows[0].viewport_x),
          y: Number(viewportResult.rows[0].viewport_y),
        }
      : { x: -120, y: -90 },
  }
}

export async function saveWorkspaceSnapshot(snapshot: WorkspaceSnapshot) {
  const db = await getDb()
  await db.query('delete from notes;')

  for (const note of snapshot.notes) {
    await db.query(
      `
        insert into notes (id, title, body, x, y, width, height, tone, cluster, updated_at)
        values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10);
      `,
      [
        note.id,
        note.title,
        note.body,
        note.x,
        note.y,
        note.width,
        note.height,
        note.tone,
        note.cluster,
        note.updatedAt,
      ],
    )
  }

  await db.query('delete from board_state where id = 1;')
  await db.query(
    `
      insert into board_state (id, viewport_x, viewport_y, updated_at)
      values (1, $1, $2, $3);
    `,
    [snapshot.viewport.x, snapshot.viewport.y, new Date().toISOString()],
  )
}
