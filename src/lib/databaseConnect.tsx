import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.connectDatabase,
  ssl: {
    rejectUnauthorized: true,
  },
});

export default pool;
