import * as dotenv from 'dotenv';
import * as path from 'path';
import Log from '../../util/logger';

export function loadEnv(): void {
  const env = process.env.ENV || 'qa';

  const envPath = path.resolve(process.cwd(), '.env');

  dotenv.config({ path: envPath });

  Log.info(`ENV loaded → ${envPath}`);
}
