# KolHub OS - Deployment & Platform Guide

## 🌐 Cross-Platform Support

KolHub OS works on:
- ✅ **Web** (any modern browser)
- ✅ **Desktop** (Windows, macOS, Linux via browser or PWA)
- ✅ **iPhone** (iOS 11.3+, Safari, PWA installation)
- ✅ **Android** (Chrome 67+, PWA installation)

---

## 🚀 Quick Start (Development)

### 1. Install Dependencies
```bash
npm install
```

### 2. Generate Database Client
```bash
npm run db:generate
```

### 3. Initialize Database
```bash
npm run db:push
```

### 4. Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 📱 PWA Installation

### iPhone (iOS)

1. Open Safari (must be Safari, not Chrome)
2. Navigate to your deployed URL
3. Tap the **Share** button (square with up arrow)
4. Scroll down and tap **"Add to Home Screen"**
5. Name it "KolHub OS"
6. Tap **Add**

**Features on iOS:**
- App icon on home screen
- Launches in full-screen (no Safari UI)
- Works offline (cached data)
- Emergency profile accessible from lock screen (via app)

**iOS Limitations:**
- Must use Safari (Chrome/Firefox don't support PWA install on iOS)
- Background sync limited
- No push notifications without additional setup

### Android

1. Open **Chrome** browser
2. Navigate to your deployed URL
3. Tap the **three-dot menu** (⋮)
4. Tap **"Add to Home screen"** or **"Install app"**
5. Confirm installation

**Features on Android:**
- Full PWA support
- App icon on home screen
- Splash screen on launch
- Works offline
- Background sync support
- Can receive notifications (if configured)

### Desktop (Windows, macOS, Linux)

**Chrome/Edge:**
1. Open the app in browser
2. Look for **install icon** (⊕) in address bar
3. Click "Install"

**Or manually:**
1. Click three-dot menu (⋮)
2. Select **"Install KolHub OS..."**
3. Confirm

**Features on Desktop:**
- Standalone app window
- Keyboard shortcuts
- File system access (for exports)
- Better performance than in-browser

---

## 🏗️ Production Deployment

### Option 1: Vercel (Recommended - Free)

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repo
5. Vercel auto-detects Next.js
6. Add environment variables (if using AI features)
7. Deploy

**Environment Variables to Set:**
```
DATABASE_URL=file:./dev.db
ANTHROPIC_API_KEY=your-key-here (optional)
```

**Custom Domain:**
- Vercel provides free `.vercel.app` domain
- Can add custom domain (e.g., `kolhub.com`)

### Option 2: Netlify

1. Build the app: `npm run build`
2. Install Netlify CLI: `npm i -g netlify-cli`
3. Run: `netlify deploy --prod`
4. Follow prompts

### Option 3: Self-Hosted (VPS/Cloud)

**Requirements:**
- Node.js 18+
- PM2 (process manager)

**Setup:**
```bash
# Install dependencies
npm install

# Build
npm run build

# Install PM2
npm i -g pm2

# Start with PM2
pm2 start npm --name "kolhub-os" -- start

# Save PM2 config
pm2 save
pm2 startup
```

**Nginx reverse proxy:**
```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

---

## 📊 Platform-Specific Features

### Mobile Optimizations Built-In

✅ **Touch-friendly UI**
- Large tap targets (44x44px minimum)
- Swipe gestures (where applicable)
- Bottom navigation for thumb reach
- Pull-to-refresh support

✅ **Responsive Design**
- Breakpoints: mobile (< 768px), tablet (768-1024px), desktop (> 1024px)
- Adaptive layouts
- Collapsible menus on mobile
- Card-based UI for easy scrolling

✅ **Performance**
- Code splitting (each route loads independently)
- Image optimization
- Lazy loading
- Service worker caching

✅ **Offline Support**
- Service worker caches all routes
- Offline data persistence (SQLite)
- Background sync (when online)
- "You're offline" indicator

### Accessibility Features

✅ **Low-Spoon Mode**
- Simplified UI
- High contrast
- Reduced animations
- Larger text
- One-tap toggle in navigation

✅ **Screen Reader Support**
- Semantic HTML
- ARIA labels
- Keyboard navigation
- Focus indicators

✅ **Customization**
- 4 themes (Dark Velvet, Modern Noir, Gothic Grimoire, Default)
- Font size adjustment
- Color contrast options
- Motion reduction

---

## 🔒 Security & Privacy

### Data Storage

**Local-First by Default:**
- All data stored in local SQLite database
- No external servers (unless you add integrations)
- No analytics
- No tracking

**Where Data Lives:**
- **Browser**: IndexedDB + localStorage
- **Mobile PWA**: App-specific storage (can't be accessed by other apps)
- **Desktop PWA**: User data directory

### Optional Cloud Sync

If you want to sync across devices:
1. Deploy backend API separately
2. Enable sync in Settings
3. Uses encrypted transmission
4. You control the server

### Export & Backup

**Manual Export:**
- Settings → Data & Privacy → Export Data
- Formats: JSON, CSV, PDF
- Full or filtered (health-only, creative-only, etc.)

**Auto-Backup:**
- Settings → Data & Privacy → Auto-Backup
- Schedule: daily, weekly, monthly
- Destination: local or cloud (if configured)

---

## 🧪 Testing Checklist

### Before Deploying

- [ ] Run `npm run build` successfully
- [ ] Test all routes load
- [ ] Test theme switching
- [ ] Test Low-Spoon Mode
- [ ] Test database operations
- [ ] Verify PWA manifest
- [ ] Check service worker registration
- [ ] Test offline mode
- [ ] Verify responsive design on mobile simulator

### Mobile Testing

**iOS (Safari):**
- [ ] Install as PWA
- [ ] Test home screen icon
- [ ] Test full-screen launch
- [ ] Test offline functionality
- [ ] Test emergency profile access
- [ ] Test all major features

**Android (Chrome):**
- [ ] Install as PWA
- [ ] Test splash screen
- [ ] Test notification permission (if applicable)
- [ ] Test offline mode
- [ ] Test all major features

---

## 🐛 Troubleshooting

### Build Fails

**Fonts not loading:**
- ✅ Fixed: Now uses system fonts (no Google Fonts)

**ESLint errors:**
- ✅ Fixed: Disabled `react/no-unescaped-entities`

**Prisma errors:**
- Run: `npm run db:generate`
- Then: `npm run db:push`

### PWA Not Installing

**iOS:**
- Must use Safari (not Chrome)
- Check if manifest.json is accessible
- Verify HTTPS (required for PWA)

**Android:**
- Check if service worker registered
- Verify manifest.json
- Must be HTTPS (except localhost)

### Database Issues

**Reset database:**
```bash
rm prisma/dev.db
npm run db:push
```

**View database:**
```bash
npm run db:studio
```

---

## 📈 Performance Tips

1. **Enable gzip/brotli** compression on your server
2. **Use CDN** for static assets (if hosting yourself)
3. **Enable HTTP/2** for faster loading
4. **Set cache headers** properly
5. **Monitor Core Web Vitals** (built into Next.js)

---

## 🔄 Updates & Maintenance

### Updating the App

1. Pull latest code
2. `npm install` (if dependencies changed)
3. `npm run db:generate` (if schema changed)
4. `npm run build`
5. Redeploy

### Database Migrations

When schema changes:
```bash
npm run db:generate
npm run db:push
```

**Warning:** `db:push` can lose data. For production, use Prisma Migrate:
```bash
npx prisma migrate dev --name your_migration_name
```

---

## 📞 Support

### Built-In Help
- Check EVOLUTION.md for feature documentation
- README.md for full feature list
- In-app help (coming soon)

### Common Issues
See GitHub Issues (if applicable)

---

## 🎨 Customization

### Themes
Edit `tailwind.config.ts` to add custom color schemes.

### Fonts
Update `tailwind.config.ts` fontFamily section.

### Icons
Replace `/public/icon.svg` with your custom icon.

---

**Version**: 1.1.0
**Last Updated**: October 25, 2025
**Platform Support**: Web, iOS 11.3+, Android Chrome 67+, Desktop (all modern browsers)

---

*Built with ❤️ for Kol. This is YOUR system.*
