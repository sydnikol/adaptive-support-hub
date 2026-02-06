# 🚀 Deploy Kol's Hub to Netlify & GitHub

Complete deployment guide for getting your app live!

## 📋 Prerequisites

- ✅ GitHub account (you have this)
- ✅ Netlify account (free tier is fine)
- ✅ Domain: kolshub.net (if you have it)

---

## Part 1: Deploy to Netlify

### Option A: Automatic Deploy (Recommended)

1. **Push to Main Branch**
   ```bash
   cd /home/user/adaptive-support-hub
   git checkout main
   git merge claude/ai-companion-features-011CUX8f5gya5Qddmw9wQjou
   git push origin main
   ```

2. **Connect to Netlify**
   - Go to [app.netlify.com](https://app.netlify.com)
   - Click **Add new site** → **Import existing project**
   - Choose **GitHub**
   - Select **adaptive-support-hub** repository
   - Netlify auto-detects settings from `netlify.toml`

3. **Configure Build Settings** (already set in netlify.toml)
   - Build command: `npm run build`
   - Publish directory: `public`
   - Click **Deploy site**

4. **Add Environment Variables**
   - Site settings → Environment variables → Add
   ```
   ANTHROPIC_API_KEY=sk-ant-your-key-here
   DEEPGRAM_API_KEY=your-deepgram-key
   ELEVENLABS_API_KEY=your-elevenlabs-key
   SPOTIFY_CLIENT_ID=your-spotify-id
   SPOTIFY_CLIENT_SECRET=your-spotify-secret
   GOOGLE_CLIENT_ID=your-google-id
   GOOGLE_CLIENT_SECRET=your-google-secret
   ```

5. **Custom Domain (kolshub.net)**
   - Domain settings → Add custom domain
   - Enter: `kolshub.net`
   - Configure DNS (see below)
   - Enable HTTPS (automatic with Let's Encrypt)

### Option B: Manual Deploy

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Initialize site
netlify init

# Deploy
netlify deploy --prod
```

---

## Part 2: DNS Configuration for kolshub.net

If you own kolshub.net, point it to Netlify:

### At Your Domain Registrar (GoDaddy, Namecheap, etc.)

**Add these DNS records:**

```
Type    Name    Value                           TTL
A       @       75.2.60.5                       3600
CNAME   www     yoursitename.netlify.app        3600
```

Or use **Netlify DNS** (easier):
1. Netlify → Domain settings → Use Netlify DNS
2. Copy nameservers
3. Update at your registrar

**Wait 24-48 hours** for DNS propagation

---

## Part 3: GitHub Pages (Alternative to Netlify)

If you prefer GitHub Pages:

```bash
# Install gh-pages
npm install --save-dev gh-pages

# Add to package.json scripts:
# "deploy": "gh-pages -d public"

# Build and deploy
npm run build:pwa
npm run deploy
```

Enable in repo settings:
- Settings → Pages → Source: gh-pages branch

---

## Part 4: Set Up GitHub Releases

### Create First Release

```bash
cd /home/user/adaptive-support-hub

# Tag the release
git tag -a v1.0.0 -m "Initial release of Kol's Hub"
git push origin v1.0.0
```

### GitHub Actions Auto-Build

Already configured! When you push a tag:
- ✅ Builds Windows, macOS, Linux apps
- ✅ Builds Android APK
- ✅ Builds iOS app (if on macOS runner)
- ✅ Creates GitHub Release
- ✅ Uploads all artifacts
- ✅ Deploys to Netlify

### Add Required Secrets

Go to: GitHub repo → Settings → Secrets and variables → Actions

**Add these secrets:**

```
NETLIFY_AUTH_TOKEN=your-netlify-token
NETLIFY_SITE_ID=your-site-id
DOCKER_USERNAME=your-docker-username
DOCKER_PASSWORD=your-docker-password
ANTHROPIC_API_KEY=sk-ant-your-key
```

Optional (for code signing):
```
MACOS_CERT=base64-encoded-certificate
MACOS_CERT_PASSWORD=cert-password
WINDOWS_CERT=base64-encoded-certificate
WINDOWS_CERT_PASSWORD=cert-password
ANDROID_KEYSTORE=base64-encoded-keystore
ANDROID_KEYSTORE_PASSWORD=keystore-password
```

---

## Part 5: Make Downloads Available

### Update Download Links

Once GitHub Release is created:

1. Go to: https://github.com/sydnikol/adaptive-support-hub/releases
2. Copy download URLs for each platform
3. Update your website's download page

**Example URLs:**
```
https://github.com/sydnikol/adaptive-support-hub/releases/download/v1.0.0/KolsHub-Setup-1.0.0.exe
https://github.com/sydnikol/adaptive-support-hub/releases/download/v1.0.0/KolsHub-1.0.0.dmg
https://github.com/sydnikol/adaptive-support-hub/releases/download/v1.0.0/KolsHub-1.0.0.AppImage
https://github.com/sydnikol/adaptive-support-hub/releases/download/v1.0.0/kolshub-1.0.0.apk
```

---

## Part 6: Quick Verification

After deployment, test:

✅ **Web App:** https://kolshub.net
- Open in browser
- Install as PWA (install button should appear)
- Test offline mode (DevTools → Network → Offline)

✅ **Service Worker:**
- DevTools → Application → Service Workers
- Should show "activated and running"

✅ **Downloads:**
- https://kolshub.net/download
- All links working?

✅ **API Routes:**
- https://kolshub.net/health (should return {"status":"ok"})

---

## Part 7: Post-Deployment

### Monitor

**Netlify Dashboard:**
- Deployment status
- Build logs
- Analytics (if enabled)
- Error tracking

**GitHub:**
- Action runs
- Release downloads
- Issues/feedback

### Update Process

When you make changes:

```bash
# Make changes
git add -A
git commit -m "feat: your feature"
git push origin main

# Netlify auto-deploys!
```

For new release:
```bash
git tag -a v1.0.1 -m "Bug fixes"
git push origin v1.0.1

# GitHub Actions builds all platforms
```

---

## Part 8: SSL Certificate

Netlify provides **free SSL** automatically!

- HTTPS enabled by default
- Auto-renewal
- HTTP → HTTPS redirect

If using custom server:
```bash
# Let's Encrypt with Certbot
sudo certbot --nginx -d kolshub.net -d www.kolshub.net
```

---

## Deployment Checklist

Before going live:

- [ ] All environment variables added to Netlify
- [ ] API keys valid and have credits
- [ ] DNS configured correctly
- [ ] HTTPS enabled
- [ ] Service worker working
- [ ] PWA installable
- [ ] All integrations tested
- [ ] Error pages working (404, offline)
- [ ] Mobile responsive
- [ ] Accessibility tested
- [ ] Privacy policy page
- [ ] Terms of service page
- [ ] Contact/support info

---

## Troubleshooting

**"Build failed on Netlify"**
```bash
# Check build logs
# Common fix: Add missing env vars
# Or increase Node version in netlify.toml
```

**"Domain not connecting"**
- Wait 24-48 hours for DNS
- Check DNS records with `dig kolshub.net`
- Verify nameservers

**"API routes 404"**
- Check netlify.toml redirects
- Ensure functions deployed
- Check function logs in Netlify

**"PWA not installing"**
- Must be HTTPS
- Check manifest.json
- Verify service worker scope

---

## Advanced: CDN & Performance

Already optimized! Your `netlify.toml` includes:

✅ Asset caching
✅ Compression
✅ HTTP/2
✅ Redirects
✅ Headers for security

**Netlify Edge:**
- Global CDN (automatic)
- Instant cache purge
- DDoS protection

---

## Cost Breakdown

**Free Tier (Netlify):**
- ✅ 100 GB bandwidth/month
- ✅ 300 build minutes/month
- ✅ Unlimited sites
- ✅ Free SSL
- ✅ Form submissions (100/mo)

**Paid if needed:**
- Pro: $19/month (1TB bandwidth)
- More: Only if you go viral!

**GitHub:**
- ✅ Free for public repos
- ✅ 2000 Action minutes/month
- ✅ Unlimited releases

---

## Success! 🎉

Your app is now live at:
- 🌐 https://kolshub.net (web app)
- 📱 https://kolshub.net/download (all platforms)
- 🐳 `docker pull kolshub/app:latest`

**Share it!**
- Tweet: "Just launched Kol's Hub!"
- Reddit: r/chronicillness, r/POTS
- Discord servers
- Support groups

---

## Next Steps

1. ✅ App is live
2. Submit to app stores
3. Gather feedback
4. Iterate and improve
5. Build community!

**Need help?** Open an issue on GitHub or email support@kolshub.net

---

**Congratulations on your deployment! 🚀**
