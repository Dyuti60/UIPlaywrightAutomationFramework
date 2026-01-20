import { Pool } from 'pg';
import Log from '../../util/logger';

let pool: Pool | null = null;

export function getDbPool(): Pool {
  if (!pool) {
    pool = new Pool({
      host: process.env.PG_HOST,
      port: Number(process.env.PG_PORT || 5432),
      database: process.env.PG_DATABASE,
      user: process.env.PG_USER,
      password: process.env.PG_PASSWORD,
      ssl: process.env.PG_SSL === 'true'
        ? { rejectUnauthorized: false }
        : false
    });

    Log.info('PostgreSQL DB connection initialized');
  }
  return pool;
}
