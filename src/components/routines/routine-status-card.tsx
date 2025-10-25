'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CheckCircle2, Circle, Clock } from 'lucide-react'

export function RoutineStatusCard() {
  const routines = [
    { name: 'Morning Routine', completed: true, time: '8:00 AM' },
    { name: 'Midday Check-in', completed: false, time: '2:00 PM' },
    { name: 'Night Routine', completed: false, time: '10:30 PM' },
  ]

  const currentHour = new Date().getHours()
  const nextRoutine = routines.find(r => !r.completed)

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="w-5 h-5" />
          Daily Routines
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {nextRoutine && (
            <div className="p-3 rounded-lg bg-primary/10 border border-primary/20">
              <p className="text-sm font-medium">Up Next</p>
              <p className="text-lg font-semibold">{nextRoutine.name}</p>
              <p className="text-xs text-muted-foreground">{nextRoutine.time}</p>
            </div>
          )}

          <div className="space-y-2">
            {routines.map((routine, index) => (
              <div
                key={index}
                className="flex items-center gap-3 p-2 rounded hover:bg-secondary/50 transition-colors"
              >
                {routine.completed ? (
                  <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                ) : (
                  <Circle className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                )}
                <div className="flex-1">
                  <p className={`text-sm ${routine.completed ? 'line-through text-muted-foreground' : ''}`}>
                    {routine.name}
                  </p>
                  <p className="text-xs text-muted-foreground">{routine.time}</p>
                </div>
              </div>
            ))}
          </div>

          {routines[2] && !routines[2].completed && currentHour >= 22 && (
            <Button className="w-full" variant="outline">
              Start Night Routine
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
