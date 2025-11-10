import pool from '../config/db.js';

export async function listProperties(filters = {}) {
  const conditions = [];
  const params = [];
  if (filters.location) {
    conditions.push('location LIKE ?');
    params.push(`%${filters.location}%`);
  }
  if (filters.type) {
    conditions.push('type = ?');
    params.push(filters.type);
  }
  if (filters.price) {
    conditions.push('price <= ?');
    params.push(Number(filters.price));
  }
  const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
  const [rows] = await pool.query(`SELECT * FROM properties ${where} AND status IN ('approved','available') ORDER BY created_at DESC`.replace('WHERE  AND', 'WHERE'));
  return rows;
}

export async function getPropertyById(id) {
  const [rows] = await pool.execute('SELECT * FROM properties WHERE id = ? LIMIT 1', [id]);
  return rows[0] || null;
}

export async function createProperty({ title, type, location, price, description, amenities, owner_id, status, images }) {
  const [result] = await pool.execute(
    'INSERT INTO properties (title, type, location, price, description, amenities, owner_id, status, images) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
    [title, type, location, price, description, JSON.stringify(amenities || {}), owner_id, status || 'pending', images || null]
  );
  return { id: result.insertId };
}

export async function updateProperty(id, updates) {
  const fields = [];
  const params = [];
  for (const [key, value] of Object.entries(updates)) {
    if (value === undefined) continue;
    if (key === 'amenities') {
      fields.push('amenities = ?');
      params.push(JSON.stringify(value));
    } else {
      fields.push(`${key} = ?`);
      params.push(value);
    }
  }
  if (!fields.length) return { affectedRows: 0 };
  params.push(id);
  const [result] = await pool.execute(`UPDATE properties SET ${fields.join(', ')} WHERE id = ?`, params);
  return result;
}

export async function deleteProperty(id) {
  const [result] = await pool.execute('DELETE FROM properties WHERE id = ?', [id]);
  return result;
}

export async function listInquiriesByPropertyId(propertyId) {
  const [rows] = await pool.execute('SELECT * FROM inquiries WHERE property_id = ? ORDER BY created_at DESC', [propertyId]);
  return rows;
}
