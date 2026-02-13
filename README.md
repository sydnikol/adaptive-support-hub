# Adaptive Support Hub - Kol's Hub

A comprehensive personal wellness and adaptive support system designed for managing chronic conditions, daily life, creativity, and community connection.

## 📥 Download Kol's Hub

**Website:** [kolshub.net](https://kolshub.net)
**Download Page:** [kolshub.net/download](https://kolshub.net/download)

### Available Platforms

| Platform | Download Link | Status |
|----------|--------------|--------|
| 🤖 **Android** | [Download APK](https://github.com/sydnikol/adaptive-support-hub/releases/latest) | ✅ Auto-update enabled |
| 🪟 **Windows** | [Download .exe](https://github.com/sydnikol/adaptive-support-hub/releases/latest) | ✅ Installer available |
| 🍎 **macOS** | [Download .dmg](https://github.com/sydnikol/adaptive-support-hub/releases/latest) | ✅ Universal binary |
| 🐧 **Linux** | [Download .AppImage](https://github.com/sydnikol/adaptive-support-hub/releases/latest) | ✅ .deb & .rpm too |
| 🌐 **Web App** | [Launch PWA](https://kolshub.net) | ✅ Offline support |
| 🐳 **Docker** | `docker pull kolshub/app:latest` | ✅ Self-hosted |

### Quick Install

**Android:**
```bash
# Download APK from GitHub Releases
# Enable "Install from Unknown Sources"
# Install and open - auto-updates enabled!
```

**Windows:**
```bash
# Download the .exe installer
# Run installer and follow prompts
```

**macOS:**
```bash
# Download the .dmg file
# Drag to Applications folder
```

**Linux:**
```bash
# AppImage (no install needed)
chmod +x Kols-Hub-*.AppImage
./Kols-Hub-*.AppImage

# Or install .deb package
sudo dpkg -i kols-hub_*.deb
```

**Web PWA:**
```
Visit https://kolshub.net
Click "Install" in your browser
Works offline!
```

**Docker:**
```bash
docker pull kolshub/app:latest
docker run -p 3000:3000 kolshub/app:latest
```

## 🌟 Features

### Health & Wellness
- **Condition Management**: Track chronic conditions (POTS, EDS, etc.) with care instructions
- **Medication Tracking**: PRN and scheduled medications with adherence monitoring
- **Vitals Monitoring**: BP, heart rate, oxygen, temperature with threshold alerts
- **Hydration & Sodium Tracking**: Daily fluid and electrolyte intake with smart alerts
- **Body Weather**: Track pain, energy, mood, and spoon count with trend analysis
- **Emergency Profile**: Quick-access crisis information for first responders

### Daily Life Management
- **Rituals**: Spiritual practices, self-care routines with low-energy variants
- **Chore Management**: Task tracking with aide assignment
- **Pet Care**: Bonding activities and care logs
- **Meal Planning**: Preferences, pantry tracking, auto-generated grocery lists
- **Communication Scripts**: Pre-written scripts for medical advocacy and difficult conversations
- **Handbooks**: Educational guides for partners, family, and caregivers

### Wardrobe Comfort Engine
- **Sensory-Safe Tracking**: Flag items by comfort, EDS-friendliness, compression support
- **Outfit Planning**: Context-aware suggestions based on pain/energy levels, weather
- **Wear Logging**: Track comfort ratings, pain levels, reliability scores
- **Backup Planning**: Always have a backup outfit ready

### AI Companion (ChronoMuse)
- **Voice Interaction**: Natural conversation with text-to-speech
- **Contextual Awareness**: Understands health data, mood, and energy levels
- **Personalized Insights**: Proactive suggestions based on wearable and activity data
- **Multi-language Support**: English, Spanish, French, German, Chinese, Japanese

### Creative & Social
- **Community Features**: Anonymous posting, support groups, shared experiences
- **Ready Player Me Avatars**: 3D avatar customization and outfit coordination
- **Music Streaming**: Mood-based playlists and automation
- **Media Automation**: Time and event-triggered playback

### App Integrations (40+ Supported Apps)
**Music & Media:**
- **Spotify**: Auto-create mood playlists, play/pause control, recommendations
- **Apple Music**: Library sync, playlist creation
- **YouTube Music**: Video streaming, music playlists

**Health & Fitness:**
- **Fitbit**: Steps, heart rate, sleep data, activity logs
- **Apple Health/HealthKit**: Comprehensive health data, vitals, medications
- **Google Fit**: Activity tracking, heart rate, step counter
- **MyFitnessPal**: Calorie tracking, nutrition data
- **WaterMinder**: Hydration tracking with reminders

**Productivity:**
- **Google Calendar**: Auto-create medication reminders, appointment scheduling
- **Todoist**: Task management, chore tracking
- **Notion**: Note sync, database integration, handbooks
- **Evernote**: Note taking, document storage

**Wellness:**
- **Calm**: Meditation sessions, sleep stories, breathwork
- **Headspace**: Guided meditation, mindfulness
- **Insight Timer**: Meditation timer, guided sessions

**Healthcare:**
- **Teladoc**: Virtual doctor visits, prescriptions
- **Doctor On Demand**: Video appointments, urgent care
- **CVS/Walgreens**: Prescription refills, delivery, reminders

**Transportation:**
- **Uber/Lyft**: Medical appointment rides, accessibility options

**Shopping:**
- **Amazon**: Medication reorder, pantry restocking
- **Instacart**: Grocery delivery, list sync

**Communication:**
- **Discord/Slack**: Community features, notifications
- **WhatsApp**: Emergency contact alerts

**Other:**
- **Weather.com**: Outfit suggestions, POTS alerts, barometric pressure
- **Sleep Cycle**: Sleep tracking, smart alarms
- **Clue/Flo**: Period tracking, symptom logging

### Technical Features
- **Wearable Integration**: Fitbit and Apple Watch/HealthKit support
- **Health Portal Sync**: myUHealth and FHIR-compliant portals
- **Telemedicine**: Twilio Video integration for remote appointments
- **Plugin System**: Extensible architecture for third-party integrations
- **Cloud Sync**: Encrypted backup to AWS/Google Cloud/Azure
- **Biometric Auth**: Fingerprint, face, and voice authentication
- **Data Export**: JSON, CSV, and printable PDF reports for doctors
- **Offline Support**: PWA with IndexedDB for offline functionality

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- MongoDB (optional, for persistence)
- API Keys:
  - Anthropic (Claude AI)
  - Deepgram (speech-to-text)
  - ElevenLabs (text-to-speech)
  - Fitbit (wearables)
  - Twilio (telemedicine)

### Installation

```bash
# Clone the repository
git clone https://github.com/sydnikol/adaptive-support-hub.git
cd adaptive-support-hub

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env
# Edit .env with your API keys

# Build the project
npm run build

# Start the server
npm start

# Or run in development mode
npm run dev
```

### Environment Variables

See `.env.example` for all required configuration options.

## 📁 Project Structure

```
src/
├── config/           # Configuration and environment setup
├── models/           # TypeScript interfaces and types
│   ├── HealthModels.ts
│   ├── WardrobeModels.ts
│   └── DailyLifeModels.ts
├── services/         # Core business logic
│   ├── AICompanionService.ts
│   ├── VoiceInteractionService.ts
│   ├── HealthManagementService.ts
│   ├── HydrationTrackingService.ts
│   ├── WardrobeComfortService.ts
│   ├── DailyLifeService.ts
│   ├── BiometricAuthService.ts
│   ├── CloudSyncService.ts
│   ├── LocalizationService.ts
│   ├── CommunityService.ts
│   ├── ReportGenerationService.ts
│   └── DataPersistenceService.ts
├── integrations/     # Third-party service integrations
│   ├── WearableIntegration.ts
│   ├── HealthPortalIntegration.ts
│   ├── TelemedicineService.ts
│   ├── MusicStreamingService.ts
│   └── ReadyPlayerMeIntegration.ts
├── plugins/          # Plugin system
│   └── PluginManager.ts
├── api/              # API routes
├── middleware/       # Express middleware
├── utils/            # Utility functions
├── locales/          # Translation files
└── index.ts          # Main server application
```

## 🎨 Design Philosophy

This system is built around the principles of:
- **Accessibility First**: Large tap targets, dyslexia-friendly fonts, high contrast options
- **Spoon Theory**: Respecting energy limitations with low-spoon variants
- **Chronic Illness Support**: Understanding POTS, EDS, and other conditions
- **Privacy & Security**: Local-first with optional encrypted cloud sync
- **Customization**: Highly adaptable to individual needs
- **Gothic Aesthetic**: Dark themes (Gothic Dark, Dark Velvet, Modern Noir)

## 🔌 API Endpoints

### Health Management
- `POST /api/health/conditions` - Add condition
- `GET /api/health/conditions/:userId` - Get user conditions
- `POST /api/health/medications` - Add medication
- `POST /api/health/medications/log` - Log medication taken
- `POST /api/health/vitals` - Log vital signs

### Hydration & Nutrition
- `POST /api/hydration/log` - Log fluid intake
- `POST /api/sodium/log` - Log sodium intake
- `GET /api/nutrition/summary/:userId/:date` - Get daily summary

### Wardrobe
- `POST /api/wardrobe/items` - Add wardrobe item
- `GET /api/wardrobe/items/:userId` - Get user wardrobe
- `POST /api/wardrobe/outfits` - Create outfit
- `POST /api/wardrobe/suggest` - Get AI outfit suggestion

### Daily Life
- `POST /api/rituals` - Add ritual
- `POST /api/body-weather` - Log body weather
- `GET /api/body-weather/trends/:userId` - Get trends

### AI & Voice
- `POST /api/ai/message` - Send message to AI companion
- `POST /api/voice/start` - Start voice session
- `POST /api/voice/transcribe` - Transcribe audio

### Reports
- `POST /api/reports/doctor` - Generate doctor report
- `GET /api/export/:userId/:format` - Export data (json/csv/pdf)

## 🧩 Plugin Development

Create custom plugins by adding a folder to `plugins/`:

```javascript
// plugins/my-plugin/manifest.json
{
  "id": "my-plugin",
  "name": "My Custom Plugin",
  "version": "1.0.0",
  "description": "Does something cool",
  "author": "You",
  "main": "index.js"
}

// plugins/my-plugin/index.js
export default class MyPlugin {
  constructor(config) {
    this.config = config;
  }

  async onLoad() {
    console.log('Plugin loaded!');
  }

  async onMessage(message) {
    // Modify AI messages
    return message;
  }

  async onWearableData(data) {
    // Process wearable data
    return data;
  }
}
```

## 🌍 Localization

Add translations in `src/locales/{lang}.json`:

```json
{
  "common": {
    "welcome": "Welcome"
  },
  "health": {
    "medicationReminder": "Time to take your medication"
  }
}
```

## 🤝 Contributing

This is a personal project, but suggestions and feedback are welcome! Please open an issue to discuss potential changes.

## 📄 License

MIT License - See LICENSE file for details

## 💖 Acknowledgments

Built with love for managing chronic illness, neurodivergence, and adaptive living.

Special thanks to the spoonies, chronic illness warriors, and disability community for inspiration and resilience.

---

**Note**: This system handles sensitive health data. Always keep your API keys secure and enable encryption for cloud sync
