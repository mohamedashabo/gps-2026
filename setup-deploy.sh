#!/bin/bash
# GPS 2026 - Push to GitHub and Deploy to Vercel

REPO_NAME="gps-2026"
GITHUB_USER="MohShabo"  # Update this if different

echo "🚀 Setting up GPS 2026 deployment pipeline..."

# Check if already has remote
if git remote | grep -q origin; then
    echo "✓ Remote already configured"
else
    # Create GitHub repo via gh CLI or provide manual instructions
    if command -v gh &> /dev/null; then
        echo "📦 Creating GitHub repo..."
        gh repo create "$REPO_NAME" --public --source=. --push
    else
        echo "⚠️  gh CLI not available. Create repo manually at:"
        echo "   https://github.com/new"
        echo ""
        echo "Then run:"
        echo "   git remote add origin https://github.com/$GITHUB_USER/$REPO_NAME.git"
        echo "   git push -u origin main"
    fi
fi

echo ""
echo "🌐 Connect to Vercel:"
echo "   1. Go to https://vercel.com/new"
echo "   2. Import the $REPO_NAME repository"
echo "   3. Framework preset: Vite"
echo "   4. Click Deploy"
echo ""
echo "✅ Done!"