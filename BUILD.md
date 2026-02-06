# Building Kol's Hub

Complete guide for building Kol's Hub on all platforms.

## Prerequisites

### All Platforms
```bash
- Node.js 18+ and npm 9+
- Git
```

### Platform-Specific Tools

**Windows:**
```powershell
# Install Visual Studio Build Tools
# Install Node.js from nodejs.org
```

**macOS:**
```bash
# Install Xcode Command Line Tools
xcode-select --install

# Install Homebrew (optional but recommended)
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

**Linux (Ubuntu/Debian):**
```bash
sudo apt update
sudo apt install build-essential git nodejs npm
```

### Mobile Development

**Android:**
```bash
# Install Android Studio
# Install Java JDK 17
# Set ANDROID_HOME environment variable
# Install Gradle
```

**iOS (macOS only):**
```bash
# Install Xcode from App Store
# Install CocoaPods
sudo gem install cocoapods
```

## Quick Start

```bash
# Clone repository
git clone https://github.com/sydnikol/adaptive-support-hub.git
cd adaptive-support-hub

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Edit .env with your API keys
# nano .env or open in your editor

# Build backend
npm run build

# Run development server
npm run dev
```

## Platform Builds

### Progressive Web App (PWA)

```bash
# Build PWA with service worker
npm run build:pwa

# Test locally
npx serve public

# Access at http://localhost:3000
```

**Output:** `public/` directory ready for deployment

### Desktop Apps (Electron)

#### macOS
```bash
# Build for macOS (creates .dmg and .zip)
npm run build:electron:mac

# Output: dist-electron/KolsHub-1.0.0.dmg
#         dist-electron/KolsHub-1.0.0-mac.zip
```

**Code Signing (optional):**
```bash
export CSC_LINK=/path/to/certificate.p12
export CSC_KEY_PASSWORD=your_password
npm run build:electron:mac
```

#### Windows
```bash
# Build for Windows (creates installer and portable)
npm run build:electron:win

# Output: dist-electron/KolsHub Setup 1.0.0.exe
#         dist-electron/KolsHub 1.0.0.exe (portable)
```

**Code Signing (optional):**
```bash
# Set environment variables
set CSC_LINK=C:\path\to\certificate.pfx
set CSC_KEY_PASSWORD=your_password
npm run build:electron:win
```

#### Linux
```bash
# Build for Linux (creates AppImage, deb, rpm)
npm run build:electron:linux

# Output: dist-electron/KolsHub-1.0.0.AppImage
#         dist-electron/kolshub_1.0.0_amd64.deb
#         dist-electron/kolshub-1.0.0.x86_64.rpm
```

### Mobile Apps

#### Android

**Prerequisites:**
- Android Studio installed
- ANDROID_HOME environment variable set
- Keystore created (for release builds)

```bash
# Sync Capacitor
npm run cap:sync

# Build APK
npm run build:android

# Or build manually
cd android
./gradlew assembleRelease

# Output: android/app/build/outputs/apk/release/app-release.apk
```

**Create Keystore:**
```bash
keytool -genkey -v -keystore android/keystore.jks \
  -keyalg RSA -keysize 2048 -validity 10000 \
  -alias kolshub
```

**Sign APK:**
```bash
# Add to android/local.properties
storeFile=../keystore.jks
storePassword=your_password
keyAlias=kolshub
keyPassword=your_password
```

#### iOS (macOS only)

**Prerequisites:**
- Xcode 14+
- Apple Developer account
- Provisioning profiles configured

```bash
# Sync Capacitor
npm run cap:sync

# Open in Xcode
npm run cap:open:ios

# Or build from command line
npm run build:ios

# Output: ios/App/App.xcarchive
```

**Xcode Build:**
1. Open `ios/App/App.xcworkspace` in Xcode
2. Select target device/simulator
3. Product > Archive
4. Distribute App > App Store Connect

### Docker

```bash
# Build Docker image
npm run build:docker

# Or manually
docker build -t kolshub/app:latest .

# Run container
docker run -p 3000:3000 --env-file .env kolshub/app:latest

# Or use Docker Compose
docker-compose up -d

# Access at http://localhost:3000
```

**Production Deployment:**
```bash
# Build and push to Docker Hub
docker build -t yourusername/kolshub:1.0.0 .
docker push yourusername/kolshub:1.0.0

# Or use GitHub Container Registry
docker build -t ghcr.io/yourusername/kolshub:latest .
docker push ghcr.io/yourusername/kolshub:latest
```

## Build All Platforms

```bash
# Automated build script (builds everything available on your OS)
npm run build:all

# Or manually
bash scripts/build-all.sh
```

This will build:
- ✅ TypeScript backend
- ✅ Progressive Web App
- ✅ Desktop apps (for your OS)
- ✅ Docker image
- ✅ Mobile apps (if tools available)

## Environment Variables

Create `.env` from `.env.example`:

```bash
# Required
ANTHROPIC_API_KEY=sk-ant-...

# Optional but recommended
DEEPGRAM_API_KEY=...
ELEVENLABS_API_KEY=...
FITBIT_CLIENT_ID=...
FITBIT_CLIENT_SECRET=...
TWILIO_ACCOUNT_SID=...
TWILIO_AUTH_TOKEN=...

# Database (for Docker)
MONGODB_URI=mongodb://localhost:27017/adaptive-support-hub

# Security
JWT_SECRET=your-secret-key
```

## Testing Builds

### PWA
```bash
# Install local server
npm install -g serve

# Serve PWA
serve public

# Test service worker
# Open DevTools > Application > Service Workers
```

### Desktop Apps
```bash
# Install the built app on your system
# Windows: Run the installer
# macOS: Open the DMG and drag to Applications
# Linux: Run the AppImage or install the package

# Or test in development mode
npm run electron:dev
```

### Mobile Apps
```bash
# Android
# Install APK on device or emulator
adb install android/app/build/outputs/apk/release/app-release.apk

# iOS
# Deploy from Xcode to simulator or device
```

## Troubleshooting

### Common Issues

**"electron-builder not found"**
```bash
npm install electron-builder --save-dev
```

**"Capacitor not synced"**
```bash
npx cap sync
```

**Docker build fails**
```bash
# Clear Docker cache
docker system prune -a
# Rebuild
docker build --no-cache -t kolshub/app .
```

**Android Gradle errors**
```bash
cd android
./gradlew clean
cd ..
npm run build:android
```

**iOS CocoaPods errors**
```bash
cd ios/App
pod deintegrate
pod install
cd ../..
```

### Platform-Specific

**macOS Code Signing Issues:**
```bash
# Verify certificate
security find-identity -v -p codesigning

# Reset signing
export CSC_IDENTITY_AUTO_DISCOVERY=false
```

**Windows Antivirus Blocking:**
- Add project folder to antivirus exclusions
- Disable real-time protection temporarily

**Linux Missing Dependencies:**
```bash
# Ubuntu/Debian
sudo apt install libgconf-2-4 libatk1.0-0 libatk-bridge2.0-0 \
  libgdk-pixbuf2.0-0 libgtk-3-0 libgbm-dev libnss3-dev libxss-dev

# Fedora
sudo dnf install gtk3 libnotify nss
```

## CI/CD

GitHub Actions automatically builds all platforms on push:

```yaml
# See: .github/workflows/build-release.yml
```

**Secrets Required:**
- `DOCKER_USERNAME` / `DOCKER_PASSWORD`
- `NETLIFY_AUTH_TOKEN` / `NETLIFY_SITE_ID`
- `MACOS_CERT` / `MACOS_CERT_PASSWORD`
- `WINDOWS_CERT` / `WINDOWS_CERT_PASSWORD`
- `ANDROID_KEYSTORE` / `ANDROID_KEYSTORE_PASSWORD`
- `MATCH_PASSWORD` (iOS)

## Release Process

1. **Update Version**
```bash
npm version patch  # or minor, major
```

2. **Tag Release**
```bash
git tag -a v1.0.0 -m "Release v1.0.0"
git push origin v1.0.0
```

3. **GitHub Actions Builds**
- Automatically builds all platforms
- Creates GitHub release
- Uploads artifacts

4. **Publish**
- App Store: Submit from Xcode
- Google Play: Upload APK/AAB
- Docker Hub: Auto-pushed by CI
- Netlify: Auto-deployed on main branch

## Development Tips

**Fast Iteration:**
```bash
# Backend only
npm run dev

# Electron with hot reload
npm run electron:dev

# PWA development
npm run dev
# In another terminal: serve public
```

**Clean Builds:**
```bash
# Clean all build artifacts
rm -rf dist dist-electron build android/app/build ios/App/build

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

**Debug Mode:**
```bash
# Enable verbose logging
DEBUG=* npm run build

# Electron debug
npm run electron:dev
# DevTools will auto-open
```

## Additional Resources

- [Electron Builder Docs](https://www.electron.build/)
- [Capacitor Docs](https://capacitorjs.com/docs)
- [Workbox Docs](https://developers.google.com/web/tools/workbox)
- [Docker Docs](https://docs.docker.com/)

## Need Help?

- 📖 [Main README](README.md)
- 🐛 [Report Issues](https://github.com/sydnikol/adaptive-support-hub/issues)
- 💬 [Discussions](https://github.com/sydnikol/adaptive-support-hub/discussions)

---

**Happy Building! 🚀**
