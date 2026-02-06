// Auto-update service for Kol's Hub
class AutoUpdateService {
  constructor() {
    this.updateCheckURL = 'https://api.github.com/repos/sydnikol/adaptive-support-hub/releases/latest';
    this.currentVersion = '1.0.0';
    this.checkInterval = 6 * 60 * 60 * 1000; // Check every 6 hours
  }

  async initialize() {
    console.log('🔄 Auto-update service initialized');

    // Check for updates on app start
    await this.checkForUpdates();

    // Set up periodic checks
    setInterval(() => {
      this.checkForUpdates();
    }, this.checkInterval);

    // Listen for resume event (app comes back to foreground)
    if (window.Capacitor) {
      const { App } = window.Capacitor.Plugins;
      App.addListener('appStateChange', ({ isActive }) => {
        if (isActive) {
          this.checkForUpdates();
        }
      });
    }
  }

  async checkForUpdates() {
    try {
      console.log('Checking for updates...');

      const response = await fetch(this.updateCheckURL);
      const data = await response.json();

      const latestVersion = data.tag_name.replace('v', '');

      if (this.isNewerVersion(latestVersion, this.currentVersion)) {
        console.log(`🎉 New version available: ${latestVersion}`);
        this.promptUpdate(latestVersion, data);
      } else {
        console.log('✅ App is up to date');
      }
    } catch (error) {
      console.error('Error checking for updates:', error);
    }
  }

  isNewerVersion(latest, current) {
    const latestParts = latest.split('.').map(Number);
    const currentParts = current.split('.').map(Number);

    for (let i = 0; i < 3; i++) {
      if (latestParts[i] > currentParts[i]) return true;
      if (latestParts[i] < currentParts[i]) return false;
    }
    return false;
  }

  async promptUpdate(version, releaseData) {
    const apkAsset = releaseData.assets.find(asset =>
      asset.name.endsWith('.apk')
    );

    if (!apkAsset) {
      console.log('No APK found in release');
      return;
    }

    const message = `New version ${version} is available!\n\n` +
                   `What's new:\n${releaseData.body || 'Bug fixes and improvements'}\n\n` +
                   `Would you like to download it now?`;

    if (confirm(message)) {
      await this.downloadUpdate(apkAsset.browser_download_url);
    }
  }

  async downloadUpdate(downloadUrl) {
    try {
      // Show downloading notification
      this.showNotification('Downloading update...', 'Please wait');

      // Open download URL in browser
      if (window.Capacitor) {
        const { Browser } = window.Capacitor.Plugins;
        await Browser.open({ url: downloadUrl });
      } else {
        window.open(downloadUrl, '_blank');
      }

      this.showNotification('Download started', 'Install the APK when download completes');
    } catch (error) {
      console.error('Error downloading update:', error);
      alert('Failed to download update. Please try again later.');
    }
  }

  showNotification(title, message) {
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification(title, {
        body: message,
        icon: '/icons/icon-192x192.png',
        badge: '/icons/badge-72x72.png',
      });
    } else {
      console.log(`${title}: ${message}`);
    }
  }

  async requestNotificationPermission() {
    if ('Notification' in window && Notification.permission === 'default') {
      await Notification.requestPermission();
    }
  }
}

// Initialize auto-update service
const autoUpdate = new AutoUpdateService();
autoUpdate.requestNotificationPermission();
autoUpdate.initialize();
