import { getDbPool } from './postgres.connection';
import Log from '../../util/logger';

/**
 * Fetch a single row
 */
export async function fetchOne<T>(
  query: string,
  params: any[] = []
): Promise<T | null> {
  Log.info(`DB FETCH ONE → ${query}`);

  const pool = getDbPool();
  const result = await pool.query(query, params);

  return result.rows.length > 0 ? (result.rows[0] as T) : null;
}

/**
 * Fetch multiple rows
 */
export async function fetchMany<T>(
  query: string,
  params: any[] = []
): Promise<T[]> {
  Log.info(`DB FETCH MANY → ${query}`);

  const pool = getDbPool();
  const result = await pool.query(query, params);

  return result.rows as T[];
}
