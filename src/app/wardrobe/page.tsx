import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Shirt, Sparkles, ClipboardList, Users, Archive } from 'lucide-react'
import Link from 'next/link'

export default function WardrobePage() {
  const wardrobeModules = [
    {
      title: 'Full Wardrobe',
      description: 'Sensory-safe, EDS-friendly clothing database',
      icon: Shirt,
      href: '/wardrobe/items',
      color: 'text-purple-500',
    },
    {
      title: 'Outfit Generator',
      description: 'Weather-aware, event-linked suggestions',
      icon: Sparkles,
      href: '/wardrobe/generator',
      color: 'text-pink-500',
    },
    {
      title: 'Wear Logs',
      description: 'Track comfort over time',
      icon: ClipboardList,
      href: '/wardrobe/logs',
      color: 'text-blue-500',
    },
    {
      title: 'Partner Outfit Sync',
      description: 'Polyam-friendly coordination',
      icon: Users,
      href: '/wardrobe/partner-sync',
      color: 'text-rose-500',
    },
    {
      title: 'Backup Outfits',
      description: 'Pre-planned for flare days',
      icon: Archive,
      href: '/wardrobe/backup',
      color: 'text-orange-500',
    },
  ]

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-serif font-bold mb-2">Wardrobe & Fashion</h1>
        <p className="text-muted-foreground">
          Accessible fashion that honors your body's needs
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {wardrobeModules.map((module) => {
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
