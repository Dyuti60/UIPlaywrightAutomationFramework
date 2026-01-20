import dotenv from 'dotenv';
import path from 'path';
import Log from '../../util/logger';
/**
 * Load .env file
 * This must execute before any test or browser starts
 */
dotenv.config({
  path: path.resolve(process.cwd(), '.env')
  
});
Log.info(`ENV loaded → ${path.resolve(process.cwd(), '.env')}`);
/**
 * Typed env access (safe)
 */
export const ENV = {
  TEST_ENV: process.env.ENV || 'local',
  BASE_URL: process.env.BASE_URL || '',
  BASE_API_URL: process.env.BASE_API_URL || '',
  HEADLESS: process.env.HEADLESS === 'true',
  BROWSER: process.env.BROWSER || 'chromium',
  DEFAULT_TIMEOUT: Number(process.env.DEFAULT_TIMEOUT || 30000),
  PG_HOST: process.env.PG_HOST,
  PG_PORT: process.env.PG_PORT,
  PG_DATABASE:process.env.PG_DATABASE,
  PG_USER:process.env.PG_USER,
  PG_PASSWORD:process.env.PG_PASSWORD,
  PG_SSL:process.env.PG_SSL
};
