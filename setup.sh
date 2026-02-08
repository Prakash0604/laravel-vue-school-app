#!/bin/bash

# Task Manager - Quick Setup Script
# This script sets up both backend and frontend

echo "================================================"
echo "  Task Manager - Quick Setup Script"
echo "================================================"
echo ""

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Check if running from project root
if [ ! -d "backend" ] || [ ! -d "frontend" ]; then
    echo -e "${RED}Error: Please run this script from the project root directory${NC}"
    exit 1
fi

# Backend Setup
echo -e "${BLUE}Setting up Backend (Laravel)...${NC}"
echo ""

cd backend

# Check for composer
if ! command -v composer &> /dev/null; then
    echo -e "${RED}Error: Composer is not installed${NC}"
    exit 1
fi

# Install dependencies
echo "Installing PHP dependencies..."
composer install

# Setup environment
if [ ! -f ".env" ]; then
    echo "Creating .env file..."
    cp .env.example .env
    echo -e "${GREEN}.env file created${NC}"
fi

# Generate app key
echo "Generating application key..."
php artisan key:generate

# Generate JWT secret (will prompt if jwt:secret command doesn't exist)
echo "Generating JWT secret..."
php artisan jwt:secret 2>/dev/null || echo -e "${RED}Note: Run 'php artisan jwt:secret' manually after installing tymon/jwt-auth${NC}"

echo ""
echo -e "${GREEN}Backend setup complete!${NC}"
echo ""
echo "Next steps for backend:"
echo "1. Configure your database in backend/.env"
echo "2. Run: cd backend && php artisan migrate"
echo "3. Run: php artisan serve"
echo ""

# Frontend Setup
cd ../frontend

echo -e "${BLUE}Setting up Frontend (Vue.js)...${NC}"
echo ""

# Check for npm
if ! command -v npm &> /dev/null; then
    echo -e "${RED}Error: npm is not installed${NC}"
    exit 1
fi

# Install dependencies
echo "Installing npm dependencies..."
npm install

# Setup environment
if [ ! -f ".env" ]; then
    echo "Creating .env file..."
    cp .env.example .env
    echo -e "${GREEN}.env file created${NC}"
fi

echo ""
echo -e "${GREEN}Frontend setup complete!${NC}"
echo ""

cd ..

echo "================================================"
echo -e "${GREEN}  Setup Complete! 🎉${NC}"
echo "================================================"
echo ""
echo "To start the application:"
echo ""
echo "Terminal 1 (Backend):"
echo "  cd backend"
echo "  php artisan serve"
echo ""
echo "Terminal 2 (Frontend):"
echo "  cd frontend"
echo "  npm run dev"
echo ""
echo "Then visit: http://localhost:5173"
echo ""
echo "================================================"
