'use client'

import * as React from 'react'

type Theme = 'dark' | 'light' | 'dark-velvet' | 'modern-noir' | 'gothic-grimoire'

type ThemeProviderProps = {
  children: React.ReactNode
  defaultTheme?: Theme
  storageKey?: string
  attribute?: string
  enableSystem?: boolean
}

type ThemeProviderState = {
  theme: Theme
  setTheme: (theme: Theme) => void
  lowSpoonMode: boolean
  toggleLowSpoonMode: () => void
}

const ThemeProviderContext = React.createContext<ThemeProviderState | undefined>(
  undefined
)

export function ThemeProvider({
  children,
  defaultTheme = 'dark',
  storageKey = 'kolhub-theme',
  attribute = 'class',
  ...props
}: ThemeProviderProps) {
  const [theme, setTheme] = React.useState<Theme>(defaultTheme)
  const [lowSpoonMode, setLowSpoonMode] = React.useState(false)

  React.useEffect(() => {
    const stored = localStorage.getItem(storageKey) as Theme | null
    if (stored) {
      setTheme(stored)
    }
  }, [storageKey])

  React.useEffect(() => {
    const root = window.document.documentElement
    root.classList.remove('light', 'dark', 'dark-velvet', 'modern-noir', 'gothic-grimoire')

    if (theme.startsWith('dark') || theme === 'modern-noir' || theme === 'gothic-grimoire') {
      root.classList.add('dark')
    }

    root.classList.add(`theme-${theme}`)

    if (lowSpoonMode) {
      root.classList.add('low-spoon-mode')
    } else {
      root.classList.remove('low-spoon-mode')
    }
  }, [theme, lowSpoonMode])

  const value = {
    theme,
    setTheme: (newTheme: Theme) => {
      localStorage.setItem(storageKey, newTheme)
      setTheme(newTheme)
    },
    lowSpoonMode,
    toggleLowSpoonMode: () => {
      setLowSpoonMode(!lowSpoonMode)
    },
  }

  return (
    <ThemeProviderContext.Provider {...props} value={value}>
      {children}
    </ThemeProviderContext.Provider>
  )
}

export const useTheme = () => {
  const context = React.useContext(ThemeProviderContext)

  if (context === undefined)
    throw new Error('useTheme must be used within a ThemeProvider')

  return context
}
