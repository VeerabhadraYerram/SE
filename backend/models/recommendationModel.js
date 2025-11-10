import pool from '../config/db.js';

export async function saveRecommendation({ user_id, property_id, score }) {
  const [result] = await pool.execute(
    'INSERT INTO recommendations (user_id, property_id, score) VALUES (?, ?, ?)',
    [user_id, property_id, score]
  );
  return { id: result.insertId };
}

export async function getRecommendationsByUser(user_id) {
  const [rows] = await pool.execute(
    'SELECT r.*, p.title, p.location, p.price, p.type FROM recommendations r JOIN properties p ON r.property_id = p.id WHERE r.user_id = ? ORDER BY r.score DESC',
    [user_id]
  );
  return rows;
}
