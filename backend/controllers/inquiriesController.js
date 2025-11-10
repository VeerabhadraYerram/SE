import { parseJsonBody } from '../utils/bodyParser.js';
import { sendJson, sendError } from '../utils/response.js';
import { createInquiry, getInquiriesByProperty, respondToInquiry } from '../models/inquiryModel.js';
import { logAction } from '../models/logModel.js';

export async function create(req, res, user) {
  try {
    const { property_id, message } = await parseJsonBody(req);
    if (!property_id || !message) return sendError(res, 400, 'property_id and message required');
    const result = await createInquiry({ buyer_id: user.id, property_id, message });
    await logAction({ user_id: user.id, action: 'create_inquiry', details: { propertyId: property_id } });
    return sendJson(res, 201, { id: result.id });
  } catch (e) {
    return sendError(res, 500, e.message);
  }
}

export async function listByProperty(req, res, propertyId) {
  try {
    const rows = await getInquiriesByProperty(propertyId);
    return sendJson(res, 200, rows);
  } catch (e) {
    return sendError(res, 500, e.message);
  }
}

export async function respond(req, res, inquiryId, user) {
  try {
    const { response } = await parseJsonBody(req);
    if (!response) return sendError(res, 400, 'response required');
    const result = await respondToInquiry(inquiryId, response);
    await logAction({ user_id: user.id, action: 'respond_inquiry', details: { inquiryId } });
    return sendJson(res, 200, { affectedRows: result.affectedRows });
  } catch (e) {
    return sendError(res, 500, e.message);
  }
}
