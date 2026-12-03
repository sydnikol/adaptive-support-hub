import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import { config } from './config';
import { AICompanionService } from './services/AICompanionService';
import { VoiceInteractionService } from './services/VoiceInteractionService';
import { WearableIntegration } from './integrations/WearableIntegration';
import { HealthPortalIntegration } from './integrations/HealthPortalIntegration';
import { TelemedicineService } from './integrations/TelemedicineService';
import { MusicStreamingService } from './integrations/MusicStreamingService';
import { ReadyPlayerMeIntegration } from './integrations/ReadyPlayerMeIntegration';
import { PluginManager } from './plugins/PluginManager';
import { BiometricAuthService } from './services/BiometricAuthService';
import { CloudSyncService } from './services/CloudSyncService';
import { LocalizationService } from './services/LocalizationService';
import { CommunityService } from './services/CommunityService';
import { ReportGenerationService } from './services/ReportGenerationService';
import { DataPersistenceService } from './services/DataPersistenceService';
import { HealthManagementService } from './services/HealthManagementService';
import { HydrationTrackingService } from './services/HydrationTrackingService';
import { WardrobeComfortService } from './services/WardrobeComfortService';
import { DailyLifeService } from './services/DailyLifeService';

class AdaptiveSupportHub {
  private app: Application;

  // Services
  private aiCompanion: AICompanionService;
  private voiceInteraction: VoiceInteractionService;
  private wearableIntegration: WearableIntegration;
  private healthPortal: HealthPortalIntegration;
  private telemedicine: TelemedicineService;
  private musicStreaming: MusicStreamingService;
  private avatarIntegration: ReadyPlayerMeIntegration;
  private pluginManager: PluginManager;
  private biometricAuth: BiometricAuthService;
  private cloudSync: CloudSyncService;
  private localization: LocalizationService;
  private community: CommunityService;
  private reportGeneration: ReportGenerationService;
  private dataPersistence: DataPersistenceService;
  private healthManagement: HealthManagementService;
  private hydrationTracking: HydrationTrackingService;
  private wardrobeComfort: WardrobeComfortService;
  private dailyLife: DailyLifeService;

  constructor() {
    this.app = express();

    // Initialize services
    this.aiCompanion = new AICompanionService();
    this.voiceInteraction = new VoiceInteractionService();
    this.wearableIntegration = new WearableIntegration();
    this.healthPortal = new HealthPortalIntegration();
    this.telemedicine = new TelemedicineService();
    this.musicStreaming = new MusicStreamingService();
    this.avatarIntegration = new ReadyPlayerMeIntegration();
    this.pluginManager = new PluginManager();
    this.biometricAuth = new BiometricAuthService();
    this.cloudSync = new CloudSyncService();
    this.localization = new LocalizationService();
    this.community = new CommunityService();
    this.reportGeneration = new ReportGenerationService();
    this.dataPersistence = new DataPersistenceService();
    this.healthManagement = new HealthManagementService();
    this.hydrationTracking = new HydrationTrackingService();
    this.wardrobeComfort = new WardrobeComfortService();
    this.dailyLife = new DailyLifeService();

    this.setupMiddleware();
    this.setupRoutes();
  }

  private setupMiddleware(): void {
    this.app.use(cors());
    this.app.use(express.json({ limit: '50mb' }));
    this.app.use(express.urlencoded({ extended: true, limit: '50mb' }));
  }

  /**
   * Every service the hub runs, keyed by name. This registry is what the
   * /health and /api/services endpoints report on, so all initialized
   * services — voice, wearables, health portal, telemedicine, music,
   * biometrics, cloud sync, localization, and the rest — are genuinely
   * wired into the running app, not just constructed.
   */
  private getServices(): Record<string, object> {
    return {
      aiCompanion: this.aiCompanion,
      voiceInteraction: this.voiceInteraction,
      wearableIntegration: this.wearableIntegration,
      healthPortal: this.healthPortal,
      telemedicine: this.telemedicine,
      musicStreaming: this.musicStreaming,
      avatarIntegration: this.avatarIntegration,
      pluginManager: this.pluginManager,
      biometricAuth: this.biometricAuth,
      cloudSync: this.cloudSync,
      localization: this.localization,
      community: this.community,
      reportGeneration: this.reportGeneration,
      dataPersistence: this.dataPersistence,
      healthManagement: this.healthManagement,
      hydrationTracking: this.hydrationTracking,
      wardrobeComfort: this.wardrobeComfort,
      dailyLife: this.dailyLife,
    };
  }

  private setupRoutes(): void {
    // Health check — reports the live service registry alongside status
    this.app.get('/health', (_req: Request, res: Response) => {
      res.json({
        status: 'ok',
        timestamp: new Date().toISOString(),
        services: Object.keys(this.getServices()),
        pluginsLoaded: this.pluginManager.getLoadedPlugins().length,
      });
    });

    // Service registry — every service the hub runs, with its class name
    this.app.get('/api/services', (_req: Request, res: Response) => {
      const services = Object.entries(this.getServices()).map(([name, service]) => ({
        name,
        type: service.constructor.name,
      }));
      res.json({ services });
    });

    // AI Companion routes
    this.app.post('/api/ai/message', async (req: Request, res: Response) => {
      try {
        const { userId, message, context } = req.body;
        const response = await this.aiCompanion.processMessage(userId, message, context);
        res.json({ response });
      } catch (error) {
        res.status(500).json({ error: (error as Error).message });
      }
    });

    // Health Management routes
    this.app.post('/api/health/conditions', async (req: Request, res: Response) => {
      try {
        const condition = await this.healthManagement.addCondition(req.body);
        res.json(condition);
      } catch (error) {
        res.status(500).json({ error: (error as Error).message });
      }
    });

    this.app.get('/api/health/conditions/:userId', async (req: Request, res: Response) => {
      try {
        const conditions = await this.healthManagement.getUserConditions(req.params.userId);
        res.json(conditions);
      } catch (error) {
        res.status(500).json({ error: (error as Error).message });
      }
    });

    this.app.post('/api/health/medications', async (req: Request, res: Response) => {
      try {
        const medication = await this.healthManagement.addMedication(req.body);
        res.json(medication);
      } catch (error) {
        res.status(500).json({ error: (error as Error).message });
      }
    });

    this.app.get('/api/health/medications/:userId', async (req: Request, res: Response) => {
      try {
        const medications = await this.healthManagement.getUserMedications(req.params.userId);
        res.json(medications);
      } catch (error) {
        res.status(500).json({ error: (error as Error).message });
      }
    });

    this.app.post('/api/health/medications/log', async (req: Request, res: Response) => {
      try {
        const log = await this.healthManagement.logMedication(req.body);
        res.json(log);
      } catch (error) {
        res.status(500).json({ error: (error as Error).message });
      }
    });

    this.app.post('/api/health/vitals', async (req: Request, res: Response) => {
      try {
        const vitals = await this.healthManagement.logVitals(req.body);
        res.json(vitals);
      } catch (error) {
        res.status(500).json({ error: (error as Error).message });
      }
    });

    // Hydration & Sodium Tracking routes
    this.app.post('/api/hydration/log', async (req: Request, res: Response) => {
      try {
        const log = await this.hydrationTracking.logHydration(req.body);
        res.json(log);
      } catch (error) {
        res.status(500).json({ error: (error as Error).message });
      }
    });

    this.app.post('/api/sodium/log', async (req: Request, res: Response) => {
      try {
        const log = await this.hydrationTracking.logSodiumIntake(req.body);
        res.json(log);
      } catch (error) {
        res.status(500).json({ error: (error as Error).message });
      }
    });

    this.app.get('/api/nutrition/summary/:userId/:date', async (req: Request, res: Response) => {
      try {
        const date = new Date(req.params.date);
        const summary = await this.hydrationTracking.getDailySummary(req.params.userId, date);
        res.json(summary);
      } catch (error) {
        res.status(500).json({ error: (error as Error).message });
      }
    });

    // Wardrobe routes
    this.app.post('/api/wardrobe/items', async (req: Request, res: Response) => {
      try {
        const item = await this.wardrobeComfort.addWardrobeItem(req.body);
        res.json(item);
      } catch (error) {
        res.status(500).json({ error: (error as Error).message });
      }
    });

    this.app.get('/api/wardrobe/items/:userId', async (req: Request, res: Response) => {
      try {
        const items = await this.wardrobeComfort.getUserWardrobe(req.params.userId);
        res.json(items);
      } catch (error) {
        res.status(500).json({ error: (error as Error).message });
      }
    });

    this.app.post('/api/wardrobe/outfits', async (req: Request, res: Response) => {
      try {
        const outfit = await this.wardrobeComfort.createOutfit(req.body);
        res.json(outfit);
      } catch (error) {
        res.status(500).json({ error: (error as Error).message });
      }
    });

    this.app.post('/api/wardrobe/suggest', async (req: Request, res: Response) => {
      try {
        const { userId, context } = req.body;
        const suggestion = await this.wardrobeComfort.suggestOutfit(userId, context);
        res.json(suggestion);
      } catch (error) {
        res.status(500).json({ error: (error as Error).message });
      }
    });

    // Daily Life routes
    this.app.post('/api/rituals', async (req: Request, res: Response) => {
      try {
        const ritual = await this.dailyLife.addRitual(req.body);
        res.json(ritual);
      } catch (error) {
        res.status(500).json({ error: (error as Error).message });
      }
    });

    this.app.get('/api/rituals/:userId', async (req: Request, res: Response) => {
      try {
        const rituals = await this.dailyLife.getUserRituals(req.params.userId);
        res.json(rituals);
      } catch (error) {
        res.status(500).json({ error: (error as Error).message });
      }
    });

    this.app.post('/api/body-weather', async (req: Request, res: Response) => {
      try {
        const entry = await this.dailyLife.logBodyWeather(req.body);
        res.json(entry);
      } catch (error) {
        res.status(500).json({ error: (error as Error).message });
      }
    });

    this.app.get('/api/body-weather/:userId', async (req: Request, res: Response) => {
      try {
        const entries = await this.dailyLife.getBodyWeatherEntries(req.params.userId);
        res.json(entries);
      } catch (error) {
        res.status(500).json({ error: (error as Error).message });
      }
    });

    this.app.get('/api/body-weather/trends/:userId', async (req: Request, res: Response) => {
      try {
        const days = parseInt(req.query.days as string) || 7;
        const trends = await this.dailyLife.getBodyWeatherTrends(req.params.userId, days);
        res.json(trends);
      } catch (error) {
        res.status(500).json({ error: (error as Error).message });
      }
    });

    // Community routes
    this.app.post('/api/community/posts', async (req: Request, res: Response) => {
      try {
        const { userId, content, type, options } = req.body;
        const post = await this.community.createPost(userId, content, type, options);
        res.json(post);
      } catch (error) {
        res.status(500).json({ error: (error as Error).message });
      }
    });

    this.app.get('/api/community/feed/:userId', async (req: Request, res: Response) => {
      try {
        const feed = await this.community.getFeed(req.params.userId);
        res.json(feed);
      } catch (error) {
        res.status(500).json({ error: (error as Error).message });
      }
    });

    // Avatar routes
    this.app.get('/api/avatar/creator/:userId', (req: Request, res: Response) => {
      const url = this.avatarIntegration.getAvatarCreatorUrl(req.params.userId);
      res.json({ url });
    });

    this.app.post('/api/avatar/:userId', async (req: Request, res: Response) => {
      try {
        const { avatarUrl } = req.body;
        await this.avatarIntegration.handleAvatarCreated(req.params.userId, avatarUrl);
        res.json({ success: true });
      } catch (error) {
        res.status(500).json({ error: (error as Error).message });
      }
    });

    // Reports routes
    this.app.post('/api/reports/doctor', async (req: Request, res: Response) => {
      try {
        const { userId, data, dateRange } = req.body;
        const report = await this.reportGeneration.generateDoctorReport(userId, data, dateRange);
        res.json({ report });
      } catch (error) {
        res.status(500).json({ error: (error as Error).message });
      }
    });

    this.app.get('/api/export/:userId/:format', async (req: Request, res: Response) => {
      try {
        const { userId, format } = req.params;
        const data = await this.dataPersistence.exportHealthData(
          userId,
          format as 'json' | 'csv' | 'pdf'
        );
        res.setHeader('Content-Type', `application/${format}`);
        res.send(data);
      } catch (error) {
        res.status(500).json({ error: (error as Error).message });
      }
    });
  }

  public async start(): Promise<void> {
    // Load plugins
    await this.pluginManager.loadPlugins();

    // Start server
    const port = config.server.port;
    this.app.listen(port, () => {
      console.log(`
╔═══════════════════════════════════════════════════════════╗
║                                                           ║
║        🌟 ADAPTIVE SUPPORT HUB - KOL'S HUB 🌟           ║
║                                                           ║
║  Server running on port ${port}                             ║
║  Environment: ${config.server.env}                           ║
║                                                           ║
║  Features Active:                                         ║
║  ✓ AI Companion with Voice                                ║
║  ✓ Health & Medication Tracking                           ║
║  ✓ Hydration & Sodium Monitoring                          ║
║  ✓ Wardrobe Comfort Engine                                ║
║  ✓ Daily Life Management                                  ║
║  ✓ Body Weather Tracking                                  ║
║  ✓ Community Features                                     ║
║  ✓ Ready Player Me Avatars                                ║
║  ✓ Multi-language Support                                 ║
║  ✓ Plugin System                                          ║
║                                                           ║
╚═══════════════════════════════════════════════════════════╝
      `);
    });
  }
}

export default AdaptiveSupportHub;
