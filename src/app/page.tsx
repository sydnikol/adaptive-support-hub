import { DashboardGrid } from '@/components/dashboard/dashboard-grid'
import { BodyWeatherCard } from '@/components/health/body-weather-card'
import { QuickActionsCard } from '@/components/dashboard/quick-actions-card'
import { SpoonTrackerCard } from '@/components/health/spoon-tracker-card'
import { RoutineStatusCard } from '@/components/routines/routine-status-card'
import { ChronoMuseCard } from '@/components/ai/chronomuse-card'
import { UpcomingCard } from '@/components/dashboard/upcoming-card'

export default function HomePage() {
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-4xl font-serif font-bold bg-gradient-to-r from-velvet-400 to-velvet-600 bg-clip-text text-transparent">
          Welcome to KolHub OS
        </h1>
        <p className="text-muted-foreground">
          Your adaptive companion for energy, community, and creativity
        </p>
      </header>

      <DashboardGrid>
        <BodyWeatherCard />
        <SpoonTrackerCard />
        <RoutineStatusCard />
        <QuickActionsCard />
        <ChronoMuseCard />
        <UpcomingCard />
      </DashboardGrid>
    </div>
  )
}
