'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import {
  getUIState,
  getSuggestedFeatures,
  getAdaptiveTheme,
  getAdaptiveLayout,
  getAllFeatureUsage,
  type UIState,
  type FeatureUsage
} from '@/lib/evolving-ui'
import { Sparkles, TrendingUp, Clock, Zap } from 'lucide-react'

interface AdaptiveDashboardProps {
  currentEnergy?: number
  currentPain?: number
}

export function AdaptiveDashboard({ currentEnergy = 5, currentPain = 3 }: AdaptiveDashboardProps) {
  const [uiState, setUIState] = useState<UIState | null>(null)
  const [suggestions, setSuggestions] = useState<string[]>([])
  const [topFeatures, setTopFeatures] = useState<FeatureUsage[]>([])
  const [adaptiveTheme, setAdaptiveTheme] = useState<string>('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadAdaptiveData()
  }, [currentEnergy, currentPain])

  async function loadAdaptiveData() {
    setLoading(true)
    try {
      // Load UI state
      const state = await getUIState()
      setUIState(state)

      // Get current time of day
      const hour = new Date().getHours()
      const timeOfDay = hour < 12 ? 'morning' : hour < 18 ? 'midday' : 'night'

      // Get suggested features based on context
      const suggested = await getSuggestedFeatures(timeOfDay, currentEnergy, currentPain)
      setSuggestions(suggested)

      // Get top used features
      const allUsage = await getAllFeatureUsage()
      const sorted = [...allUsage].sort((a, b) => b.usageCount - a.usageCount)
      setTopFeatures(sorted.slice(0, 5))

      // Get adaptive theme
      const theme = await getAdaptiveTheme(undefined, currentPain)
      setAdaptiveTheme(theme)
    } catch (error) {
      console.error('Error loading adaptive data:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <Card>
        <CardContent className="py-8">
          <div className="flex items-center justify-center">
            <Sparkles className="w-6 h-6 animate-spin text-velvet-500" />
          </div>
        </CardContent>
      </Card>
    )
  }

  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening'

  return (
    <div className="space-y-6">
      {/* Adaptive Greeting */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-velvet-500" />
            {greeting}, Kol
          </CardTitle>
          <CardDescription>
            Your interface is adapting based on your patterns
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Current Layout</p>
              <Badge variant="secondary">{uiState?.preferredLayout || 'grid'}</Badge>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Adaptive Theme</p>
              <Badge variant="secondary">{adaptiveTheme || uiState?.currentTheme}</Badge>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Low Spoon Mode</p>
              <Badge variant={uiState?.lowSpoonModeActive ? 'default' : 'outline'}>
                {uiState?.lowSpoonModeActive ? 'Active' : 'Inactive'}
              </Badge>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Total Features Tracked</p>
              <Badge variant="secondary">{topFeatures.length}</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Suggested Features */}
      {suggestions.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-blue-500" />
              Suggested for Right Now
            </CardTitle>
            <CardDescription>
              Based on time of day, energy ({currentEnergy}/10), and pain levels ({currentPain}/10)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {suggestions.map((featureId) => (
                <div
                  key={featureId}
                  className="flex items-center justify-between p-3 rounded-lg bg-accent/50"
                >
                  <span className="text-sm font-medium capitalize">
                    {featureId.replace(/-/g, ' ')}
                  </span>
                  <Button size="sm" variant="ghost" asChild>
                    <Link href={`/${featureId.split('-')[0]}`}>Open</Link>
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Top Used Features */}
      {topFeatures.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-green-500" />
              Your Most Used Features
            </CardTitle>
            <CardDescription>
              Features you rely on most - quick access here
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {topFeatures.map((feature, index) => (
                <div
                  key={feature.featureId}
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                >
                  <div className="flex items-center gap-3">
                    <Badge variant="outline" className="font-mono">
                      #{index + 1}
                    </Badge>
                    <div>
                      <p className="text-sm font-medium">{feature.featureName}</p>
                      <p className="text-xs text-muted-foreground">
                        Used {feature.usageCount} times
                      </p>
                    </div>
                  </div>
                  <div className="text-right text-xs text-muted-foreground">
                    Last: {new Date(feature.lastUsed).toLocaleDateString()}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Quick Access Features */}
      {uiState?.quickAccessFeatures && uiState.quickAccessFeatures.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-yellow-500" />
              Quick Access
            </CardTitle>
            <CardDescription>
              Your top 6 most-used features for instant access
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {uiState.quickAccessFeatures.map((featureId) => (
                <Button
                  key={featureId}
                  variant="outline"
                  className="h-auto py-4"
                  asChild
                >
                  <Link href={`/${featureId.split('-')[0]}`}>
                    <span className="text-sm capitalize">
                      {featureId.replace(/-/g, ' ')}
                    </span>
                  </Link>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Learning Status */}
      <Card className="border-dashed">
        <CardContent className="py-6">
          <div className="flex items-center gap-3">
            <Sparkles className="w-8 h-8 text-velvet-500" />
            <div className="flex-1">
              <p className="font-medium">KolHub OS is learning your patterns</p>
              <p className="text-sm text-muted-foreground">
                The more you use it, the better it adapts to your needs and energy levels
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
