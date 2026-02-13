# Download Kol's Hub

Your personal adaptive wellness system for managing chronic conditions, daily life, and creative expression.

## 🚀 Latest Release: v1.0.0

**Release Date:** February 2025
**Download Page:** [kolshub.net/download](https://kolshub.net/download)
**GitHub Releases:** [View All Releases](https://github.com/sydnikol/adaptive-support-hub/releases)

---

## 📱 Choose Your Platform

### 🤖 Android

**Perfect for:** On-the-go health tracking, medication reminders, voice interaction

**Download:** [kolshub-v1.0.0.apk](https://github.com/sydnikol/adaptive-support-hub/releases/latest)

**Features:**
- ✅ Auto-update system (checks every 6 hours)
- ✅ Cloud sync (syncs every 15 minutes)
- ✅ Offline support with local storage
- ✅ Material You design
- ✅ Voice interaction
- ✅ Push notifications for meds

**Installation:**
1. Download the APK file to your Android phone
2. Open Downloads and tap the APK file
3. Enable "Install from Unknown Sources" if prompted
4. Tap "Install" and open
5. Grant permissions when requested

**Requirements:** Android 7.0+ (API 24+)

---

### 🪟 Windows

**Perfect for:** Desktop management, large screen planning, full keyboard support

**Download:** [Kols-Hub-Setup.exe](https://github.com/sydnikol/adaptive-support-hub/releases/latest)

**Features:**
- ✅ Native Windows installer
- ✅ System tray integration
- ✅ Auto-updates
- ✅ Desktop notifications
- ✅ Keyboard shortcuts

**Installation:**
1. Download the `.exe` installer
2. Run the installer
3. Follow the installation wizard
4. Launch from Start Menu or Desktop

**Requirements:** Windows 10/11 (64-bit)

---

### 🍎 macOS

**Perfect for:** Mac users, Apple ecosystem integration, HealthKit sync

**Download:**
- [Kols-Hub.dmg](https://github.com/sydnikol/adaptive-support-hub/releases/latest) (Recommended)
- [Kols-Hub.zip](https://github.com/sydnikol/adaptive-support-hub/releases/latest) (Alternative)

**Features:**
- ✅ Universal binary (Intel + Apple Silicon)
- ✅ HealthKit integration
- ✅ Menu bar integration
- ✅ Notifications
- ✅ Dark mode support

**Installation:**
1. Download the `.dmg` file
2. Open the DMG file
3. Drag "Kol's Hub" to Applications folder
4. Launch from Applications or Spotlight

**Requirements:** macOS 11 Big Sur or later

---

### 🐧 Linux

**Perfect for:** Power users, developers, self-hosting enthusiasts

**Download:**
- [Kols-Hub.AppImage](https://github.com/sydnikol/adaptive-support-hub/releases/latest) (Universal)
- [kols-hub.deb](https://github.com/sydnikol/adaptive-support-hub/releases/latest) (Debian/Ubuntu)
- [kols-hub.rpm](https://github.com/sydnikol/adaptive-support-hub/releases/latest) (Fedora/RHEL)

**Features:**
- ✅ AppImage (no installation required)
- ✅ Native packages for major distros
- ✅ System tray support
- ✅ Desktop integration

**Installation (AppImage):**
```bash
chmod +x Kols-Hub-*.AppImage
./Kols-Hub-*.AppImage
```

**Installation (Debian/Ubuntu):**
```bash
sudo dpkg -i kols-hub_*.deb
sudo apt-get install -f  # Install dependencies
```

**Installation (Fedora/RHEL):**
```bash
sudo rpm -i kols-hub_*.rpm
```

**Requirements:** Ubuntu 20.04+, Fedora 35+, or equivalent

---

### 🌐 Web App (PWA)

**Perfect for:** Browser-based access, no installation, cross-platform

**Launch:** [kolshub.net](https://kolshub.net)

**Download for Offline:** [kolshub-pwa-v1.0.0.zip](https://github.com/sydnikol/adaptive-support-hub/releases/latest)

**Features:**
- ✅ Works in any modern browser
- ✅ Install as app on desktop/mobile
- ✅ Offline support
- ✅ Auto-updates
- ✅ No app store required

**Installation:**
1. Visit [kolshub.net](https://kolshub.net)
2. Click the "Install" button in your browser
   - Chrome: Look for install icon in address bar
   - Safari (iOS): Tap Share → Add to Home Screen
   - Firefox: Click menu → Install
3. App will work offline after first load

**Supported Browsers:** Chrome 90+, Safari 14+, Firefox 88+, Edge 90+

---

### 🐳 Docker (Self-Hosted)

**Perfect for:** Server deployment, complete control, custom hosting

**Pull Image:**
```bash
docker pull kolshub/app:latest
```

**Quick Start:**
```bash
# Run with default settings
docker run -d \
  --name kolshub \
  -p 3000:3000 \
  kolshub/app:latest
```

**With Docker Compose:**
```bash
# Download docker-compose.yml from repo
curl -O https://raw.githubusercontent.com/sydnikol/adaptive-support-hub/main/docker-compose.yml

# Start services
docker-compose up -d
```

**Features:**
- ✅ Includes MongoDB and Nginx
- ✅ Environment variable configuration
- ✅ Volume persistence
- ✅ Easy updates

**Requirements:** Docker 20.10+, Docker Compose 2.0+ (optional)

---

## 🔄 Update Instructions

### Android
**Automatic:** App checks for updates every 6 hours and prompts you to install
**Manual:** Download latest APK and install over existing app (data preserved)

### Windows/macOS/Linux
**Automatic:** Built-in auto-updater notifies when new version is available
**Manual:** Download and install latest version (settings preserved)

### Web PWA
**Automatic:** Updates automatically when you reload the page
**Manual:** Clear cache and reload

### Docker
```bash
docker pull kolshub/app:latest
docker-compose down
docker-compose up -d
```

---

## 📊 System Requirements

### Minimum Requirements
- **CPU:** 1 GHz dual-core processor
- **RAM:** 2 GB
- **Storage:** 500 MB free space
- **Network:** Internet connection (for sync features)

### Recommended Requirements
- **CPU:** 2 GHz quad-core processor
- **RAM:** 4 GB
- **Storage:** 1 GB free space
- **Network:** Broadband internet

---

## 🆘 Installation Help

### Android Issues

**"App not installed"**
- Enable "Install from Unknown Sources" in Settings → Security
- Try uninstalling old version first
- Check you have enough storage space

**"Parse error"**
- Re-download APK (file may be corrupted)
- Check your Android version (7.0+ required)

### Desktop Issues

**Windows "SmartScreen" warning**
- Click "More info" → "Run anyway"
- App is safe but not signed with expensive certificate

**macOS "Cannot be opened"**
- Right-click app → Open (first time only)
- Or: System Preferences → Security → "Open Anyway"

**Linux AppImage won't run**
- Make sure file is executable: `chmod +x Kols-Hub*.AppImage`
- Install FUSE: `sudo apt install fuse libfuse2` (Ubuntu/Debian)

---

## 🔐 Security & Privacy

- **Local-First:** All data stored locally by default
- **Encrypted Sync:** Optional cloud sync uses AES-256 encryption
- **No Tracking:** Zero analytics, zero telemetry
- **Open Source:** Review code at [github.com/sydnikol/adaptive-support-hub](https://github.com/sydnikol/adaptive-support-hub)
- **HIPAA-Ready:** Suitable for personal health information

---

## 💬 Support

- **Documentation:** [Full docs in repo](https://github.com/sydnikol/adaptive-support-hub)
- **Issues:** [GitHub Issues](https://github.com/sydnikol/adaptive-support-hub/issues)
- **Website:** [kolshub.net](https://kolshub.net)

---

## 🌟 What's New in v1.0.0

**Initial Release Features:**
- ✨ AI companion with voice interaction (ChronoMuse)
- 💊 Comprehensive health tracking (conditions, meds, vitals)
- 💧 Hydration and sodium tracking with alerts
- 👗 Wardrobe comfort engine (sensory-safe clothing)
- 📊 Body weather tracking (pain, energy, spoons)
- 🗓️ Daily rituals and routine management
- 🐾 Pet care tracking
- 🌍 Multi-language support (6 languages)
- 🔄 Cloud sync with encryption
- 📱 Mobile & desktop apps for all platforms
- 🌐 Offline-capable PWA
- 🔗 40+ app integrations (Spotify, Fitbit, Google Calendar, etc.)

---

## 📜 License

MIT License - Free and open source forever

---

**Built with 💜 for chronic illness warriors, spoonies, and adaptive living**
