import { verifyToken } from '../utils/jwt.js';
import { sendError } from '../utils/response.js';

export function requireAuth(req, res) {
  const authHeader = req.headers['authorization'] || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;
  if (!token) {
    sendError(res, 401, 'Missing Authorization token');
    return null;
  }
  const decoded = verifyToken(token);
  if (!decoded) {
    sendError(res, 401, 'Invalid or expired token');
    return null;
  }
  return decoded;
}
