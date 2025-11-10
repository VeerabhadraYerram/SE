import bcrypt from 'bcrypt';
import { parseJsonBody } from '../utils/bodyParser.js';
import { sendJson, sendError } from '../utils/response.js';
import { createUser, getUserByEmail, getUserById } from '../models/userModel.js';
import { signToken } from '../utils/jwt.js';
import { logAction } from '../models/logModel.js';

export async function register(req, res) {
  try {
    const { name, email, password, role, contact, preferences } = await parseJsonBody(req);
    if (!name || !email || !password || !role || !contact) {
      return sendError(res, 400, 'Missing required fields');
    }
    const existing = await getUserByEmail(email);
    if (existing) return sendError(res, 409, 'Email already in use');
    const passwordHash = await bcrypt.hash(password, 10);
    const result = await createUser({ name, email, passwordHash, role, contact, preferences });
    await logAction({ user_id: result.id, action: 'register', details: { email, role } });
    return sendJson(res, 201, { id: result.id });
  } catch (e) {
    return sendError(res, 500, e.message);
  }
}

export async function login(req, res) {
  try {
    const { email, password } = await parseJsonBody(req);
    if (!email || !password) return sendError(res, 400, 'Email and password required');
    const user = await getUserByEmail(email);
    if (!user) return sendError(res, 401, 'Invalid credentials');
    const ok = await bcrypt.compare(password, user.password_hash);
    if (!ok) return sendError(res, 401, 'Invalid credentials');
    const token = signToken({ id: user.id, role: user.role, email: user.email });
    await logAction({ user_id: user.id, action: 'login', details: { email } });
    return sendJson(res, 200, { token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  } catch (e) {
    return sendError(res, 500, e.message);
  }
}

export async function profile(req, res, user) {
  try {
    const data = await getUserById(user.id);
    if (!data) return sendError(res, 404, 'User not found');
    return sendJson(res, 200, data);
  } catch (e) {
    return sendError(res, 500, e.message);
  }
}
