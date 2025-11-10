import { parseJsonBody } from '../utils/bodyParser.js';
import { sendJson, sendError } from '../utils/response.js';
import { listProperties, getPropertyById, createProperty, updateProperty, deleteProperty, listInquiriesByPropertyId } from '../models/propertyModel.js';
import { logAction } from '../models/logModel.js';
import pool from '../config/db.js';

export async function getAll(req, res, query) {
  try {
    const props = await listProperties({ location: query.location, type: query.type, price: query.price });
    return sendJson(res, 200, props);
  } catch (e) {
    return sendError(res, 500, e.message);
  }
}

export async function getOne(req, res, id) {
  try {
    const prop = await getPropertyById(id);
    if (!prop) return sendError(res, 404, 'Property not found');
    return sendJson(res, 200, prop);
  } catch (e) {
    return sendError(res, 500, e.message);
  }
}

export async function createOne(req, res, user) {
  try {
    const body = await parseJsonBody(req);
    const result = await createProperty({ ...body, owner_id: user.id });
    await logAction({ user_id: user.id, action: 'create_property', details: { propertyId: result.id } });
    return sendJson(res, 201, { id: result.id });
  } catch (e) {
    return sendError(res, 500, e.message);
  }
}

export async function updateOne(req, res, id, user) {
  try {
    const updates = await parseJsonBody(req);
    const result = await updateProperty(id, updates);
    await logAction({ user_id: user.id, action: 'update_property', details: { propertyId: id } });
    return sendJson(res, 200, { affectedRows: result.affectedRows });
  } catch (e) {
    return sendError(res, 500, e.message);
  }
}

export async function removeOne(req, res, id, user) {
  try {
    const result = await deleteProperty(id);
    await logAction({ user_id: user.id, action: 'delete_property', details: { propertyId: id } });
    return sendJson(res, 200, { affectedRows: result.affectedRows });
  } catch (e) {
    return sendError(res, 500, e.message);
  }
}

export async function getInquiries(req, res, propertyId) {
  try {
    const rows = await listInquiriesByPropertyId(propertyId);
    return sendJson(res, 200, rows);
  } catch (e) {
    return sendError(res, 500, e.message);
  }
}

export async function listMine(req, res, user) {
  try {
    const [rows] = await pool.execute('SELECT * FROM properties WHERE owner_id = ? ORDER BY created_at DESC', [user.id]);
    return sendJson(res, 200, rows);
  } catch (e) {
    return sendError(res, 500, e.message);
  }
}
