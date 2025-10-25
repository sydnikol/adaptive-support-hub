'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Utensils } from 'lucide-react'
import { getSpoonEmoji } from '@/lib/utils'

export function SpoonTrackerCard() {
  // This would be calculated from body weather data
  const availableSpoons = 7
  const usedSpoons = 3
  const remainingSpoons = availableSpoons - usedSpoons

  const activities = [
    { name: 'Morning Routine', cost: 2, completed: true },
    { name: 'Doctor Appointment', cost: 3, completed: false },
    { name: 'Cook Dinner', cost: 2, completed: false },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Utensils className="w-5 h-5" />
          Spoon Budget
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 rounded-lg bg-secondary/50">
            <div>
              <p className="text-sm text-muted-foreground">Remaining Today</p>
              <p className="text-2xl font-bold">{remainingSpoons} / {availableSpoons}</p>
            </div>
            <span className="text-4xl">{getSpoonEmoji(remainingSpoons)}</span>
          </div>

          <div className="space-y-2">
            <p className="text-sm font-medium">Planned Activities</p>
            {activities.map((activity, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-2 rounded border border-border"
              >
                <span className={`text-sm ${activity.completed ? 'line-through text-muted-foreground' : ''}`}>
                  {activity.name}
                </span>
                <span className="text-xs text-muted-foreground">
                  {activity.cost} {activity.cost === 1 ? 'spoon' : 'spoons'}
                </span>
              </div>
            ))}
          </div>

          {remainingSpoons < 3 && (
            <div className="p-3 rounded-lg bg-orange-500/10 border border-orange-500/20">
              <p className="text-sm text-orange-600 dark:text-orange-400">
                Low spoon alert! Consider activating Low Spoon Mode.
              </p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
