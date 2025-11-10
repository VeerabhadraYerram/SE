import { sendJson, sendError } from '../utils/response.js';
import { listProperties } from '../models/propertyModel.js';
import { saveRecommendation, getRecommendationsByUser } from '../models/recommendationModel.js';

// naive scoring: +0.5 for same type, +0.3 if price within 20%, +0.2 if location substring match
function scoreProperty(userPrefs, property) {
  let score = 0;
  if (userPrefs?.preferredTypes?.includes?.(property.type)) score += 0.5;
  if (userPrefs?.budgetMax && Number(property.price) <= Number(userPrefs.budgetMax) * 1.2) score += 0.3;
  const locations = userPrefs?.locations || [];
  if (locations.some(l => property.location.toLowerCase().includes(String(l).toLowerCase()))) score += 0.2;
  return score;
}

export async function recommendForUser(req, res, userId, user) {
  try {
    // fetch approved/available properties
    const properties = await listProperties({});
    const userPrefs = user?.preferences || {};
    const scored = properties
      .map(p => ({ ...p, score: scoreProperty(userPrefs, p) }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 20);

    // persist top 5 as new recommendations (best-effort)
    for (const p of scored.slice(0, 5)) {
      try { 
        await saveRecommendation({ user_id: Number(userId), property_id: p.id, score: p.score }); 
      } catch (err) {
        console.log('Failed to save recommendation:', err.message);
      }
    }

    const saved = await getRecommendationsByUser(userId);
    return sendJson(res, 200, { generated: scored, saved });
  } catch (e) {
    return sendError(res, 500, e.message);
  }
}
