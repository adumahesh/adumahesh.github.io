#!/bin/bash
set -e # Exit on error

echo "🚀 Starting Deployment to GitHub..."

# Initialize if not already
if [ ! -d ".git" ]; then
    echo "Initializing Git repository..."
    git init
    git branch -M main
fi

# Add all files
echo "Adding files..."
git add .

# Commit
echo "Committing..."
git commit -m "Update portfolio content and theme" || echo "Nothing to commit"

# Setup Remote
echo "Setting up remote 'origin'..."
git remote remove origin 2>/dev/null || true
git remote add origin https://github.com/adumahesh/adumahesh.github.io

# Push
echo "Pushing to GitHub (You may be asked for your password/token)..."
git push -u origin main

echo "✅ Deployment Complete! Visit: https://adumahesh.github.io"
