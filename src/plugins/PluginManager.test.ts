import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { PluginManager } from './PluginManager';

describe('PluginManager', () => {
  it('resolves cleanly when the plugins directory does not exist', async () => {
    const manager = new PluginManager(
      path.join(os.tmpdir(), 'ash-no-such-plugin-dir')
    );

    await expect(manager.loadPlugins()).resolves.toEqual([]);
    expect(manager.getLoadedPlugins()).toEqual([]);
  });

  it('loads, initializes, and registers a valid plugin module', async () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ash-plugins-'));
    try {
      fs.writeFileSync(
        path.join(dir, 'greeter.js'),
        "module.exports = { name: 'greeter', version: '1.0.0', initialize: async () => {} };"
      );

      const manager = new PluginManager(dir);
      const loaded = await manager.loadPlugins();

      expect(loaded.map((plugin) => plugin.name)).toEqual(['greeter']);
      expect(manager.getPlugin('greeter')?.version).toBe('1.0.0');
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });

  it('skips files that are not valid plugin modules', async () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ash-plugins-'));
    try {
      fs.writeFileSync(
        path.join(dir, 'junk.js'),
        'module.exports = { notAPlugin: true };'
      );

      const manager = new PluginManager(dir);
      await expect(manager.loadPlugins()).resolves.toEqual([]);
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });
});
