# Download Kol's Hub

Get Kol's Hub on all your devices!

## 🌐 Web App (PWA)

**Access instantly from any browser:**
- [https://kolshub.net](https://kolshub.net)

**Install as app:**
1. Visit [kolshub.net](https://kolshub.net)
2. Click "Install" or "Add to Home Screen"
3. Works offline with full functionality!

**Supported Browsers:**
- Chrome/Edge 90+
- Safari 14+
- Firefox 90+

---

## 💻 Desktop Apps

### Windows
**Download for Windows 10/11:**
- [Kol's Hub Setup.exe](https://kolshub.net/download/KolsHub-Setup-1.0.0.exe) (Installer)
- [Kol's Hub Portable.exe](https://kolshub.net/download/KolsHub-Portable-1.0.0.exe) (No installation)

**Installation:**
1. Download the installer
2. Run the .exe file
3. Follow the installation wizard
4. Launch from Start Menu

### macOS
**Download for macOS 11+:**
- [Kol's Hub.dmg](https://kolshub.net/download/KolsHub-1.0.0.dmg) (Intel & Apple Silicon)

**Installation:**
1. Download the .dmg file
2. Open and drag to Applications folder
3. Launch from Applications or Spotlight

**Note:** First launch may require right-click > Open to bypass Gatekeeper

### Linux
**Download for Linux:**
- [Kol's Hub.AppImage](https://kolshub.net/download/KolsHub-1.0.0.AppImage) (Universal)
- [Kol's Hub.deb](https://kolshub.net/download/kolshub_1.0.0_amd64.deb) (Debian/Ubuntu)
- [Kol's Hub.rpm](https://kolshub.net/download/kolshub-1.0.0.x86_64.rpm) (Fedora/RHEL)

**AppImage Installation:**
```bash
chmod +x KolsHub-1.0.0.AppImage
./KolsHub-1.0.0.AppImage
```

**Debian/Ubuntu:**
```bash
sudo dpkg -i kolshub_1.0.0_amd64.deb
sudo apt-get install -f
```

**Fedora/RHEL:**
```bash
sudo rpm -i kolshub-1.0.0.x86_64.rpm
```

---

## 📱 Mobile Apps

### iOS (iPhone/iPad)
**Download from App Store:**
- [Kol's Hub on App Store](https://apps.apple.com/app/kolshub/id123456789)

**Requirements:**
- iOS 14.0 or later
- iPadOS 14.0 or later

**Features:**
- HealthKit integration
- Apple Watch support
- Siri Shortcuts
- Face ID / Touch ID

### Android
**Download from Google Play:**
- [Kol's Hub on Google Play](https://play.google.com/store/apps/details?id=com.kolshub.app)

**Direct APK Download:**
- [Kol's Hub.apk](https://kolshub.net/download/kolshub-1.0.0.apk)

**Requirements:**
- Android 8.0 (Oreo) or later

**Features:**
- Google Fit integration
- Wear OS support
- Fingerprint / Face unlock
- Material You theming

**APK Installation:**
1. Enable "Unknown Sources" in Settings
2. Download the APK
3. Open and install
4. Grant necessary permissions

---

## 🐳 Self-Hosted (Docker)

**Run on your own server:**

```bash
# Using Docker
docker pull kolshub/app:latest
docker run -p 3000:3000 --env-file .env kolshub/app:latest

# Using Docker Compose
git clone https://github.com/sydnikol/adaptive-support-hub.git
cd adaptive-support-hub
cp .env.example .env
# Edit .env with your API keys
docker-compose up -d
```

**Access at:** `http://localhost:3000`

---

## ⚙️ System Requirements

### Minimum Requirements
- **OS:** Windows 10, macOS 11, Ubuntu 20.04, iOS 14, Android 8
- **RAM:** 2 GB
- **Storage:** 500 MB
- **Internet:** Required for initial setup and sync

### Recommended
- **OS:** Windows 11, macOS 13+, Ubuntu 22.04+, iOS 16+, Android 12+
- **RAM:** 4 GB
- **Storage:** 1 GB
- **Internet:** Broadband for voice features

---

## 🔐 Security & Privacy

All downloads are:
- ✅ Code-signed and verified
- ✅ Scanned for malware
- ✅ Open source (verify on GitHub)
- ✅ No telemetry or tracking
- ✅ Local-first data storage

**Verify Downloads:**
```bash
# macOS/Linux
shasum -a 256 KolsHub-1.0.0.dmg

# Windows (PowerShell)
Get-FileHash KolsHub-Setup-1.0.0.exe -Algorithm SHA256
```

**SHA256 Checksums:**
- Windows: `abc123...`
- macOS: `def456...`
- Linux: `ghi789...`
- Android: `jkl012...`

---

## 📖 Getting Started

After installing:
1. Launch Kol's Hub
2. Complete the welcome tour
3. Add your API keys (Settings > Integrations)
4. Set up your health profile
5. Connect wearables (optional)
6. Start tracking your wellness!

**Need Help?**
- 📚 [Documentation](https://docs.kolshub.net)
- 💬 [Community Forum](https://community.kolshub.net)
- 🐛 [Report Issues](https://github.com/sydnikol/adaptive-support-hub/issues)
- 📧 [Email Support](mailto:support@kolshub.net)

---

## 🔄 Auto-Updates

**Desktop apps** automatically check for updates and notify you when a new version is available.

**Mobile apps** are updated through your app store.

**PWA** updates automatically when you reload the app.

**Docker** containers can be updated with:
```bash
docker pull kolshub/app:latest
docker-compose up -d
```

---

## 🌟 What's New

**Version 1.0.0** - Initial Release
- ✨ AI companion with voice interaction
- 💊 Comprehensive health tracking
- 👗 Wardrobe comfort engine
- 📊 Body weather tracking
- 🌍 Multi-language support
- 🔄 Cloud sync with encryption
- 📱 Mobile & desktop apps
- 🌐 Offline-capable PWA

---

**Built with ❤️ for the chronic illness community**

*Download Kol's Hub and take control of your wellness journey!*
