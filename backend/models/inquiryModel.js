import pool from '../config/db.js';

export async function createInquiry({ buyer_id, property_id, message }) {
  const [result] = await pool.execute(
    'INSERT INTO inquiries (buyer_id, property_id, message) VALUES (?, ?, ?)',
    [buyer_id, property_id, message]
  );
  return { id: result.insertId };
}

export async function getInquiriesByProperty(property_id) {
  const [rows] = await pool.execute(
    'SELECT * FROM inquiries WHERE property_id = ? ORDER BY created_at DESC',
    [property_id]
  );
  return rows;
}

export async function respondToInquiry(id, response) {
  const [result] = await pool.execute(
    'UPDATE inquiries SET response = ?, status = ? WHERE id = ?',
    [response, 'closed', id]
  );
  return result;
}

export async function getInquiriesForSellerProperties(owner_id) {
  const [rows] = await pool.execute(
    `SELECT i.*, p.title as property_title, p.location, u.name as buyer_name, u.email as buyer_email
     FROM inquiries i
     JOIN properties p ON i.property_id = p.id
     JOIN users u ON i.buyer_id = u.id
     WHERE p.owner_id = ?
     ORDER BY i.created_at DESC`,
    [owner_id]
  );
  return rows;
}
