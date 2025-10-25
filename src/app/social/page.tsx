import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { MessageSquare, BookOpen, Gauge, Wind, Users } from 'lucide-react'
import Link from 'next/link'

export default function SocialPage() {
  const socialModules = [
    {
      title: 'Self-Advocacy Scripts',
      description: 'For medical, family, systems, community',
      icon: MessageSquare,
      href: '/social/advocacy',
      color: 'text-blue-500',
    },
    {
      title: 'Support Handbooks',
      description: 'Per audience type guides',
      icon: BookOpen,
      href: '/social/handbooks',
      color: 'text-purple-500',
    },
    {
      title: 'Offend-O-Meter',
      description: 'Track social energy expenditure',
      icon: Gauge,
      href: '/social/offend-o-meter',
      color: 'text-orange-500',
    },
    {
      title: 'Breathwork & Spiritual Care',
      description: 'Grounding and centering practices',
      icon: Wind,
      href: '/social/breathwork',
      color: 'text-cyan-500',
    },
    {
      title: 'Care Circle',
      description: 'Manage roles and access levels',
      icon: Users,
      href: '/social/care-circle',
      color: 'text-green-500',
    },
  ]

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-serif font-bold mb-2">Social & Emotional</h1>
        <p className="text-muted-foreground">
          Navigate relationships and advocate for your needs
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {socialModules.map((module) => {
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
