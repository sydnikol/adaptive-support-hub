'use client'

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useTheme } from '@/components/theme-provider'
import { Settings, Palette, Bell, Accessibility, Database, Cloud, Lock } from 'lucide-react'

export default function SettingsPage() {
  const { theme, setTheme, lowSpoonMode, toggleLowSpoonMode } = useTheme()

  const themes = [
    { id: 'dark', name: 'Dark', description: 'Default dark theme' },
    { id: 'dark-velvet', name: 'Dark Velvet', description: 'Purple velvet aesthetic' },
    { id: 'modern-noir', name: 'Modern Noir', description: 'Sleek monochrome' },
    { id: 'gothic-grimoire', name: 'Gothic Grimoire', description: 'Mystical gold accents' },
  ]

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <header>
        <h1 className="text-3xl font-serif font-bold mb-2 flex items-center gap-2">
          <Settings className="w-8 h-8" />
          Settings
        </h1>
        <p className="text-muted-foreground">
          Customize your KolHub OS experience
        </p>
      </header>

      {/* Theme Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Palette className="w-5 h-5" />
            Aesthetic & Theme
          </CardTitle>
          <CardDescription>
            Customize the visual appearance of your system
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h3 className="text-sm font-medium mb-3">Theme Selection</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {themes.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTheme(t.id as any)}
                  className={`p-4 rounded-lg border-2 text-left transition-all ${
                    theme === t.id
                      ? 'border-primary bg-primary/10'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  <p className="font-medium">{t.name}</p>
                  <p className="text-sm text-muted-foreground">{t.description}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Low Spoon Mode</p>
                <p className="text-sm text-muted-foreground">
                  Simplified UI with high contrast and reduced animations
                </p>
              </div>
              <Button
                variant={lowSpoonMode ? "default" : "outline"}
                onClick={toggleLowSpoonMode}
              >
                {lowSpoonMode ? 'Enabled' : 'Disabled'}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Accessibility Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Accessibility className="w-5 h-5" />
            Accessibility
          </CardTitle>
          <CardDescription>
            Configure accessibility features
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Reduce Motion</p>
              <p className="text-sm text-muted-foreground">
                Minimize animations and transitions
              </p>
            </div>
            <Button variant="outline">Configure</Button>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">High Contrast</p>
              <p className="text-sm text-muted-foreground">
                Increase color contrast for better visibility
              </p>
            </div>
            <Button variant="outline">Configure</Button>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Font Size</p>
              <p className="text-sm text-muted-foreground">
                Adjust text size throughout the app
              </p>
            </div>
            <Button variant="outline">Configure</Button>
          </div>
        </CardContent>
      </Card>

      {/* Notifications */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="w-5 h-5" />
            Notifications
          </CardTitle>
          <CardDescription>
            Manage alerts and reminders
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Medication Reminders</p>
              <p className="text-sm text-muted-foreground">
                Get notified when it's time to take medications
              </p>
            </div>
            <Button variant="outline">Configure</Button>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Routine Triggers</p>
              <p className="text-sm text-muted-foreground">
                Automatic notifications for scheduled routines
              </p>
            </div>
            <Button variant="outline">Configure</Button>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Weather Alerts</p>
              <p className="text-sm text-muted-foreground">
                Get notified about weather changes
              </p>
            </div>
            <Button variant="outline">Configure</Button>
          </div>
        </CardContent>
      </Card>

      {/* Integrations */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Cloud className="w-5 h-5" />
            Integrations
          </CardTitle>
          <CardDescription>
            Connect external services
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Spotify</p>
              <p className="text-sm text-muted-foreground">
                Connect for bedtime playlist automation
              </p>
            </div>
            <Button variant="outline">Connect</Button>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Google Docs/Sheets</p>
              <p className="text-sm text-muted-foreground">
                Sync documents and spreadsheets
              </p>
            </div>
            <Button variant="outline">Connect</Button>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Notion</p>
              <p className="text-sm text-muted-foreground">
                Import and export data with Notion
              </p>
            </div>
            <Button variant="outline">Connect</Button>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Weather API</p>
              <p className="text-sm text-muted-foreground">
                Enable weather-based features
              </p>
            </div>
            <Button variant="outline">Connect</Button>
          </div>
        </CardContent>
      </Card>

      {/* Data & Privacy */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lock className="w-5 h-5" />
            Data & Privacy
          </CardTitle>
          <CardDescription>
            Manage your data and privacy settings
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Export Data</p>
              <p className="text-sm text-muted-foreground">
                Download all your data in JSON format
              </p>
            </div>
            <Button variant="outline">Export</Button>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Backup Database</p>
              <p className="text-sm text-muted-foreground">
                Create a backup of your entire database
              </p>
            </div>
            <Button variant="outline">Backup</Button>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Care Circle Access</p>
              <p className="text-sm text-muted-foreground">
                Manage who can access your information
              </p>
            </div>
            <Button variant="outline">Manage</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
