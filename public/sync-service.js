// Cloud sync service for Kol's Hub
class SyncService {
  constructor() {
    this.syncEndpoint = 'https://kolshub.net/api/sync';
    this.syncInterval = 15 * 60 * 1000; // Sync every 15 minutes
    this.lastSync = null;
    this.pendingChanges = [];
  }

  async initialize() {
    console.log('☁️ Sync service initialized');

    // Load pending changes from storage
    await this.loadPendingChanges();

    // Sync on app start
    await this.sync();

    // Set up periodic sync
    setInterval(() => {
      this.sync();
    }, this.syncInterval);

    // Sync when coming online
    if (window.Capacitor) {
      const { Network } = window.Capacitor.Plugins;
      Network.addListener('networkStatusChange', (status) => {
        if (status.connected) {
          console.log('📶 Network connected - syncing...');
          this.sync();
        }
      });
    } else {
      window.addEventListener('online', () => {
        console.log('📶 Network connected - syncing...');
        this.sync();
      });
    }

    // Listen for app state changes
    if (window.Capacitor) {
      const { App } = window.Capacitor.Plugins;
      App.addListener('appStateChange', ({ isActive }) => {
        if (!isActive) {
          // App going to background - save pending changes
          this.savePendingChanges();
        } else {
          // App coming to foreground - sync
          this.sync();
        }
      });
    }
  }

  async queueChange(type, data) {
    const change = {
      id: Date.now() + Math.random(),
      type,
      data,
      timestamp: new Date().toISOString(),
    };

    this.pendingChanges.push(change);
    await this.savePendingChanges();

    // Try to sync immediately if online
    if (navigator.onLine) {
      await this.sync();
    }
  }

  async sync() {
    if (!navigator.onLine) {
      console.log('📴 Offline - skipping sync');
      return;
    }

    if (this.pendingChanges.length === 0) {
      console.log('✅ No changes to sync');
      return;
    }

    try {
      console.log(`⬆️ Syncing ${this.pendingChanges.length} changes...`);

      // Send pending changes to server
      const response = await fetch(this.syncEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${await this.getAuthToken()}`,
        },
        body: JSON.stringify({
          changes: this.pendingChanges,
          lastSync: this.lastSync,
        }),
      });

      if (response.ok) {
        const result = await response.json();

        // Clear synced changes
        this.pendingChanges = [];
        this.lastSync = new Date().toISOString();
        await this.savePendingChanges();

        // Apply server changes
        if (result.changes && result.changes.length > 0) {
          await this.applyServerChanges(result.changes);
        }

        console.log('✅ Sync completed successfully');
        this.showSyncNotification('Synced', `${result.synced || 0} items synced`);
      } else {
        console.error('Sync failed:', response.statusText);
      }
    } catch (error) {
      console.error('Sync error:', error);
      // Keep pending changes for next sync attempt
    }
  }

  async loadPendingChanges() {
    try {
      const stored = localStorage.getItem('pendingChanges');
      if (stored) {
        this.pendingChanges = JSON.parse(stored);
        console.log(`📂 Loaded ${this.pendingChanges.length} pending changes`);
      }

      const lastSync = localStorage.getItem('lastSync');
      if (lastSync) {
        this.lastSync = lastSync;
      }
    } catch (error) {
      console.error('Error loading pending changes:', error);
    }
  }

  async savePendingChanges() {
    try {
      localStorage.setItem('pendingChanges', JSON.stringify(this.pendingChanges));
      if (this.lastSync) {
        localStorage.setItem('lastSync', this.lastSync);
      }
    } catch (error) {
      console.error('Error saving pending changes:', error);
    }
  }

  async applyServerChanges(changes) {
    console.log(`⬇️ Applying ${changes.length} server changes...`);

    for (const change of changes) {
      try {
        // Apply each change based on type
        switch (change.type) {
          case 'medication':
            await this.updateMedication(change.data);
            break;
          case 'body-weather':
            await this.updateBodyWeather(change.data);
            break;
          case 'hydration':
            await this.updateHydration(change.data);
            break;
          // Add more types as needed
          default:
            console.log(`Unknown change type: ${change.type}`);
        }
      } catch (error) {
        console.error(`Error applying change:`, error);
      }
    }
  }

  async getAuthToken() {
    // Get auth token from storage
    return localStorage.getItem('authToken') || '';
  }

  showSyncNotification(title, message) {
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification(title, {
        body: message,
        icon: '/icons/icon-192x192.png',
        badge: '/icons/badge-72x72.png',
        silent: true,
      });
    }
  }

  // Placeholder methods for updating local data
  async updateMedication(data) {
    console.log('Updating medication:', data);
    // Implement actual update logic
  }

  async updateBodyWeather(data) {
    console.log('Updating body weather:', data);
    // Implement actual update logic
  }

  async updateHydration(data) {
    console.log('Updating hydration:', data);
    // Implement actual update logic
  }

  // Public API for components to use
  async logMedication(data) {
    await this.queueChange('medication', data);
  }

  async logBodyWeather(data) {
    await this.queueChange('body-weather', data);
  }

  async logHydration(data) {
    await this.queueChange('hydration', data);
  }
}

// Initialize sync service
const syncService = new SyncService();
syncService.initialize();

// Make it globally available
window.syncService = syncService;
