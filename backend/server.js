import http from 'http';
import dotenv from 'dotenv';
import { setCors, sendError } from './utils/response.js';
import { handleRequest } from './routes/router.js';
import pool from './config/db.js';

dotenv.config();

const PORT = process.env.PORT || 5001;

const server = http.createServer(async (req, res) => {
  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    return res.end();
  }

  try {
    // Use modern URL API instead of url.parse()
    const parsedUrl = new URL(req.url, `http://${req.headers.host}`);
    const pathname = parsedUrl.pathname;
    const query = Object.fromEntries(parsedUrl.searchParams.entries());

    // Direct GET /api/properties route for search functionality
    if (pathname === '/api/properties' && req.method === 'GET') {
      console.log('Fetching properties with filters:', query);
      
      const { location = '', type = '', minPrice = 0, maxPrice = 0 } = query;
      
      const sql = `
        SELECT * FROM properties 
        WHERE (location LIKE CONCAT('%', ?, '%') OR ? = '')
        AND (type = ? OR ? = '')
        AND (price >= ? OR ? = 0)
        AND (price <= ? OR ? = 0)
        AND status IN ('approved', 'available')
        ORDER BY created_at DESC
      `;
      
      const [rows] = await pool.execute(sql, [
        location, location, 
        type, type, 
        minPrice, minPrice, 
        maxPrice, maxPrice
      ]);
      
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(rows));
      return;
    }

    // Handle other routes through the router
    await handleRequest(req, res);
    
    // 404 handler for unmatched routes
    if (!res.headersSent) {
      res.writeHead(404, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Route not found' }));
    }
  } catch (err) {
    console.error('Server error:', err);
    res.writeHead(500, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: err.message }));
  }
});

server.listen(PORT, async () => {
  console.log(`PRS backend listening on http://localhost:${PORT}`);
  
  // Test database connection
  try {
    await pool.execute('SELECT 1');
    console.log('Connected to MySQL database');
  } catch (err) {
    console.error('Database connection failed:', err.message);
  }
});
