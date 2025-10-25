import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Users, Megaphone, Building2, TrendingUp } from 'lucide-react'
import Link from 'next/link'

export default function ActivismPage() {
  const activismModules = [
    {
      title: 'Activists Directory',
      description: '500+ activists & organizers',
      icon: Users,
      href: '/activism/directory',
      color: 'text-red-500',
    },
    {
      title: 'Community Organizer Hub',
      description: 'Track projects and campaigns',
      icon: Megaphone,
      href: '/activism/organizer',
      color: 'text-orange-500',
    },
    {
      title: 'City Council Generator',
      description: 'Local government contact database',
      icon: Building2,
      href: '/activism/council',
      color: 'text-blue-500',
    },
    {
      title: 'Impact Tracking',
      description: 'Monitor your advocacy work',
      icon: TrendingUp,
      href: '/activism/impact',
      color: 'text-green-500',
    },
  ]

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-serif font-bold mb-2">Activism & Community</h1>
        <p className="text-muted-foreground">
          Tools for organizing, connecting, and creating change
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {activismModules.map((module) => {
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
