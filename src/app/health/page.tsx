'use client'

import { useEffect } from 'react'
import { DashboardGrid } from '@/components/dashboard/dashboard-grid'
import { BodyWeatherCard } from '@/components/health/body-weather-card'
import { SpoonTrackerCard } from '@/components/health/spoon-tracker-card'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Heart, Pill, Activity, Droplets, AlertCircle, Calendar } from 'lucide-react'
import Link from 'next/link'
import { trackFeatureUsage } from '@/lib/evolving-ui'

export default function HealthPage() {
  useEffect(() => {
    trackFeatureUsage('health-hub', 'Health Hub', 'health', 3)
  }, [])
  const healthModules = [
    {
      title: 'Body Weather',
      description: 'Track pain, energy, mood, and spoons',
      icon: Activity,
      href: '/health/body-weather',
      color: 'text-blue-500',
    },
    {
      title: 'Medications',
      description: 'Manage meds with MTX skip logic',
      icon: Pill,
      href: '/health/medications',
      color: 'text-purple-500',
    },
    {
      title: 'Vitals',
      description: 'Monitor BP, HR, O₂ with thresholds',
      icon: Heart,
      href: '/health/vitals',
      color: 'text-red-500',
    },
    {
      title: 'Hydration',
      description: 'Track water & sodium (4000mg goal)',
      icon: Droplets,
      href: '/health/hydration',
      color: 'text-cyan-500',
    },
    {
      title: 'Emergency Profile',
      description: 'Lock-screen ready medical info',
      icon: AlertCircle,
      href: '/health/emergency',
      color: 'text-orange-500',
    },
    {
      title: 'Appointments',
      description: 'Schedule with prep questions',
      icon: Calendar,
      href: '/health/appointments',
      color: 'text-green-500',
    },
  ]

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-serif font-bold mb-2">Health & Body Systems</h1>
        <p className="text-muted-foreground">
          Monitor and manage your physical and mental wellbeing
        </p>
      </header>

      <DashboardGrid>
        <BodyWeatherCard />
        <SpoonTrackerCard />
      </DashboardGrid>

      <div>
        <h2 className="text-2xl font-semibold mb-4">Health Modules</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {healthModules.map((module) => {
            const Icon = module.icon
            return (
              <Link key={module.href} href={module.href}>
                <Card className="h-full hover:bg-accent/50 transition-colors cursor-pointer">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Icon className={`w-5 h-5 ${module.color}`} />
                      {module.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{module.description}</p>
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}
