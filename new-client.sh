#!/bin/bash

# =============================================================================
# NEW CLIENT PROJECT SETUP
# =============================================================================
# Quick script to create a new landing page project for a client
# Usage: ./new-client.sh client-name
# =============================================================================

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Check if client name is provided
if [ -z "$1" ]; then
    echo -e "${RED}❌ Error: Please provide a client name${NC}"
    echo ""
    echo "Usage: ./new-client.sh client-name"
    echo "Example: ./new-client.sh acme-corp"
    exit 1
fi

CLIENT_NAME=$1
CLIENT_DIR="../$CLIENT_NAME-landing"

echo ""
echo -e "${BLUE}🚀 Creating new landing page project for: ${GREEN}$CLIENT_NAME${NC}"
echo "=============================================="
echo ""

# Check if directory already exists
if [ -d "$CLIENT_DIR" ]; then
    echo -e "${RED}❌ Error: Directory $CLIENT_DIR already exists${NC}"
    exit 1
fi

# Copy boilerplate
echo -e "${YELLOW}📁 Copying boilerplate...${NC}"
cp -r . "$CLIENT_DIR"
cd "$CLIENT_DIR"

# Remove git history to start fresh
echo -e "${YELLOW}🔄 Initializing fresh git repository...${NC}"
rm -rf .git
git init

# Update package.json name
echo -e "${YELLOW}📝 Updating package.json...${NC}"
sed -i "s/\"name\": \"astro-landing-boilerplate\"/\"name\": \"$CLIENT_NAME-landing\"/" package.json

# Clean up boilerplate-specific files
rm -f new-client.sh

# Install dependencies
echo -e "${YELLOW}📦 Installing dependencies...${NC}"
npm install

echo ""
echo -e "${GREEN}✅ Success! New project created at: $CLIENT_DIR${NC}"
echo ""
echo -e "${BLUE}Next steps:${NC}"
echo "  1. cd $CLIENT_DIR"
echo "  2. Edit src/config/site.ts with client branding"
echo "  3. Update content in src/content/ folders"
echo "  4. Run 'npm run dev' to start development"
echo ""
echo -e "${YELLOW}Quick customization checklist:${NC}"
echo "  □ src/config/site.ts    - Brand name, colors, contact info"
echo "  □ src/content/hero/     - Hero section content"
echo "  □ src/content/features/ - Features list"
echo "  □ src/content/pricing/  - Pricing plans"
echo "  □ src/content/testimonials/ - Customer testimonials"
echo "  □ public/               - Logo, favicon, images"
echo ""
echo -e "${GREEN}Happy shipping! 🚀${NC}"
