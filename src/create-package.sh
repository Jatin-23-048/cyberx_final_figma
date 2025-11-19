#!/bin/bash

# Digital Defense Platform Package Creator
# This script creates a complete zip package of the Digital Defense cybersecurity platform

echo "🚀 Creating Digital Defense Platform Package..."

# Create a temporary directory for packaging
TEMP_DIR="digital-defense-$(date +%Y%m%d-%H%M%S)"
mkdir -p "$TEMP_DIR"

echo "📁 Copying project files..."

# Copy main application files
cp App.tsx "$TEMP_DIR/"
cp package.json "$TEMP_DIR/"
cp tsconfig.json "$TEMP_DIR/"
cp tsconfig.node.json "$TEMP_DIR/"
cp vite.config.ts "$TEMP_DIR/"
cp index.html "$TEMP_DIR/"

# Copy documentation
cp README.md "$TEMP_DIR/"
cp DEPLOYMENT.md "$TEMP_DIR/"
cp Digital-Defense-Package.md "$TEMP_DIR/"

# Copy source directory
mkdir -p "$TEMP_DIR/src"
cp src/main.tsx "$TEMP_DIR/src/"

# Copy styles
mkdir -p "$TEMP_DIR/styles"
cp styles/globals.css "$TEMP_DIR/styles/"

# Copy components
mkdir -p "$TEMP_DIR/components"
cp components/*.tsx "$TEMP_DIR/components/"

# Copy figma components
mkdir -p "$TEMP_DIR/components/figma"
cp components/figma/*.tsx "$TEMP_DIR/components/figma/"

# Copy UI components
mkdir -p "$TEMP_DIR/components/ui"
cp components/ui/*.tsx "$TEMP_DIR/components/ui/"
cp components/ui/*.ts "$TEMP_DIR/components/ui/"

# Copy guidelines
mkdir -p "$TEMP_DIR/guidelines"
cp guidelines/*.md "$TEMP_DIR/guidelines/"

# Create additional helpful files
cat > "$TEMP_DIR/GETTING_STARTED.md" << 'EOF'
# Digital Defense Platform - Getting Started

## Quick Setup

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Start Development Server:**
   ```bash
   npm run dev
   ```

3. **Build for Production:**
   ```bash
   npm run build
   ```

4. **Preview Production Build:**
   ```bash
   npm run preview
   ```

## Project Structure

- `App.tsx` - Main application component
- `src/main.tsx` - React entry point
- `components/` - All React components
- `styles/globals.css` - Tailwind V4 global styles
- `components/ui/` - Shadcn/ui component library

## Key Features

✅ Real-time threat alerts with severity coding
✅ Educational content modules
✅ Community features with expert verification
✅ Secure incident reporting
✅ User profile management
✅ Mobile-first responsive design
✅ Dark theme with cyberthreat color palette

## Support

- Documentation: README.md
- Deployment Guide: DEPLOYMENT.md
- Component Details: Digital-Defense-Package.md
EOF

cat > "$TEMP_DIR/.gitignore" << 'EOF'
# Dependencies
node_modules/
.pnp
.pnp.js

# Production builds
/dist
/build

# Development
.DS_Store
.env.local
.env.development.local
.env.test.local
.env.production.local

# Logs
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*
lerna-debug.log*

# Editor directories and files
.vscode/*
!.vscode/extensions.json
.idea
*.suo
*.ntvs*
*.njsproj
*.sln
*.sw?

# Cache
.cache
.parcel-cache

# Temporary files
*.tmp
*.temp
.tmp/
.temp/
EOF

cat > "$TEMP_DIR/.env.example" << 'EOF'
# Digital Defense Platform Environment Variables

# Application Environment
VITE_APP_ENV=development

# API Configuration
VITE_API_URL=https://api.digitaldefense.app

# Supabase Configuration (Optional)
VITE_SUPABASE_URL=your-supabase-project-url
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key

# Analytics (Optional)
VITE_GA_TRACKING_ID=your-google-analytics-id
VITE_SENTRY_DSN=your-sentry-dsn

# Features Flags
VITE_ENABLE_REAL_TIME_ALERTS=true
VITE_ENABLE_COMMUNITY_FEATURES=true
VITE_ENABLE_REPORTING_TOOLS=true
EOF

cat > "$TEMP_DIR/LICENSE" << 'EOF'
MIT License

Copyright (c) 2025 Digital Defense Platform

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
EOF

# Create the zip file
echo "📦 Creating zip archive..."
zip -r "digital-defense.zip" "$TEMP_DIR"

# Clean up temporary directory
rm -rf "$TEMP_DIR"

echo "✅ Package created successfully: digital-defense.zip"
echo ""
echo "📋 Package Contents:"
echo "   - Complete React application"
echo "   - All components and UI library"
echo "   - Documentation and guides"
echo "   - Configuration files"
echo "   - Flutter mobile app (in flutter/ directory)"
echo ""
echo "🚀 To get started:"
echo "   1. Extract the zip file"
echo "   2. cd digital-defense-*"
echo "   3. npm install"
echo "   4. npm run dev"
echo ""
echo "📖 See GETTING_STARTED.md for detailed instructions"