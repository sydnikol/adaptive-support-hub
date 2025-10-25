import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Calendar, Clock, CheckCircle2, ListTodo, Music, Zap } from 'lucide-react'
import Link from 'next/link'

export default function RoutinesPage() {
  const routineModules = [
    {
      title: 'Morning Routine',
      description: 'Start your day with energy-aware practices',
      icon: Clock,
      href: '/routines/morning',
      color: 'text-yellow-500',
    },
    {
      title: 'Midday Check-in',
      description: 'Assess and adjust your energy levels',
      icon: Calendar,
      href: '/routines/midday',
      color: 'text-orange-500',
    },
    {
      title: 'Night Routine',
      description: 'Wind down with Spotify at 10:30 PM',
      icon: Music,
      href: '/routines/night',
      color: 'text-indigo-500',
    },
    {
      title: 'AI Scheduler',
      description: 'Chronic illness-aware pacing',
      icon: Zap,
      href: '/routines/ai-scheduler',
      color: 'text-purple-500',
    },
    {
      title: 'Chores & Rituals',
      description: 'Include Hoodoo altar integration',
      icon: CheckCircle2,
      href: '/routines/chores',
      color: 'text-green-500',
    },
    {
      title: 'Pet Care',
      description: 'Routines for Quincy & others',
      icon: ListTodo,
      href: '/routines/pet-care',
      color: 'text-pink-500',
    },
  ]

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-serif font-bold mb-2">Daily Life & Routines</h1>
        <p className="text-muted-foreground">
          Structured support for your daily rhythms and rituals
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {routineModules.map((module) => {
          const Icon = module.icon
          return (
            <Link key={module.href} href={module.href}>
              <Card className="h-full hover:bg-accent/50 transition-colors cursor-pointer">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Icon className={`w-5 h-5 ${module.color}`} />
                    {module.title}
                  </CardTitle>
                  <CardDescription>{module.description}</CardDescription>
                </CardHeader>
              </Card>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
