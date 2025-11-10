import pool from '../config/db.js';

export async function logAction({ user_id, action, details }) {
  const [result] = await pool.execute(
    'INSERT INTO logs (user_id, action, details) VALUES (?, ?, ?)',
    [user_id || null, action, typeof details === 'string' ? details : JSON.stringify(details || {})]
  );
  return { id: result.insertId };
}
