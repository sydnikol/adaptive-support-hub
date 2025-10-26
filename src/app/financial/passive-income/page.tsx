'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  DollarSign,
  TrendingUp,
  Lightbulb,
  Play,
  Pause,
  CheckCircle,
  Clock,
  Zap,
  Plus,
  Video,
  Image,
  FileText,
  ShoppingBag,
  Youtube,
  Users
} from 'lucide-react'
import { trackFeatureUsage } from '@/lib/evolving-ui'

export default function PassiveIncomePage() {
  const [incomeStreams, setIncomeStreams] = useState<any[]>([])
  const [monthlyTotal, setMonthlyTotal] = useState(0)
  const [totalRevenue, setTotalRevenue] = useState(0)

  useEffect(() => {
    trackFeatureUsage('passive-income', 'Passive Income Tracker', 'financial', 10)
    loadIncomeStreams()
  }, [])

  function loadIncomeStreams() {
    // Sample data - in production, load from database
    const sampleStreams = [
      {
        id: '1',
        name: 'OnlyFans Content',
        category: 'Content Creation',
        status: 'earning',
        monthlyIncome: 450,
        totalRevenue: 3200,
        platform: 'OnlyFans',
        energyCost: 6,
        maintenanceHours: 10,
        icon: Video
      },
      {
        id: '2',
        name: 'Photography Print Sales',
        category: 'Digital Products',
        status: 'launched',
        monthlyIncome: 120,
        totalRevenue: 580,
        platform: 'Etsy',
        energyCost: 3,
        maintenanceHours: 5,
        icon: Image
      },
      {
        id: '3',
        name: 'Disability Resource Guide',
        category: 'Digital Products',
        status: 'building',
        monthlyIncome: 0,
        totalRevenue: 0,
        platform: 'Gumroad',
        energyCost: 4,
        maintenanceHours: 3,
        icon: FileText
      },
      {
        id: '4',
        name: 'YouTube Ad Revenue',
        category: 'Content Creation',
        status: 'idea',
        monthlyIncome: 0,
        totalRevenue: 0,
        platform: 'YouTube',
        energyCost: 7,
        maintenanceHours: 15,
        icon: Youtube
      }
    ]
    setIncomeStreams(sampleStreams)
    setMonthlyTotal(sampleStreams.reduce((sum, s) => sum + s.monthlyIncome, 0))
    setTotalRevenue(sampleStreams.reduce((sum, s) => sum + s.totalRevenue, 0))
  }

  const statusColors = {
    earning: 'bg-green-500/10 text-green-500 border-green-500/20',
    launched: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
    building: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
    idea: 'bg-purple-500/10 text-purple-500 border-purple-500/20',
    paused: 'bg-gray-500/10 text-gray-500 border-gray-500/20'
  }

  const statusIcons = {
    earning: CheckCircle,
    launched: Play,
    building: Clock,
    idea: Lightbulb,
    paused: Pause
  }

  const incomeIdeas = [
    {
      name: 'Patreon for exclusive content',
      category: 'Content Creation',
      estimatedMonthly: '$200-500',
      energyCost: 5,
      icon: Users
    },
    {
      name: 'Digital art/sticker shop',
      category: 'Digital Products',
      estimatedMonthly: '$100-300',
      energyCost: 4,
      icon: ShoppingBag
    },
    {
      name: 'Educational courses',
      category: 'Teaching',
      estimatedMonthly: '$300-1000',
      energyCost: 6,
      icon: FileText
    }
  ]

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-serif font-bold mb-2">Passive Income Tracker</h1>
        <p className="text-muted-foreground">
          Build sustainable income streams that work with your energy levels
        </p>
      </header>

      {/* Revenue Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Monthly Income</p>
                <p className="text-3xl font-bold">${monthlyTotal}</p>
              </div>
              <DollarSign className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Revenue</p>
                <p className="text-3xl font-bold">${totalRevenue}</p>
              </div>
              <TrendingUp className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Streams</p>
                <p className="text-3xl font-bold">
                  {incomeStreams.filter(s => s.status === 'earning' || s.status === 'launched').length}
                </p>
              </div>
              <Zap className="w-8 h-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Income Streams */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-semibold">Your Income Streams</h2>
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Add New Stream
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {incomeStreams.map((stream) => {
            const Icon = stream.icon
            const StatusIcon = statusIcons[stream.status as keyof typeof statusIcons]
            return (
              <Card key={stream.id}>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <Icon className="w-5 h-5" />
                      {stream.name}
                    </span>
                    <Badge
                      variant="outline"
                      className={statusColors[stream.status as keyof typeof statusColors]}
                    >
                      <StatusIcon className="w-3 h-3 mr-1" />
                      {stream.status}
                    </Badge>
                  </CardTitle>
                  <CardDescription>
                    {stream.category} • {stream.platform}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Monthly</p>
                      <p className="text-2xl font-bold">${stream.monthlyIncome}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Total</p>
                      <p className="text-2xl font-bold">${stream.totalRevenue}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Energy Cost</span>
                    <div className="flex items-center gap-1">
                      {Array.from({ length: stream.energyCost }).map((_, i) => (
                        <Zap key={i} className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                      ))}
                      <span className="ml-1">{stream.energyCost}/10</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Maintenance</span>
                    <span>{stream.maintenanceHours} hrs/month</span>
                  </div>

                  <Button variant="outline" className="w-full">
                    {stream.status === 'earning' || stream.status === 'launched'
                      ? 'Manage Stream'
                      : stream.status === 'building'
                      ? 'Continue Building'
                      : 'Start Building'}
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>

      {/* Income Ideas Generator */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lightbulb className="w-5 h-5 text-yellow-500" />
            AI-Generated Income Ideas
          </CardTitle>
          <CardDescription>
            Ideas tailored to your skills, interests, and energy capacity
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {incomeIdeas.map((idea) => {
            const Icon = idea.icon
            return (
              <div
                key={idea.name}
                className="flex items-center justify-between p-4 rounded-lg border"
              >
                <div className="flex items-start gap-3 flex-1">
                  <Icon className="w-5 h-5 mt-1 text-primary" />
                  <div>
                    <p className="font-medium">{idea.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {idea.category} • Estimated: {idea.estimatedMonthly}/month
                    </p>
                    <div className="flex items-center gap-1 mt-2">
                      <Zap className="w-3 h-3 text-yellow-500" />
                      <span className="text-xs text-muted-foreground">
                        Energy cost: {idea.energyCost}/10
                      </span>
                    </div>
                  </div>
                </div>
                <Button variant="ghost" size="sm">
                  Explore
                </Button>
              </div>
            )
          })}
          <Button variant="outline" className="w-full">
            <Lightbulb className="w-4 h-4 mr-2" />
            Generate More Ideas
          </Button>
        </CardContent>
      </Card>

      {/* Accessibility Note */}
      <Card className="border-dashed">
        <CardContent className="py-6">
          <div className="flex items-start gap-3">
            <Zap className="w-6 h-6 text-velvet-500 flex-shrink-0 mt-1" />
            <div>
              <p className="font-medium mb-2">Designed for Chronic Illness Reality</p>
              <p className="text-sm text-muted-foreground">
                Every income stream tracks energy cost and maintenance hours. KolHub OS helps you
                build sustainable income that adapts to your capacity. Bad pain day? Pause
                maintenance without guilt. Good energy? Batch content creation. The system learns
                your patterns and suggests optimal times to work on each stream.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
