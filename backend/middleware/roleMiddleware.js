import { sendError } from '../utils/response.js';

export function requireRole(user, res, roles = []) {
  if (!user || !roles.includes(user.role)) {
    sendError(res, 403, 'Forbidden: insufficient role');
    return false;
  }
  return true;
}
