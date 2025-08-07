#!/bin/bash

# Remove previous build
echo "Cleaning dist directory..."
rm -rf dist

# Build the application
echo "Building application..."
npm run build

# Copy netlify functions 
echo "Copying Netlify functions..."
mkdir -p dist/netlify/functions
cp -r netlify/functions/* dist/netlify/functions/

echo "Build complete! Files are ready in the dist directory."
