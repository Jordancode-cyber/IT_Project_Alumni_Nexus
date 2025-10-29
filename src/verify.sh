#!/bin/bash

# AlumniConnect Server Verification Script
# This script checks if everything is set up correctly

echo ""
echo "╔═══════════════════════════════════════════╗"
echo "║  AlumniConnect Server Verification       ║"
echo "╚═══════════════════════════════════════════╝"
echo ""

# Color codes
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check MongoDB
echo "1. Checking MongoDB..."
if mongosh --eval "db.version()" --quiet > /dev/null 2>&1; then
    echo -e "${GREEN}✅ MongoDB is running${NC}"
else
    echo -e "${RED}❌ MongoDB is NOT running${NC}"
    echo "   Start it with: brew services start mongodb-community"
    exit 1
fi

# Check backend dependencies
echo ""
echo "2. Checking backend dependencies..."
if [ -d "server/node_modules" ]; then
    echo -e "${GREEN}✅ Backend dependencies installed${NC}"
else
    echo -e "${YELLOW}⚠️  Backend dependencies not found${NC}"
    echo "   Installing now..."
    cd server && npm install && cd ..
fi

# Check frontend dependencies
echo ""
echo "3. Checking frontend dependencies..."
if [ -d "node_modules" ]; then
    echo -e "${GREEN}✅ Frontend dependencies installed${NC}"
else
    echo -e "${YELLOW}⚠️  Frontend dependencies not found${NC}"
    echo "   Installing now..."
    npm install
fi

# Check if database is seeded
echo ""
echo "4. Checking database..."
ALUMNI_COUNT=$(mongosh alumniconnect --eval "db.alumni.countDocuments()" --quiet 2>/dev/null | tail -n 1)
if [ "$ALUMNI_COUNT" -gt "0" ] 2>/dev/null; then
    echo -e "${GREEN}✅ Database is seeded (${ALUMNI_COUNT} alumni)${NC}"
else
    echo -e "${YELLOW}⚠️  Database is empty or not seeded${NC}"
    echo "   Run: cd server && npm run seed"
fi

# Check if backend is running
echo ""
echo "5. Checking backend server..."
if curl -s http://localhost:5001/health > /dev/null 2>&1; then
    echo -e "${GREEN}✅ Backend server is running${NC}"
    HEALTH=$(curl -s http://localhost:5001/health)
    echo "   $HEALTH"
else
    echo -e "${RED}❌ Backend server is NOT running${NC}"
    echo "   Start it with: cd server && npm start"
    exit 1
fi

# Check if frontend is running
echo ""
echo "6. Checking frontend server..."
if curl -s http://localhost:5173 > /dev/null 2>&1; then
    echo -e "${GREEN}✅ Frontend server is running${NC}"
else
    echo -e "${YELLOW}⚠️  Frontend server is NOT running${NC}"
    echo "   Start it with: npm run dev"
fi

# Check environment files
echo ""
echo "7. Checking environment files..."
if [ -f ".env" ]; then
    echo -e "${GREEN}✅ Frontend .env file exists${NC}"
else
    echo -e "${RED}❌ Frontend .env file missing${NC}"
fi

if [ -f "server/.env" ]; then
    echo -e "${GREEN}✅ Backend .env file exists${NC}"
else
    echo -e "${RED}❌ Backend .env file missing${NC}"
fi

echo ""
echo "╔═══════════════════════════════════════════╗"
echo "║  Verification Complete                    ║"
echo "╚═══════════════════════════════════════════╝"
echo ""
echo "If all checks passed, open: http://localhost:5173"
echo "You should see a GREEN badge: 'Production - Express + MongoDB'"
echo ""
