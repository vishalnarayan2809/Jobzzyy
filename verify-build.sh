#!/bin/bash

# Netlify Build Verification Script
echo "🔍 Verifying build environment..."

# Check if package.json exists
if [ -f "package.json" ]; then
    echo "✅ package.json found"
else
    echo "❌ package.json not found"
    exit 1
fi

# Check if node_modules exists or can be installed
if [ -d "node_modules" ]; then
    echo "✅ node_modules already exists"
else
    echo "📦 Installing dependencies..."
    npm ci
fi

# Check if build command works
echo "🏗️ Testing build command..."
npm run build

if [ $? -eq 0 ]; then
    echo "✅ Build successful"
    echo "📁 Build output directory:"
    ls -la dist/
else
    echo "❌ Build failed"
    exit 1
fi

echo "🎉 All checks passed! Ready for deployment."
