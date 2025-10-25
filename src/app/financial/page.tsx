import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { DollarSign, TrendingUp, Receipt, FolderKanban } from 'lucide-react'
import Link from 'next/link'

export default function FinancialPage() {
  const financialModules = [
    {
      title: 'Passive Income Library',
      description: '1000+ seeded ideas to explore',
      icon: TrendingUp,
      href: '/financial/passive-income',
      color: 'text-green-500',
    },
    {
      title: 'Budgets',
      description: 'Monthly & weekly budget tracking',
      icon: DollarSign,
      href: '/financial/budgets',
      color: 'text-blue-500',
    },
    {
      title: 'Bill Tracker',
      description: 'Due dates & payment status',
      icon: Receipt,
      href: '/financial/bills',
      color: 'text-orange-500',
    },
    {
      title: 'Project Budget Planner',
      description: 'Plan and track project expenses',
      icon: FolderKanban,
      href: '/financial/projects',
      color: 'text-purple-500',
    },
  ]

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-serif font-bold mb-2">Financial Systems</h1>
        <p className="text-muted-foreground">
          Build sustainable income streams and manage resources mindfully
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {financialModules.map((module) => {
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
