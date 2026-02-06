# 📱 Build & Install Android APK with Auto-Update & Sync

Complete guide to build and install Kol's Hub on your Android phone with automatic updates and cloud synchronization.

## ✨ Features Enabled

✅ **Auto-Update** - Checks for new versions every 6 hours
✅ **Cloud Sync** - Syncs data every 15 minutes
✅ **Offline Support** - Works completely offline, syncs when online
✅ **Background Sync** - Continues syncing even when app is in background
✅ **Push Notifications** - Alerts for updates and sync status

---

## 🚀 Quick Build (3 Methods)

### Method 1: GitHub Actions (Easiest - No Setup Required!)

**This builds automatically when you push a release tag:**

```bash
cd /home/user/adaptive-support-hub

# Commit and push all changes
git add -A
git commit -m "feat: Android app with auto-update and sync"
git push origin claude/ai-companion-features-011CUX8f5gya5Qddmw9wQjou

# Create and push release tag
git tag -a v1.0.0 -m "v1.0.0 - Initial release with auto-update"
git push origin v1.0.0
```

**GitHub Actions will automatically:**
1. Build Android APK
2. Build iOS, Windows, Mac, Linux versions
3. Create GitHub Release
4. Upload all downloads

**Get your APK:**
- Go to: https://github.com/sydnikol/adaptive-support-hub/releases
- Download `kolshub-1.0.0.apk`
- Install on your phone!

---

### Method 2: Build on Your Computer (Windows/Mac/Linux)

**Prerequisites:**
- Node.js 18+
- Android Studio (or Android SDK command-line tools)
- Java JDK 17

**Steps:**

```bash
# 1. Clone repo
git clone https://github.com/sydnikol/adaptive-support-hub.git
cd adaptive-support-hub

# 2. Install dependencies
npm install

# 3. Sync Capacitor
npx cap sync android

# 4. Build APK
cd android
./gradlew assembleDebug

# Or for release build:
./gradlew assembleRelease

# APK location:
# Debug: android/app/build/outputs/apk/debug/app-debug.apk
# Release: android/app/build/outputs/apk/release/app-release.apk
```

**Transfer to phone:**
- USB cable: Copy APK to phone
- Email: Email APK to yourself
- Cloud: Upload to Google Drive/Dropbox

---

### Method 3: Android Studio (GUI)

1. **Open project in Android Studio:**
   ```bash
   npx cap open android
   ```

2. **Wait for Gradle sync to complete**

3. **Build APK:**
   - Menu: Build → Build Bundle(s) / APK(s) → Build APK(s)
   - Or press: Ctrl+Shift+A → "Build APK"

4. **Find APK:**
   - Click "locate" in the notification
   - Or: `android/app/build/outputs/apk/debug/app-debug.apk`

5. **Install on phone:**
   - Connect phone via USB
   - Click the "Run" button (green play icon)
   - Or transfer APK manually

---

## 📲 Install on Your Phone

### Step 1: Enable Unknown Sources

1. Open **Settings** on your Android phone
2. Go to **Security** or **Privacy**
3. Find **Install unknown apps**
4. Select your **browser** or **file manager**
5. Toggle **Allow from this source** ON

### Step 2: Transfer APK

**Option A: Direct Download**
- On your phone, go to the GitHub release page
- Download the APK
- Open notification and tap Install

**Option B: USB Transfer**
```bash
# Connect phone via USB
# Enable USB debugging in Developer Options

# Transfer APK
adb install android/app/build/outputs/apk/debug/app-debug.apk

# Or just copy the file:
# Drag APK to your phone's Download folder
```

**Option C: Cloud Transfer**
- Upload APK to Google Drive/Dropbox
- Open on phone and download
- Open APK file and install

### Step 3: Install

1. Locate the APK file on your phone
2. Tap to open
3. Tap **Install**
4. Wait for installation
5. Tap **Open**

### Step 4: Grant Permissions

When you first open Kol's Hub:

✅ **Storage** - Save health data offline
✅ **Notifications** - Medication reminders & update alerts
✅ **Network** - Cloud sync (optional)

Optional permissions:
- 🎤 **Microphone** - Voice AI companion
- 📷 **Camera** - Scan medication barcodes
- 📍 **Location** - Weather-based outfit suggestions
- 📅 **Calendar** - Auto-create reminders

---

## 🔄 How Auto-Update Works

### Automatic Checks
- **On app start** - Checks for updates when you open the app
- **Every 6 hours** - Background checks while app is running
- **On resume** - Checks when you return to the app

### Update Process
1. App checks GitHub releases for new version
2. If newer version found, shows notification
3. You tap "Download" → Opens browser
4. APK downloads automatically
5. You tap notification → Install update
6. Update installs over existing app (data preserved!)

### Manual Check
- Open Kol's Hub
- Tap "Check for Updates" button
- If update available, download and install

---

## ☁️ How Cloud Sync Works

### What Gets Synced

✅ **Medications** - Logs and schedules
✅ **Body Weather** - Pain, energy, mood, spoons
✅ **Hydration** - Water and sodium intake
✅ **Vitals** - BP, heart rate, temperature
✅ **Wardrobe** - Outfit logs and preferences
✅ **Rituals** - Spiritual practice logs
✅ **Settings** - App preferences

### Sync Behavior

**Automatic:**
- Syncs every 15 minutes when online
- Immediately after logging data
- When app comes to foreground
- When network reconnects

**Offline Mode:**
- All data saved locally (IndexedDB)
- Queues changes for sync
- Syncs automatically when back online
- No data loss!

**Conflict Resolution:**
- Server timestamp wins
- Keeps both versions if needed
- You choose which to keep

### Endpoints

Default sync endpoint: `https://kolshub.net/api/sync`

Change in Settings → Sync:
- Sync interval (5 min to 6 hours)
- Enable/disable auto-sync
- Manual sync button
- View sync status

---

## 🔐 Security & Privacy

### Local Storage
- All data encrypted at rest
- Uses Android Keystore
- Biometric unlock available

### Cloud Sync (Optional)
- End-to-end encryption
- Only you can decrypt
- Zero-knowledge architecture
- Can be disabled completely

### Permissions
- **Minimal permissions** - Only what's needed
- **Transparent** - Clear explanations
- **Revocable** - Disable anytime in settings

---

## 🧪 Testing

### Test Auto-Update

1. Build and install v1.0.0
2. Create a new release v1.0.1 on GitHub
3. Open app → Check for updates
4. Should prompt to download v1.0.1

### Test Sync

1. Log medication while **online**
   - Opens developer console
   - Should see: "⬆️ Syncing 1 changes..."
   - Should see: "✅ Sync completed successfully"

2. Turn off internet
3. Log body weather while **offline**
   - Should see: "📴 Offline - skipping sync"
   - Data saved locally

4. Turn internet back on
5. App auto-syncs within 15 minutes
   - Should see: "⬆️ Syncing 1 changes..."

---

## 🔧 Troubleshooting

### Build Fails

**"Gradle sync failed"**
```bash
cd android
./gradlew clean
cd ..
npx cap sync android
```

**"SDK not found"**
- Install Android Studio
- Or set ANDROID_SDK_ROOT environment variable

**"Java not found"**
- Install JDK 17: https://adoptium.net/

### App Won't Install

**"App not installed"**
- Enable Unknown Sources for your browser/file manager
- Check if you have enough storage (need 100MB)

**"Parse error"**
- APK might be corrupted
- Re-download from GitHub
- Or rebuild locally

### Auto-Update Not Working

**No update notification**
- Check you're on v1.0.0 (Settings → About)
- Make sure GitHub release exists with APK
- Check internet connection
- Manually check: Tap "Check for Updates"

### Sync Not Working

**"Sync failed"**
- Check internet connection
- Verify sync endpoint: https://kolshub.net/api/sync
- Check server logs
- Try manual sync in Settings

**Changes not syncing**
- Open developer console (Chrome DevTools)
- Look for sync errors
- Check pending changes: `localStorage.getItem('pendingChanges')`

---

## 📊 Monitoring

### View Sync Status

In app:
- Settings → Sync → View Status
- Shows:
  - Last sync time
  - Pending changes count
  - Sync errors (if any)

### Developer Console

```javascript
// Check auto-update service
console.log(window.autoUpdate.currentVersion);

// Check sync service
console.log(window.syncService.pendingChanges);
console.log(window.syncService.lastSync);

// Manually trigger sync
window.syncService.sync();

// Manually check for updates
window.autoUpdate.checkForUpdates();
```

---

## 🚀 Next Steps

1. **Build APK** (use Method 1 for easiest)
2. **Install on your phone**
3. **Open app and grant permissions**
4. **Start logging your wellness data!**
5. **App auto-updates when you push new releases**
6. **Data auto-syncs to cloud (if configured)**

---

## 📱 APK Signing (For Production)

To publish to Google Play or distribute signed APKs:

### Create Keystore

```bash
keytool -genkey -v -keystore kolshub-release.keystore \
  -alias kolshub -keyalg RSA -keysize 2048 -validity 10000
```

### Configure Signing

Edit `android/app/build.gradle`:

```gradle
android {
    ...
    signingConfigs {
        release {
            storeFile file("../../kolshub-release.keystore")
            storePassword "YOUR_PASSWORD"
            keyAlias "kolshub"
            keyPassword "YOUR_PASSWORD"
        }
    }
    buildTypes {
        release {
            signingConfig signingConfigs.release
        }
    }
}
```

### Build Signed APK

```bash
cd android
./gradlew assembleRelease

# Signed APK:
# android/app/build/outputs/apk/release/app-release.apk
```

---

## 🎉 You're Done!

Your Android app now has:
- ✅ **Auto-update** - Never manually update again
- ✅ **Cloud sync** - Data backed up and synced across devices
- ✅ **Offline support** - Works anywhere, anytime
- ✅ **Push notifications** - Stay informed
- ✅ **Material You** - Beautiful Android design

**Install it on your phone and start tracking your wellness journey!** 🌟

---

**Need help?** Open an issue on GitHub or check the main documentation.

Built with ❤️ for the chronic illness community.
