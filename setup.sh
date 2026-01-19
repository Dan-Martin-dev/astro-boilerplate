#!/bin/bash

# Quick Setup Script for Astro Landing Boilerplate
# This script helps you get started quickly

echo "🚀 Astro Landing Boilerplate - Quick Setup"
echo "=========================================="
echo ""

# Check if node is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

echo "✅ Node.js version: $(node -v)"
echo "✅ npm version: $(npm -v)"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo "✅ Dependencies installed successfully!"
else
    echo "❌ Failed to install dependencies"
    exit 1
fi

echo ""
echo "🎉 Setup complete!"
echo ""
echo "Next steps:"
echo "  1. Run 'npm run dev' to start development server"
echo "  2. Edit content in src/content/"
echo "  3. Customize components in src/components/"
echo "  4. Deploy with 'npm run build && npm run deploy'"
echo ""
echo "📚 Check README.md for more information"
echo "🚀 Check DEPLOYMENT.md for deployment guide"
