'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Activity, Plus } from 'lucide-react'
import { useState } from 'react'
import { getSpoonEmoji } from '@/lib/utils'

export function BodyWeatherCard() {
  const [latestReading, setLatestReading] = useState({
    painLevel: 3,
    energyLevel: 6,
    mood: 'okay',
    timestamp: new Date(),
  })

  const spoons = Math.max(0, latestReading.energyLevel - Math.floor(latestReading.painLevel / 2))

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span className="flex items-center gap-2">
            <Activity className="w-5 h-5" />
            Body Weather
          </span>
          <Button size="sm" variant="ghost">
            <Plus className="w-4 h-4" />
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Pain Level</span>
            <div className="flex items-center gap-2">
              <div className="w-24 h-2 bg-secondary rounded-full overflow-hidden">
                <div
                  className="h-full bg-red-500"
                  style={{ width: `${(latestReading.painLevel / 10) * 100}%` }}
                />
              </div>
              <span className="text-sm font-medium w-8 text-right">
                {latestReading.painLevel}/10
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Energy Level</span>
            <div className="flex items-center gap-2">
              <div className="w-24 h-2 bg-secondary rounded-full overflow-hidden">
                <div
                  className="h-full bg-green-500"
                  style={{ width: `${(latestReading.energyLevel / 10) * 100}%` }}
                />
              </div>
              <span className="text-sm font-medium w-8 text-right">
                {latestReading.energyLevel}/10
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t">
            <span className="text-sm text-muted-foreground">Available Spoons</span>
            <div className="flex items-center gap-2">
              <span className="text-2xl">{getSpoonEmoji(spoons)}</span>
              <span className="text-sm font-medium">{spoons}</span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Mood</span>
            <span className="text-sm font-medium capitalize">{latestReading.mood}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
