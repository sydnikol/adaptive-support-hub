import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Palette, Camera, Sparkles, Image, Archive } from 'lucide-react'
import Link from 'next/link'

export default function CreativePage() {
  const creativeModules = [
    {
      title: 'Art Idea Library',
      description: '200+ prompts to spark creativity',
      icon: Palette,
      href: '/creative/art-ideas',
      color: 'text-purple-500',
    },
    {
      title: 'Photography & Video',
      description: 'ChronoMuse integration for capture',
      icon: Camera,
      href: '/creative/photography',
      color: 'text-blue-500',
    },
    {
      title: 'Makeup Routines',
      description: 'Build and save your looks',
      icon: Sparkles,
      href: '/creative/makeup',
      color: 'text-pink-500',
    },
    {
      title: 'Wallpaper Designer',
      description: 'Create custom backgrounds',
      icon: Image,
      href: '/creative/wallpapers',
      color: 'text-indigo-500',
    },
    {
      title: 'Creative Vault',
      description: 'Archive writing, sewing, photography',
      icon: Archive,
      href: '/creative/vault',
      color: 'text-orange-500',
    },
  ]

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-serif font-bold mb-2">Creative Systems</h1>
        <p className="text-muted-foreground">
          Tools to capture, organize, and celebrate your creative expression
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {creativeModules.map((module) => {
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
