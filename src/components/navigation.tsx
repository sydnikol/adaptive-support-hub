'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { useTheme } from './theme-provider'
import {
  Heart,
  Calendar,
  Shirt,
  UtensilsCrossed,
  Palette,
  Users,
  BookOpen,
  DollarSign,
  Megaphone,
  Sparkles,
  Settings,
  Zap,
  Moon,
  Sun,
  Flame,
  Smartphone
} from 'lucide-react'
import { Button } from './ui/button'

const navItems = [
  { href: '/', label: 'Dashboard', icon: Sparkles },
  { href: '/health', label: 'Health', icon: Heart },
  { href: '/routines', label: 'Routines', icon: Calendar },
  { href: '/wardrobe', label: 'Wardrobe', icon: Shirt },
  { href: '/nutrition', label: 'Nutrition', icon: UtensilsCrossed },
  { href: '/creative', label: 'Creative', icon: Palette },
  { href: '/social', label: 'Social', icon: Users },
  { href: '/learning', label: 'Learning', icon: BookOpen },
  { href: '/financial', label: 'Financial', icon: DollarSign },
  { href: '/activism', label: 'Activism', icon: Megaphone },
  { href: '/chronomuse', label: 'ChronoMuse', icon: Sparkles },
  { href: '/integrations', label: 'Integrations', icon: Smartphone },
  { href: '/settings', label: 'Settings', icon: Settings },
]

export function Navigation() {
  const pathname = usePathname()
  const { theme, setTheme, lowSpoonMode, toggleLowSpoonMode } = useTheme()

  const cycleTheme = () => {
    const themes = ['dark', 'dark-velvet', 'modern-noir', 'gothic-grimoire'] as const
    const currentIndex = themes.indexOf(theme as any)
    const nextIndex = (currentIndex + 1) % themes.length
    setTheme(themes[nextIndex])
  }

  return (
    <nav className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-velvet-500 to-velvet-700 rounded-lg flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-serif font-bold">KolHub OS</span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {navItems.slice(0, 6).map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                    pathname === item.href
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                  )}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </Link>
              )
            })}
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleLowSpoonMode}
              title="Toggle Low Spoon Mode"
            >
              {lowSpoonMode ? <Flame className="w-5 h-5 text-orange-500" /> : <Zap className="w-5 h-5" />}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={cycleTheme}
              title="Change Theme"
            >
              {theme === 'gothic-grimoire' ? (
                <Moon className="w-5 h-5 text-grimoire-gold" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}
