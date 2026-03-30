#!/bin/bash

# ChatMe - Backend Setup Script
# This script sets up the backend environment

echo "═══════════════════════════════════════"
echo "🚀 ChatMe Backend Setup"
echo "═══════════════════════════════════════"

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install it first."
    echo "   Download from: https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js version: $(node -v)"
echo "✅ npm version: $(npm -v)"

# Install dependencies
echo ""
echo "📦 Installing dependencies..."
npm install

# Create .env file if it doesn't exist
if [ ! -f .env ]; then
    echo ""
    echo "📝 Creating .env file..."
    cp .env.example .env
    echo "✅ .env file created. Please update it with your MongoDB URI if needed."
fi

echo ""
echo "═══════════════════════════════════════"
echo "✅ Setup Complete!"
echo "═══════════════════════════════════════"
echo ""
echo "📋 Next steps:"
echo "1. Update .env with your MongoDB URI (if using MongoDB Atlas)"
echo "2. Make sure MongoDB is running (locally or cloud)"
echo "3. Run: npm run dev"
echo ""
echo "Server will start on: http://localhost:5000"
