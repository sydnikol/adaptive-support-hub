# 📱 Install Kol's Hub on Your Android Phone

Quick guide to get Kol's Hub running on your Android device!

## Method 1: Direct APK Install (Fastest)

### Step 1: Enable Unknown Sources
1. Open **Settings** on your phone
2. Go to **Security** or **Privacy**
3. Find **Install unknown apps** or **Unknown sources**
4. Select your **browser** (Chrome, Firefox, etc.)
5. Toggle **Allow from this source** to ON

### Step 2: Download APK
1. Open your phone's browser
2. Go to: **https://kolshub.net/download**
3. Tap **Download for Android**
4. File will download (look for notification)

### Step 3: Install
1. Open **Downloads** or tap the download notification
2. Tap **kolshub-1.0.0.apk**
3. Tap **Install**
4. Wait for installation to complete
5. Tap **Open** or find app in drawer

### Step 4: Grant Permissions
When you first open Kol's Hub, grant these permissions:
- ✅ **Storage** - Save health data offline
- ✅ **Camera** - Scan medication barcodes
- ✅ **Notifications** - Medication reminders
- ✅ **Microphone** - Voice AI companion
- ✅ **Location** (optional) - Weather-based outfit suggestions
- ✅ **Calendar** (optional) - Auto-create appointment reminders
- ✅ **Biometric** (optional) - Fingerprint/face unlock

---

## Method 2: Build from Source

If you want to build the APK yourself:

```bash
# On your computer
git clone https://github.com/sydnikol/adaptive-support-hub.git
cd adaptive-support-hub
npm install
npm run build:android

# APK will be at:
# android/app/build/outputs/apk/release/app-release.apk

# Transfer to phone via USB, email, or cloud storage
```

---

## Method 3: Google Play Store (Coming Soon)

Kol's Hub will be available on Google Play Store soon!
- **Status:** Pending review
- **ETA:** 1-2 weeks
- **Link:** Will update when live

---

## Quick Start After Install

### 1. Welcome Setup
- Choose your theme (Gothic Dark, Dark Velvet, Modern Noir)
- Set your language
- Skip or complete health profile

### 2. Add Your First Data
- Tap **Body Weather** to log how you're feeling
- Tap **Medications** to add your meds
- Tap **Hydration** to log water intake

### 3. Connect Integrations (Optional)
- **Settings** → **Integrations**
- Connect: Fitbit, Google Calendar, Spotify, etc.
- Enter API keys if needed

### 4. Try Voice AI
- Tap the **microphone** icon
- Say: "How am I feeling today?"
- ChronoMuse responds!

### 5. Explore Features
- 👗 **Wardrobe** - Get outfit suggestions
- 🕯️ **Rituals** - Track spiritual practices
- 📊 **Reports** - Generate doctor reports
- 👥 **Community** - Connect with others

---

## Troubleshooting

### App Won't Install
**Error:** "App not installed"
- **Solution:** Make sure you enabled "Unknown sources" for your browser
- Try: Settings → Apps → Browser → Install unknown apps → Allow

### App Crashes on Open
**Error:** App closes immediately
- **Solution:** Uninstall and reinstall
- Check: Your Android version (need 8.0+)
- Try: Clear cache (Settings → Apps → Kol's Hub → Storage → Clear cache)

### Permissions Denied
**Error:** Can't access camera/microphone
- **Solution:** Settings → Apps → Kol's Hub → Permissions → Enable all

### No Internet Connection
**Good news:** Kol's Hub works offline!
- All data saved locally in IndexedDB
- Syncs when you're back online
- AI features need internet

### Storage Full
**Error:** Can't save data
- **Solution:** Free up 100MB+ space
- Check: Settings → Storage → Free up space

---

## Data & Privacy

✅ **All data stored locally** on your device
✅ **No tracking or analytics**
✅ **Optional cloud backup** (encrypted)
✅ **You control your data**
✅ **Export anytime** (JSON, CSV, PDF)

---

## Update Process

**Auto-updates:**
- App checks for updates automatically
- Notification when new version available
- Tap to download and install

**Manual update:**
- Go to kolshub.net/download
- Download latest APK
- Install over existing app (data preserved)

---

## Uninstall

To remove Kol's Hub:
1. Settings → Apps → Kol's Hub
2. Tap **Uninstall**
3. Confirm

**Note:** This deletes all local data. Export first if you want to keep it!

---

## Need Help?

- 📖 **Docs:** https://docs.kolshub.net
- 🐛 **Report Issues:** https://github.com/sydnikol/adaptive-support-hub/issues
- 💬 **Community:** https://community.kolshub.net
- 📧 **Email:** support@kolshub.net

---

## Android Features

✅ Material You dynamic theming
✅ Adaptive icons
✅ Notification channels
✅ Fingerprint/Face unlock
✅ Quick Settings tiles
✅ App shortcuts
✅ Share sheet integration
✅ Picture-in-picture (telemedicine)
✅ Battery optimization exclusion
✅ Wear OS sync (if you have smartwatch)

---

## Compatibility

**Minimum:** Android 8.0 (Oreo)
**Recommended:** Android 12+
**Tested on:** Samsung, Google Pixel, OnePlus, Motorola
**File size:** ~50 MB
**Storage needed:** 100 MB (for data)

---

## Pro Tips

**Battery Life:**
- Settings → Battery → Kol's Hub → Unrestricted
- Prevents Android from stopping medication reminders

**Always-On Display:**
- Body weather widget shows on lock screen
- Quick glance at your stats

**Widgets:**
- Long-press home screen → Widgets → Kol's Hub
- Add: Medication tracker, Body weather, Quick log

**Offline Mode:**
- Download sync all data before traveling
- Settings → Offline Mode → Download all

---

**Enjoy Kol's Hub! Your adaptive wellness companion is ready! 🌟**
