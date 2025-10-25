'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Plus, Pill, Activity, Calendar, Utensils, Shirt } from 'lucide-react'
import Link from 'next/link'

export function QuickActionsCard() {
  const quickActions = [
    { label: 'Log Body Weather', icon: Activity, href: '/health/body-weather' },
    { label: 'Take Medication', icon: Pill, href: '/health/medications' },
    { label: 'Plan Outfit', icon: Shirt, href: '/wardrobe/outfit-generator' },
    { label: 'Log Meal', icon: Utensils, href: '/nutrition/meals' },
    { label: 'Schedule Task', icon: Calendar, href: '/routines/tasks' },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Plus className="w-5 h-5" />
          Quick Actions
        </CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-1 gap-2">
        {quickActions.map((action) => {
          const Icon = action.icon
          return (
            <Link key={action.label} href={action.href}>
              <Button variant="outline" className="w-full justify-start gap-2">
                <Icon className="w-4 h-4" />
                {action.label}
              </Button>
            </Link>
          )
        })}
      </CardContent>
    </Card>
  )
}
