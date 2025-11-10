#!/bin/bash

echo "Setting up Property Recommendation System (PRS)..."

# Backend setup
echo "Setting up backend..."
cd backend
if [ ! -f .env ]; then
    echo "Creating .env file for backend..."
    cat > .env << EOF
PORT=5001
DB_HOST=localhost
DB_USER=root
DB_PASS=your_mysql_password
DB_NAME=prs
JWT_SECRET=supersecretkey
EOF
    echo "Please edit backend/.env with your MySQL credentials"
fi

# Frontend setup
echo "Setting up frontend..."
cd ../frontend
if [ ! -f .env.local ]; then
    echo "Creating .env.local file for frontend..."
    echo "VITE_API_URL=http://localhost:5001" > .env.local
fi

echo "Setup complete!"
echo ""
echo "Next steps:"
echo "1. Update backend/.env with your MySQL credentials"
echo "2. Set up MySQL database:"
echo "   mysql -u root -p"
echo "   CREATE DATABASE prs;"
echo "   USE prs;"
echo "   SOURCE database/schema.sql;"
echo "   SOURCE database/seed.sql;"
echo "3. Start backend: cd backend && npm install && npm start"
echo "4. Start frontend: cd frontend && npm install && npm run dev"
