#!/bin/bash

# Quick deployment setup for Vijaya Diary
echo "🚀 Setting up Vijaya Diary for deployment..."

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo "📁 Initializing Git repository..."
    git init
    git add .
    git commit -m "Initial commit: Vijaya Diary Web App - Clean version ready for deployment"
else
    echo "✅ Git repository already exists"
fi

echo "📋 Next steps:"
echo "1. Create GitHub repository at: https://github.com/new"
echo "2. Repository name: vijaya-diary-web-app"
echo "3. Push code to GitHub:"
echo "   git remote add origin https://github.com/YOURUSERNAME/vijaya-diary-web-app.git"
echo "   git branch -M main"
echo "   git push -u origin main"
echo ""
echo "4. Deploy to Vercel:"
echo "   - Go to https://vercel.com"
echo "   - Sign up with GitHub"
echo "   - Import your repository"
echo "   - Click Deploy"
echo ""
echo "🌐 Your app will be live at: https://vijaya-diary-web-app.vercel.app"