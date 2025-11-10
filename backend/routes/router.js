import { sendNotFound, sendJson, sendError } from '../utils/response.js';
import { requireAuth } from '../middleware/authMiddleware.js';
import { requireRole } from '../middleware/roleMiddleware.js';
import * as Auth from '../controllers/authController.js';
import * as Props from '../controllers/propertiesController.js';
import * as Rec from '../controllers/recommendationsController.js';
import * as Inq from '../controllers/inquiriesController.js';
import * as Admin from '../controllers/adminController.js';
import pool from '../config/db.js';

export async function handleRequest(req, res) {
  const parsedUrl = new URL(req.url, `http://${req.headers.host}`);
  const pathname = parsedUrl.pathname || '';
  const query = Object.fromEntries(parsedUrl.searchParams.entries());
  const method = req.method;

  // /api/auth
  if (pathname === '/api/auth/register' && method === 'POST') return Auth.register(req, res);
  if (pathname === '/api/auth/login' && method === 'POST') return Auth.login(req, res);
  if (pathname === '/api/auth/profile' && method === 'GET') {
    const user = requireAuth(req, res);
    if (!user) return; 
    return Auth.profile(req, res, user);
  }

  // /api/properties
  if (pathname === '/api/properties' && method === 'GET') return Props.getAll(req, res, query);
  if (pathname.startsWith('/api/properties/') && method === 'GET') {
    const id = pathname.split('/')[3];
    return Props.getOne(req, res, id);
  }
  if (pathname === '/api/properties' && method === 'POST') {
    const user = requireAuth(req, res);
    if (!user) return;
    if (!requireRole(user, res, ['seller','admin'])) return;
    return Props.createOne(req, res, user);
  }
  if (pathname.startsWith('/api/properties/') && method === 'PUT') {
    const user = requireAuth(req, res);
    if (!user) return;
    if (!requireRole(user, res, ['seller','admin'])) return;
    const id = pathname.split('/')[3];
    return Props.updateOne(req, res, id, user);
  }
  if (pathname.startsWith('/api/properties/') && method === 'DELETE') {
    const user = requireAuth(req, res);
    if (!user) return;
    if (!requireRole(user, res, ['admin'])) return;
    const id = pathname.split('/')[3];
    return Props.removeOne(req, res, id, user);
  }

  // seller properties
  if (pathname === '/api/seller/properties' && method === 'GET') {
    const user = requireAuth(req, res);
    if (!user) return;
    if (!requireRole(user, res, ['seller','admin'])) return;
    return Props.listMine(req, res, user);
  }

  // seller inquiries
  if (pathname === '/api/seller/inquiries' && method === 'GET') {
    const user = requireAuth(req, res);
    if (!user) return;
    if (!requireRole(user, res, ['seller','admin'])) return;
    try {
      const { getInquiriesForSellerProperties } = await import('../models/inquiryModel.js');
      const rows = await getInquiriesForSellerProperties(user.id);
      return sendJson(res, 200, rows);
    } catch (e) {
      return sendError(res, 500, e.message);
    }
  }

  // Inquiries under properties
  if (pathname.startsWith('/api/inquiries/property/') && method === 'GET') {
    const propertyId = pathname.split('/')[4];
    return Props.getInquiries(req, res, propertyId);
  }

  // /api/inquiries
  if (pathname === '/api/inquiries' && method === 'POST') {
    const user = requireAuth(req, res);
    if (!user) return;
    if (!requireRole(user, res, ['buyer'])) return;
    return Inq.create(req, res, user);
  }

  // buyer inquiries
  if (pathname === '/api/inquiries/buyer' && method === 'GET') {
    const user = requireAuth(req, res);
    if (!user) return;
    if (!requireRole(user, res, ['buyer'])) return;
    try {
      const { getInquiriesByProperty } = await import('../models/inquiryModel.js');
      // Get all inquiries by this buyer
      const [rows] = await pool.execute(
        `SELECT i.*, p.title as property_title, p.type 
         FROM inquiries i
         JOIN properties p ON i.property_id = p.id
         WHERE i.buyer_id = ?
         ORDER BY i.created_at DESC`,
        [user.id]
      );
      return sendJson(res, 200, rows);
    } catch (e) {
      return sendError(res, 500, e.message);
    }
  }
  if (pathname.startsWith('/api/inquiries/') && pathname.endsWith('/respond') && method === 'PUT') {
    const user = requireAuth(req, res);
    if (!user) return;
    if (!requireRole(user, res, ['seller','admin'])) return;
    const parts = pathname.split('/');
    const id = parts[3];
    return Inq.respond(req, res, id, user);
  }

  // /api/recommendations
  if (pathname.startsWith('/api/recommendations/user/') && method === 'GET') {
    const user = requireAuth(req, res);
    if (!user) return;
    const userId = pathname.split('/')[4];
    return Rec.recommendForUser(req, res, userId, user);
  }

  // admin properties (all statuses for approval)
  if (pathname === '/api/admin/properties' && method === 'GET') {
    const user = requireAuth(req, res);
    if (!user) return;
    if (!requireRole(user, res, ['admin'])) return;
    try {
      const [rows] = await pool.execute('SELECT * FROM properties ORDER BY created_at DESC');
      return sendJson(res, 200, rows);
    } catch (e) {
      return sendError(res, 500, e.message);
    }
  }

  // /api/admin
  if (pathname === '/api/admin/users' && method === 'GET') {
    const user = requireAuth(req, res);
    if (!user) return;
    if (!requireRole(user, res, ['admin'])) return;
    return Admin.listUsers(req, res);
  }

  if (pathname.startsWith('/api/admin/approve-property/') && method === 'PUT') {
    const user = requireAuth(req, res);
    if (!user) return;
    if (!requireRole(user, res, ['admin'])) return;
    const id = pathname.split('/')[4];
    return Admin.approveProperty(req, res, id);
  }

  if (pathname.startsWith('/api/admin/reject-property/') && method === 'PUT') {
    const user = requireAuth(req, res);
    if (!user) return;
    if (!requireRole(user, res, ['admin'])) return;
    const id = pathname.split('/')[4];
    return Admin.rejectProperty(req, res, id);
  }

  if (pathname === '/api/admin/reports' && method === 'GET') {
    const user = requireAuth(req, res);
    if (!user) return;
    if (!requireRole(user, res, ['admin'])) return;
    return Admin.reports(req, res);
  }

  return sendNotFound(res);
}
