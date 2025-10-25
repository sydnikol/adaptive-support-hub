import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { BookOpen, Clock, Gamepad2, Sparkles } from 'lucide-react'
import Link from 'next/link'

export default function LearningPage() {
  const learningModules = [
    {
      title: 'Learning Prompts',
      description: '300+ prompts: language, history, activism',
      icon: BookOpen,
      href: '/learning/prompts',
      color: 'text-blue-500',
    },
    {
      title: 'AI Time-Travel Companion',
      description: 'Immersive historical rooms',
      icon: Clock,
      href: '/learning/time-travel',
      color: 'text-purple-500',
    },
    {
      title: 'Board Game Library',
      description: 'Solo & remote play collection',
      icon: Gamepad2,
      href: '/learning/board-games',
      color: 'text-green-500',
    },
    {
      title: 'D&D Solo System',
      description: '300+ ideas for solo campaigns',
      icon: Sparkles,
      href: '/learning/dnd',
      color: 'text-orange-500',
    },
  ]

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-serif font-bold mb-2">Learning & Growth</h1>
        <p className="text-muted-foreground">
          Explore, discover, and expand your knowledge at your own pace
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {learningModules.map((module) => {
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
