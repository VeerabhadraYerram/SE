import { sendJson, sendError } from '../utils/response.js';
import pool from '../config/db.js';

export async function listUsers(req, res) {
  try {
    const [rows] = await pool.execute('SELECT id, name, email, role, contact, created_at FROM users ORDER BY created_at DESC');
    return sendJson(res, 200, rows);
  } catch (e) {
    return sendError(res, 500, e.message);
  }
}

export async function approveProperty(req, res, id) {
  try {
    const [result] = await pool.execute('UPDATE properties SET status = ? WHERE id = ?', ['approved', id]);
    return sendJson(res, 200, { affectedRows: result.affectedRows });
  } catch (e) {
    return sendError(res, 500, e.message);
  }
}

export async function rejectProperty(req, res, id) {
  try {
    const [result] = await pool.execute('UPDATE properties SET status = ? WHERE id = ?', ['rejected', id]);
    return sendJson(res, 200, { affectedRows: result.affectedRows });
  } catch (e) {
    return sendError(res, 500, e.message);
  }
}

export async function reports(req, res) {
  try {
    const [[{ users }]] = await pool.query('SELECT COUNT(*) AS users FROM users');
    const [[{ properties }]] = await pool.query('SELECT COUNT(*) AS properties FROM properties');
    const [[{ inquiries }]] = await pool.query('SELECT COUNT(*) AS inquiries FROM inquiries');
    return sendJson(res, 200, { users, properties, inquiries });
  } catch (e) {
    return sendError(res, 500, e.message);
  }
}
