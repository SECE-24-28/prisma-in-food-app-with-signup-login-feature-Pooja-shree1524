import { Pool } from "pg";

const pool = new Pool({
  user: "postgres",
  password:"poojashree15@",
  host: "localhost",
  port: 5432,
  database: "food_delivery_app",
});

export async function query(text: string, params?: any[]) {
  const start = Date.now();
  try {
    const result = await pool.query(text, params);
    const duration = Date.now() - start;
    console.log("Executed query", { text, duration, rows: result.rowCount });
    return result;
  } catch (error) {
    console.error("Database error", error);
    throw error;
  }
}

export default pool;
