/**
 * KolHub OS - Evolving UI System
 *
 * Tracks user behavior and adapts the interface over time:
 * - Frequently used features move to top
 * - Unused features fade or hide
 * - Color schemes adapt to time of day and mood patterns
 * - Layout simplifies based on energy patterns
 * - Shortcuts created for common workflows
 */

import { getPreference, setPreference } from './native-integrations'

// ============================================
// Usage Tracking
// ============================================

export interface FeatureUsage {
  featureId: string
  featureName: string
  category: string
  usageCount: number
  lastUsed: Date
  averageSessionDuration: number // seconds
  timeOfDayPattern: Record<string, number> // hour -> count
  energyLevelWhenUsed: number[] // array of energy levels when accessed
  painLevelWhenUsed: number[] // array of pain levels when accessed
}

export interface UIState {
  currentTheme: string
  lowSpoonModeActive: boolean
  preferredLayout: 'compact' | 'spacious' | 'list' | 'grid'
  fontSize: 'small' | 'medium' | 'large' | 'xl'
  reduceAnimations: boolean
  preferredModules: string[] // IDs of most-used modules
  hiddenModules: string[] // IDs of rarely-used modules
  quickAccessFeatures: string[] // Up to 6 most frequent features
  adaptiveThemeEnabled: boolean
  adaptiveLayoutEnabled: boolean
}

export interface UsagePattern {
  morningRoutine: string[] // features used in morning
  middayRoutine: string[] // features used midday
  nightRoutine: string[] // features used at night
  lowEnergyTools: string[] // features accessed when energy is low
  highEnergyTasks: string[] // features accessed when energy is high
  painManagement: string[] // features used during pain spikes
}

// ============================================
// Storage Keys
// ============================================

const STORAGE_KEYS = {
  FEATURE_USAGE: 'kolhub_feature_usage',
  UI_STATE: 'kolhub_ui_state',
  USAGE_PATTERNS: 'kolhub_usage_patterns',
  LAST_SYNC: 'kolhub_last_sync',
}

// ============================================
// Feature Usage Tracking
// ============================================

export async function trackFeatureUsage(
  featureId: string,
  featureName: string,
  category: string,
  sessionDuration: number = 0,
  currentEnergy?: number,
  currentPain?: number
) {
  try {
    const usageData = await getFeatureUsage(featureId)
    const currentHour = new Date().getHours()

    const updated: FeatureUsage = {
      featureId,
      featureName,
      category,
      usageCount: (usageData?.usageCount || 0) + 1,
      lastUsed: new Date(),
      averageSessionDuration: usageData
        ? (usageData.averageSessionDuration * usageData.usageCount + sessionDuration) / (usageData.usageCount + 1)
        : sessionDuration,
      timeOfDayPattern: {
        ...(usageData?.timeOfDayPattern || {}),
        [currentHour]: ((usageData?.timeOfDayPattern || {})[currentHour] || 0) + 1,
      },
      energyLevelWhenUsed: [
        ...(usageData?.energyLevelWhenUsed || []),
        ...(currentEnergy !== undefined ? [currentEnergy] : []),
      ].slice(-50), // Keep last 50
      painLevelWhenUsed: [
        ...(usageData?.painLevelWhenUsed || []),
        ...(currentPain !== undefined ? [currentPain] : []),
      ].slice(-50), // Keep last 50
    }

    await saveFeatureUsage(updated)

    // Trigger UI adaptation after tracking
    await analyzeAndAdaptUI()
  } catch (error) {
    console.error('Error tracking feature usage:', error)
  }
}

export async function getFeatureUsage(featureId: string): Promise<FeatureUsage | null> {
  try {
    const allUsageJson = await getPreference(STORAGE_KEYS.FEATURE_USAGE)
    if (!allUsageJson) return null

    const allUsage: Record<string, FeatureUsage> = JSON.parse(allUsageJson)
    return allUsage[featureId] || null
  } catch (error) {
    console.error('Error getting feature usage:', error)
    return null
  }
}

export async function saveFeatureUsage(usage: FeatureUsage) {
  try {
    const allUsageJson = await getPreference(STORAGE_KEYS.FEATURE_USAGE)
    const allUsage: Record<string, FeatureUsage> = allUsageJson ? JSON.parse(allUsageJson) : {}

    allUsage[usage.featureId] = usage

    await setPreference(STORAGE_KEYS.FEATURE_USAGE, JSON.stringify(allUsage))
  } catch (error) {
    console.error('Error saving feature usage:', error)
  }
}

export async function getAllFeatureUsage(): Promise<FeatureUsage[]> {
  try {
    const allUsageJson = await getPreference(STORAGE_KEYS.FEATURE_USAGE)
    if (!allUsageJson) return []

    const allUsage: Record<string, FeatureUsage> = JSON.parse(allUsageJson)
    return Object.values(allUsage)
  } catch (error) {
    console.error('Error getting all feature usage:', error)
    return []
  }
}

// ============================================
// UI State Management
// ============================================

export async function getUIState(): Promise<UIState> {
  try {
    const stateJson = await getPreference(STORAGE_KEYS.UI_STATE)
    if (!stateJson) {
      return getDefaultUIState()
    }

    return JSON.parse(stateJson)
  } catch (error) {
    console.error('Error getting UI state:', error)
    return getDefaultUIState()
  }
}

export async function saveUIState(state: Partial<UIState>) {
  try {
    const current = await getUIState()
    const updated = { ...current, ...state }

    await setPreference(STORAGE_KEYS.UI_STATE, JSON.stringify(updated))
  } catch (error) {
    console.error('Error saving UI state:', error)
  }
}

function getDefaultUIState(): UIState {
  return {
    currentTheme: 'dark-velvet',
    lowSpoonModeActive: false,
    preferredLayout: 'grid',
    fontSize: 'medium',
    reduceAnimations: false,
    preferredModules: [],
    hiddenModules: [],
    quickAccessFeatures: [],
    adaptiveThemeEnabled: true,
    adaptiveLayoutEnabled: true,
  }
}

// ============================================
// Pattern Analysis
// ============================================

export async function analyzeUsagePatterns(): Promise<UsagePattern> {
  const allUsage = await getAllFeatureUsage()

  const pattern: UsagePattern = {
    morningRoutine: [],
    middayRoutine: [],
    nightRoutine: [],
    lowEnergyTools: [],
    highEnergyTasks: [],
    painManagement: [],
  }

  for (const usage of allUsage) {
    // Time of day patterns
    const timeOfDayScores = usage.timeOfDayPattern || {}
    const morningScore = (timeOfDayScores[6] || 0) + (timeOfDayScores[7] || 0) + (timeOfDayScores[8] || 0) + (timeOfDayScores[9] || 0)
    const middayScore = (timeOfDayScores[11] || 0) + (timeOfDayScores[12] || 0) + (timeOfDayScores[13] || 0) + (timeOfDayScores[14] || 0)
    const nightScore = (timeOfDayScores[20] || 0) + (timeOfDayScores[21] || 0) + (timeOfDayScores[22] || 0) + (timeOfDayScores[23] || 0)

    if (morningScore > 5) pattern.morningRoutine.push(usage.featureId)
    if (middayScore > 5) pattern.middayRoutine.push(usage.featureId)
    if (nightScore > 5) pattern.nightRoutine.push(usage.featureId)

    // Energy level patterns
    const energyLevels = usage.energyLevelWhenUsed || []
    if (energyLevels.length > 0) {
      const avgEnergy = energyLevels.reduce((a, b) => a + b, 0) / energyLevels.length
      if (avgEnergy < 4) pattern.lowEnergyTools.push(usage.featureId)
      if (avgEnergy > 7) pattern.highEnergyTasks.push(usage.featureId)
    }

    // Pain level patterns
    const painLevels = usage.painLevelWhenUsed || []
    if (painLevels.length > 0) {
      const avgPain = painLevels.reduce((a, b) => a + b, 0) / painLevels.length
      if (avgPain > 6) pattern.painManagement.push(usage.featureId)
    }
  }

  await setPreference(STORAGE_KEYS.USAGE_PATTERNS, JSON.stringify(pattern))
  return pattern
}

// ============================================
// Adaptive UI Logic
// ============================================

export async function analyzeAndAdaptUI() {
  try {
    const allUsage = await getAllFeatureUsage()
    const currentState = await getUIState()

    if (!currentState.adaptiveLayoutEnabled) return

    // Sort by usage count
    const sortedByUsage = [...allUsage].sort((a, b) => b.usageCount - a.usageCount)

    // Top 6 most used features for quick access
    const quickAccessFeatures = sortedByUsage.slice(0, 6).map(u => u.featureId)

    // Features used less than 3 times in total can be hidden (but not removed)
    const hiddenModules = sortedByUsage
      .filter(u => u.usageCount < 3 && daysSinceLastUse(u.lastUsed) > 30)
      .map(u => u.featureId)

    // Preferred modules (top 10)
    const preferredModules = sortedByUsage.slice(0, 10).map(u => u.featureId)

    await saveUIState({
      quickAccessFeatures,
      hiddenModules,
      preferredModules,
    })
  } catch (error) {
    console.error('Error adapting UI:', error)
  }
}

function daysSinceLastUse(lastUsed: Date): number {
  const now = new Date()
  const last = new Date(lastUsed)
  const diffTime = Math.abs(now.getTime() - last.getTime())
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24))
}

// ============================================
// Adaptive Theme Based on Time/Mood
// ============================================

export async function getAdaptiveTheme(currentMood?: string, currentPain?: number): Promise<string> {
  const state = await getUIState()
  if (!state.adaptiveThemeEnabled) return state.currentTheme

  const hour = new Date().getHours()

  // Night mode (10 PM - 6 AM): Dark Velvet or Gothic Grimoire
  if (hour >= 22 || hour < 6) {
    return 'gothic-grimoire'
  }

  // Low energy or high pain: Dark Velvet (softer)
  if (currentPain && currentPain > 6) {
    return 'dark-velvet'
  }

  // Morning/day (6 AM - 6 PM): Modern Noir or Dark Velvet
  if (hour >= 6 && hour < 18) {
    return 'modern-noir'
  }

  // Evening (6 PM - 10 PM): Dark Velvet
  return 'dark-velvet'
}

// ============================================
// Contextual Suggestions
// ============================================

export async function getSuggestedFeatures(
  currentTime: 'morning' | 'midday' | 'night',
  currentEnergy: number,
  currentPain: number
): Promise<string[]> {
  const patterns = await analyzeUsagePatterns()

  let suggestions: string[] = []

  // Time-based suggestions
  if (currentTime === 'morning') suggestions = [...patterns.morningRoutine]
  if (currentTime === 'midday') suggestions = [...patterns.middayRoutine]
  if (currentTime === 'night') suggestions = [...patterns.nightRoutine]

  // Energy-based refinement
  if (currentEnergy < 4) {
    suggestions = [...suggestions, ...patterns.lowEnergyTools]
  }

  // Pain-based refinement
  if (currentPain > 6) {
    suggestions = [...suggestions, ...patterns.painManagement]
  }

  // Remove duplicates and limit to 5
  return [...new Set(suggestions)].slice(0, 5)
}

// ============================================
// Adaptive Layout
// ============================================

export async function getAdaptiveLayout(currentEnergy: number): Promise<UIState['preferredLayout']> {
  const state = await getUIState()
  if (!state.adaptiveLayoutEnabled) return state.preferredLayout

  // Low energy: simplified list view
  if (currentEnergy < 3) return 'list'

  // Medium energy: compact grid
  if (currentEnergy < 6) return 'compact'

  // High energy: spacious grid (more options visible)
  return 'grid'
}

// ============================================
// Reset & Clear
// ============================================

export async function resetUsageTracking() {
  await setPreference(STORAGE_KEYS.FEATURE_USAGE, JSON.stringify({}))
  await setPreference(STORAGE_KEYS.USAGE_PATTERNS, JSON.stringify({}))
}

export async function resetUIState() {
  await setPreference(STORAGE_KEYS.UI_STATE, JSON.stringify(getDefaultUIState()))
}

// ============================================
// Export All
// ============================================

export const EvolvingUI = {
  trackFeatureUsage,
  getFeatureUsage,
  getAllFeatureUsage,
  getUIState,
  saveUIState,
  analyzeUsagePatterns,
  analyzeAndAdaptUI,
  getAdaptiveTheme,
  getSuggestedFeatures,
  getAdaptiveLayout,
  resetUsageTracking,
  resetUIState,
}

export default EvolvingUI
