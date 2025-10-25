'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Calendar, Clock } from 'lucide-react'
import { formatDateTime } from '@/lib/utils'

export function UpcomingCard() {
  // This would fetch real data from the database
  const upcomingItems = [
    {
      id: '1',
      type: 'appointment',
      title: 'Doctor Appointment',
      datetime: new Date(Date.now() + 86400000 * 2), // 2 days from now
    },
    {
      id: '2',
      type: 'task',
      title: 'Refill Medications',
      datetime: new Date(Date.now() + 86400000 * 5), // 5 days from now
    },
    {
      id: '3',
      type: 'routine',
      title: 'Night Routine',
      datetime: new Date(new Date().setHours(22, 30, 0, 0)), // Today at 10:30 PM
    },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calendar className="w-5 h-5" />
          Upcoming
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {upcomingItems.length === 0 ? (
            <p className="text-sm text-muted-foreground">No upcoming items</p>
          ) : (
            upcomingItems.map((item) => (
              <div key={item.id} className="flex items-start gap-3 pb-4 border-b last:border-0 last:pb-0">
                <Clock className="w-4 h-4 mt-1 text-muted-foreground" />
                <div className="flex-1 space-y-1">
                  <p className="text-sm font-medium">{item.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {formatDateTime(item.datetime)}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  )
}
