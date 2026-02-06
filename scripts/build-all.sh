#!/bin/bash

# Build script for all platforms
# Usage: ./scripts/build-all.sh

set -e

echo "🚀 Building Kol's Hub for all platforms..."

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Clean previous builds
echo -e "${BLUE}🧹 Cleaning previous builds...${NC}"
rm -rf dist dist-electron android/app/build ios/App/build

# Install dependencies
echo -e "${BLUE}📦 Installing dependencies...${NC}"
npm ci

# Build TypeScript backend
echo -e "${BLUE}🔨 Building TypeScript backend...${NC}"
npm run build
echo -e "${GREEN}✅ Backend build complete${NC}"

# Build PWA
echo -e "${BLUE}🌐 Building PWA...${NC}"
npm run build:pwa
echo -e "${GREEN}✅ PWA build complete${NC}"

# Build Electron apps
echo -e "${BLUE}💻 Building Electron apps...${NC}"

if [[ "$OSTYPE" == "darwin"* ]]; then
  echo "Building for macOS..."
  npm run build:electron:mac
  echo -e "${GREEN}✅ macOS app build complete${NC}"
fi

if [[ "$OSTYPE" == "linux-gnu"* ]]; then
  echo "Building for Linux..."
  npm run build:electron:linux
  echo -e "${GREEN}✅ Linux app build complete${NC}"
fi

if [[ "$OSTYPE" == "msys" || "$OSTYPE" == "win32" ]]; then
  echo "Building for Windows..."
  npm run build:electron:win
  echo -e "${GREEN}✅ Windows app build complete${NC}"
fi

# Build mobile apps with Capacitor
echo -e "${BLUE}📱 Building mobile apps...${NC}"

# Sync Capacitor
npx cap sync

# Build Android
if command -v gradle &> /dev/null; then
  echo "Building Android APK..."
  npm run build:android
  echo -e "${GREEN}✅ Android build complete${NC}"
else
  echo "⚠️  Gradle not found. Skipping Android build."
fi

# Build iOS (macOS only)
if [[ "$OSTYPE" == "darwin"* ]] && command -v xcodebuild &> /dev/null; then
  echo "Building iOS app..."
  npm run build:ios
  echo -e "${GREEN}✅ iOS build complete${NC}"
else
  echo "⚠️  Xcode not found or not on macOS. Skipping iOS build."
fi

# Build Docker image
echo -e "${BLUE}🐳 Building Docker image...${NC}"
docker build -t kolshub/app:latest .
echo -e "${GREEN}✅ Docker image build complete${NC}"

echo ""
echo -e "${GREEN}🎉 All builds completed successfully!${NC}"
echo ""
echo "Build artifacts:"
echo "  📁 Backend: dist/"
echo "  🌐 PWA: public/"
echo "  💻 Electron: dist-electron/"
echo "  📱 Android: android/app/build/outputs/apk/"
echo "  🍎 iOS: ios/App/build/"
echo "  🐳 Docker: kolshub/app:latest"
echo ""
echo "Download links ready for:"
echo "  🌐 Web: https://kolshub.net"
echo "  💻 Desktop: https://kolshub.net/download"
echo "  📱 Mobile: App Stores"
