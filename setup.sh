#!/bin/bash

echo "🚀 Setting up SIYA Micro-Frontends V2..."
echo ""

# Check if yarn is installed
if ! command -v yarn &> /dev/null; then
    echo "❌ Yarn is not installed. Please install Yarn first:"
    echo "npm install -g yarn"
    exit 1
fi

# Check if Node.js version is 18 or higher
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Node.js version 18 or higher is required. Current version: $(node -v)"
    exit 1
fi

echo "✅ Node.js version: $(node -v)"
echo "✅ Yarn version: $(yarn -v)"
echo ""

# Install root dependencies
echo "📦 Installing root dependencies..."
yarn install

# Build UI package first (required by all apps)
echo ""
echo "🎨 Building UI package (required by all apps)..."
cd packages/ui
yarn build
cd ../..

echo ""
echo "🎉 Setup complete!"
echo ""
echo "🚀 To start development:"
echo "   yarn dev                 # Start all apps"
echo "   yarn dev:host            # Start host app only"
echo "   yarn dev:purchase        # Start purchase app only"
echo ""
echo "🌐 Applications will be available at:"
echo "   Host App:     http://localhost:3000"
echo "   Purchase MFE: http://localhost:3001"
echo ""