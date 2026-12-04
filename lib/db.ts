import { Pool } from 'pg'

const globalForPool = globalThis as typeof globalThis & { trexoEdgePool?: Pool }

export const pool =
  globalForPool.trexoEdgePool ??
  new Pool({ connectionString: process.env.DATABASE_URL, max: 5 })

if (process.env.NODE_ENV !== 'production') {
  globalForPool.trexoEdgePool = pool
}
