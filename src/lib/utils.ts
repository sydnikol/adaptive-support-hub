import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: Date | string): string {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export function formatTime(date: Date | string): string {
  return new Date(date).toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  })
}

export function formatDateTime(date: Date | string): string {
  return `${formatDate(date)} at ${formatTime(date)}`
}

export function getSpoonEmoji(level: number): string {
  if (level >= 8) return '🥄🥄🥄🥄'
  if (level >= 6) return '🥄🥄🥄'
  if (level >= 4) return '🥄🥄'
  if (level >= 2) return '🥄'
  return '🪹'
}

export function getMoodColor(mood: string): string {
  const moodColors: Record<string, string> = {
    great: 'text-green-500',
    good: 'text-blue-500',
    okay: 'text-yellow-500',
    struggling: 'text-orange-500',
    crisis: 'text-red-500',
  }
  return moodColors[mood.toLowerCase()] || 'text-gray-500'
}

export function calculateSpoons(painLevel: number, energyLevel: number): number {
  // Higher energy = more spoons, higher pain = fewer spoons
  const energySpoons = energyLevel
  const painPenalty = Math.floor(painLevel / 2)
  return Math.max(0, energySpoons - painPenalty)
}
