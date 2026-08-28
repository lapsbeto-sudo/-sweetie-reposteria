import pg from 'pg'

console.log('DATABASE_URL configurada:', process.env.DATABASE_URL ? 'SI' : 'NO')

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
})

export default pool
