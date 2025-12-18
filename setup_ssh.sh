#!/bin/bash
set -e

echo "🔑 Setting up SSH for Passwordless Deployment..."

# 1. Generate Key if not exists
if [ ! -f ~/.ssh/id_ed25519 ]; then
    echo "No SSH key found. Generating a new one..."
    ssh-keygen -t ed25519 -C "portfolio-deploy" -f ~/.ssh/id_ed25519 -N ""
    echo "✅ Key generated."
else
    echo "✅ SSH key already exists."
fi

# 2. Ensure ssh-agent is running
eval "$(ssh-agent -s)" > /dev/null
ssh-add ~/.ssh/id_ed25519 2>/dev/null || true

# 3. Show Public Key
echo ""
echo "--------------------------------------------------------"
echo "⚠️  ACTION REQUIRED: Copy the key below and add it to GitHub"
echo "   Go to: https://github.com/settings/ssh/new"
echo "   Title: Portfolio Key"
echo "   Key: (Paste the text below)"
echo "--------------------------------------------------------"
cat ~/.ssh/id_ed25519.pub
echo "--------------------------------------------------------"
echo ""
read -p "Press Enter once you have added the key to GitHub..."

# 4. Switch Remote to SSH
echo "🔄 Switching deployment URL to SSH..."
git remote set-url origin git@github.com:adumahesh/adumahesh.github.io.git

# 5. Deploy
echo "🚀 Attempting deployment..."
git push -u origin main

echo "✅ SUCCESS! Deployment complete."
