'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Sparkles, Heart, Palette, BookOpen, Wrench, Megaphone, Moon } from 'lucide-react'
import Link from 'next/link'

export function ChronoMuseCard() {
  const modes = [
    { name: 'Comfort', icon: Heart, color: 'text-pink-500' },
    { name: 'Creative', icon: Palette, color: 'text-purple-500' },
    { name: 'Archivist', icon: BookOpen, color: 'text-blue-500' },
    { name: 'Technologist', icon: Wrench, color: 'text-green-500' },
    { name: 'Activist', icon: Megaphone, color: 'text-red-500' },
    { name: 'Rest', icon: Moon, color: 'text-indigo-500' },
  ]

  return (
    <Card className="md:col-span-2 lg:col-span-3">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-velvet-500" />
          ChronoMuse - Your AI Companion
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <p className="text-sm text-muted-foreground">
            ChronoMuse is ready to support you. Choose a mode to begin:
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
            {modes.map((mode) => {
              const Icon = mode.icon
              return (
                <Link key={mode.name} href={`/chronomuse?mode=${mode.name.toLowerCase()}`}>
                  <Button
                    variant="outline"
                    className="w-full h-20 flex flex-col items-center justify-center gap-2"
                  >
                    <Icon className={`w-6 h-6 ${mode.color}`} />
                    <span className="text-xs">{mode.name}</span>
                  </Button>
                </Link>
              )
            })}
          </div>

          <div className="p-4 rounded-lg bg-velvet-950/50 border border-velvet-800">
            <p className="text-sm italic text-velvet-300">
              "I'm here to learn, support, and adapt to your needs. How can I assist you today?"
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
