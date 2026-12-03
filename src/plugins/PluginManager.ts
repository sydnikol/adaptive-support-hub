import * as fs from 'fs';
import * as path from 'path';

/**
 * A plugin module for the Adaptive Support Hub.
 *
 * Plugin files live in the `installed` directory next to this module
 * (src/plugins/installed in source, dist/plugins/installed once built).
 * Each plugin file must export — as its default export or as the module
 * itself — an object with at least a `name`. If it also exports an
 * `initialize` function, the manager calls it during load.
 */
export interface HubPlugin {
  name: string;
  version?: string;
  description?: string;
  initialize?: () => void | Promise<void>;
}

export class PluginManager {
  private plugins: Map<string, HubPlugin> = new Map();
  private pluginsDir: string;

  constructor(pluginsDir?: string) {
    this.pluginsDir = pluginsDir ?? path.join(__dirname, 'installed');
  }

  /**
   * Load every plugin module found in the plugins directory.
   * A missing or empty directory is not an error: the hub simply runs
   * with no plugins loaded.
   */
  async loadPlugins(): Promise<HubPlugin[]> {
    if (!fs.existsSync(this.pluginsDir)) {
      return this.getLoadedPlugins();
    }

    const entries = fs
      .readdirSync(this.pluginsDir)
      .filter((entry) => entry.endsWith('.js'));

    for (const entry of entries) {
      try {
        // eslint-disable-next-line @typescript-eslint/no-var-requires
        const mod = require(path.join(this.pluginsDir, entry));
        const plugin: HubPlugin = (mod?.default ?? mod) as HubPlugin;

        if (!plugin || typeof plugin.name !== 'string') {
          console.warn(`Skipping ${entry}: not a valid plugin module`);
          continue;
        }

        if (typeof plugin.initialize === 'function') {
          await plugin.initialize();
        }

        this.plugins.set(plugin.name, plugin);
      } catch (error) {
        console.error(`Failed to load plugin ${entry}:`, error);
      }
    }

    return this.getLoadedPlugins();
  }

  getLoadedPlugins(): HubPlugin[] {
    return Array.from(this.plugins.values());
  }

  getPlugin(name: string): HubPlugin | undefined {
    return this.plugins.get(name);
  }
}
