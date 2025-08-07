# PowerShell build script

# Remove previous build
Write-Host "Cleaning dist directory..." -ForegroundColor Cyan
if (Test-Path -Path "dist") {
    Remove-Item -Recurse -Force "dist"
}

# Build the application
Write-Host "Building application..." -ForegroundColor Cyan
npm run build

# Copy netlify functions
Write-Host "Copying Netlify functions..." -ForegroundColor Cyan
New-Item -ItemType Directory -Path "dist/netlify/functions" -Force
Copy-Item -Path "netlify/functions/*" -Destination "dist/netlify/functions/" -Recurse -Force

Write-Host "Build complete! Files are ready in the dist directory." -ForegroundColor Green
