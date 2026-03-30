#!/bin/bash

# ChatMe - Frontend Setup Script
# This script sets up the frontend environment

echo "═══════════════════════════════════════"
echo "🚀 ChatMe Frontend Setup"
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
    echo "✅ .env file created."
fi

echo ""
echo "═══════════════════════════════════════"
echo "✅ Setup Complete!"
echo "═══════════════════════════════════════"
echo ""
echo "📋 Next steps:"
echo "1. Make sure the backend is running (npm run dev in backend folder)"
echo "2. Run: npm start"
echo ""
echo "App will open at: http://localhost:3000"
