import pool from '../config/db.js';

export async function createUser({ name, email, passwordHash, role, contact, preferences }) {
  const [result] = await pool.execute(
    'INSERT INTO users (name, email, password_hash, role, contact, preferences) VALUES (?, ?, ?, ?, ?, ?)',
    [name, email, passwordHash, role, contact, preferences ? JSON.stringify(preferences) : null]
  );
  return { id: result.insertId };
}

export async function getUserByEmail(email) {
  const [rows] = await pool.execute('SELECT * FROM users WHERE email = ? LIMIT 1', [email]);
  return rows[0] || null;
}

export async function getUserById(id) {
  const [rows] = await pool.execute('SELECT id, name, email, role, contact, preferences, created_at, updated_at FROM users WHERE id = ? LIMIT 1', [id]);
  return rows[0] || null;
}

export async function listUsers() {
  const [rows] = await pool.execute('SELECT id, name, email, role, contact, created_at FROM users ORDER BY created_at DESC');
  return rows;
}
