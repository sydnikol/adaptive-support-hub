import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { UtensilsCrossed, BookOpen, ShoppingCart, Home } from 'lucide-react'
import Link from 'next/link'

export default function NutritionPage() {
  const nutritionModules = [
    {
      title: 'Meal Preferences',
      description: 'No leftovers, budget-friendly options',
      icon: UtensilsCrossed,
      href: '/nutrition/meals',
      color: 'text-orange-500',
    },
    {
      title: 'Pantry Manager',
      description: 'Track what you have in stock',
      icon: Home,
      href: '/nutrition/pantry',
      color: 'text-green-500',
    },
    {
      title: 'Grocery Lists',
      description: 'Shared with your care circle',
      icon: ShoppingCart,
      href: '/nutrition/grocery',
      color: 'text-blue-500',
    },
    {
      title: 'Nourish Guide',
      description: 'Communal feeding plan for your household',
      icon: BookOpen,
      href: '/nutrition/nourish-guide',
      color: 'text-purple-500',
    },
  ]

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-serif font-bold mb-2">Nutrition & Nourishment</h1>
        <p className="text-muted-foreground">
          Sustainable, accessible approaches to feeding yourself and your household
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {nutritionModules.map((module) => {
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
