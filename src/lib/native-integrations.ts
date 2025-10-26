/**
 * KolHub OS - Native Platform Integrations
 *
 * Provides access to native device features:
 * - Contacts
 * - Calendar
 * - Email
 * - SMS/Messages
 * - Device info
 * - Haptic feedback
 * - File system
 */

import { Capacitor } from '@capacitor/core'
import { Contacts } from '@capacitor-community/contacts'
import { Device } from '@capacitor/device'
import { Haptics, ImpactStyle, NotificationType } from '@capacitor/haptics'
import { Filesystem, Directory, Encoding } from '@capacitor/filesystem'
import { Share } from '@capacitor/share'
import { Preferences } from '@capacitor/preferences'
import { Network } from '@capacitor/network'

// Type definitions
export interface ContactData {
  contactId: string
  displayName: string
  phoneNumbers?: Array<{ number: string; label?: string }>
  emails?: Array<{ address: string; label?: string }>
  organization?: string
  birthday?: string
  note?: string
}

export interface CalendarEvent {
  title: string
  location?: string
  notes?: string
  startDate: Date
  endDate: Date
  allDay?: boolean
  reminder?: number // minutes before event
}

export interface EmailData {
  to: string[]
  cc?: string[]
  bcc?: string[]
  subject: string
  body: string
  isHtml?: boolean
  attachments?: string[]
}

// ============================================
// Platform Detection
// ============================================

export const isNative = Capacitor.isNativePlatform()
export const platform = Capacitor.getPlatform() // 'ios', 'android', or 'web'
export const isIOS = platform === 'ios'
export const isAndroid = platform === 'android'
export const isWeb = platform === 'web'

export async function getDeviceInfo() {
  try {
    const info = await Device.getInfo()
    return {
      platform: info.platform,
      model: info.model,
      operatingSystem: info.operatingSystem,
      osVersion: info.osVersion,
      manufacturer: info.manufacturer,
      isVirtual: info.isVirtual,
      webViewVersion: info.webViewVersion,
    }
  } catch (error) {
    console.error('Error getting device info:', error)
    return null
  }
}

// ============================================
// Contacts Integration
// ============================================

export async function requestContactsPermission(): Promise<boolean> {
  if (!isNative) return false

  try {
    const permission = await Contacts.requestPermissions()
    return permission.contacts === 'granted'
  } catch (error) {
    console.error('Error requesting contacts permission:', error)
    return false
  }
}

export async function getAllContacts(): Promise<ContactData[]> {
  if (!isNative) return []

  try {
    const hasPermission = await requestContactsPermission()
    if (!hasPermission) {
      throw new Error('Contacts permission denied')
    }

    const result = await Contacts.getContacts({
      projection: {
        name: true,
        phones: true,
        emails: true,
        organization: true,
        birthday: true,
        note: true,
      },
    })

    return result.contacts.map((contact: any) => ({
      contactId: contact.contactId,
      displayName: contact.name?.display || 'Unknown',
      phoneNumbers: contact.phones?.map((p: any) => ({
        number: p.number,
        label: p.label,
      })),
      emails: contact.emails?.map((e: any) => ({
        address: e.address,
        label: e.label,
      })),
      organization: contact.organization?.company,
      birthday: contact.birthday,
      note: contact.note,
    }))
  } catch (error) {
    console.error('Error getting contacts:', error)
    return []
  }
}

export async function searchContacts(query: string): Promise<ContactData[]> {
  const allContacts = await getAllContacts()
  const searchLower = query.toLowerCase()

  return allContacts.filter(contact =>
    contact.displayName.toLowerCase().includes(searchLower) ||
    contact.emails?.some(e => e.address.toLowerCase().includes(searchLower)) ||
    contact.phoneNumbers?.some(p => p.number.includes(query))
  )
}

export async function getContactById(contactId: string): Promise<ContactData | null> {
  const contacts = await getAllContacts()
  return contacts.find(c => c.contactId === contactId) || null
}

// ============================================
// Calendar Integration
// ============================================

// Note: Calendar requires Cordova plugin wrapper
// For now, providing structure for future implementation

export async function createCalendarEvent(event: CalendarEvent): Promise<boolean> {
  if (!isNative) {
    console.warn('Calendar not available on web')
    return false
  }

  try {
    // This would use @awesome-cordova-plugins/calendar
    // For now, we'll open the native calendar app
    console.log('Calendar event creation:', event)

    // On iOS, you could use URL scheme: calshow://
    // On Android, you could use intent

    return true
  } catch (error) {
    console.error('Error creating calendar event:', error)
    return false
  }
}

// ============================================
// Email/Messages Integration
// ============================================

export async function composeEmail(email: EmailData): Promise<boolean> {
  if (!isNative) {
    // Fallback to mailto: link on web
    const mailtoLink = `mailto:${email.to.join(',')}?subject=${encodeURIComponent(email.subject)}&body=${encodeURIComponent(email.body)}`
    window.location.href = mailtoLink
    return true
  }

  try {
    // This would use email composer plugin
    console.log('Composing email:', email)
    return true
  } catch (error) {
    console.error('Error composing email:', error)
    return false
  }
}

export async function sendSMS(phoneNumber: string, message: string): Promise<boolean> {
  if (!isNative) {
    // Fallback to sms: link on web
    window.location.href = `sms:${phoneNumber}?body=${encodeURIComponent(message)}`
    return true
  }

  try {
    // On iOS: sms://
    // On Android: sms:
    const smsLink = `sms:${phoneNumber}${isIOS ? '&' : '?'}body=${encodeURIComponent(message)}`
    window.location.href = smsLink
    return true
  } catch (error) {
    console.error('Error sending SMS:', error)
    return false
  }
}

// ============================================
// Haptic Feedback
// ============================================

export async function triggerHaptic(style: 'light' | 'medium' | 'heavy' = 'medium') {
  if (!isNative) return

  try {
    const impactStyle = {
      light: ImpactStyle.Light,
      medium: ImpactStyle.Medium,
      heavy: ImpactStyle.Heavy,
    }[style]

    await Haptics.impact({ style: impactStyle })
  } catch (error) {
    console.error('Haptic feedback error:', error)
  }
}

export async function triggerNotificationHaptic() {
  if (!isNative) return

  try {
    await Haptics.notification({ type: NotificationType.Success })
  } catch (error) {
    console.error('Haptic notification error:', error)
  }
}

// ============================================
// File System
// ============================================

export async function saveFile(filename: string, data: string, directory: Directory = Directory.Documents): Promise<boolean> {
  if (!isNative) {
    // Web fallback: download
    const blob = new Blob([data], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    a.click()
    URL.revokeObjectURL(url)
    return true
  }

  try {
    await Filesystem.writeFile({
      path: filename,
      data: data,
      directory: directory,
      encoding: Encoding.UTF8,
    })
    return true
  } catch (error) {
    console.error('Error saving file:', error)
    return false
  }
}

export async function readFile(filename: string, directory: Directory = Directory.Documents): Promise<string | null> {
  if (!isNative) return null

  try {
    const result = await Filesystem.readFile({
      path: filename,
      directory: directory,
      encoding: Encoding.UTF8,
    })
    return result.data as string
  } catch (error) {
    console.error('Error reading file:', error)
    return null
  }
}

export async function deleteFile(filename: string, directory: Directory = Directory.Documents): Promise<boolean> {
  if (!isNative) return false

  try {
    await Filesystem.deleteFile({
      path: filename,
      directory: directory,
    })
    return true
  } catch (error) {
    console.error('Error deleting file:', error)
    return false
  }
}

// ============================================
// Share
// ============================================

export async function shareContent(title: string, text: string, url?: string): Promise<boolean> {
  try {
    await Share.share({
      title,
      text,
      url,
      dialogTitle: 'Share via',
    })
    return true
  } catch (error) {
    console.error('Error sharing:', error)
    return false
  }
}

// ============================================
// Preferences (Storage)
// ============================================

export async function setPreference(key: string, value: string): Promise<void> {
  await Preferences.set({ key, value })
}

export async function getPreference(key: string): Promise<string | null> {
  const { value } = await Preferences.get({ key })
  return value
}

export async function removePreference(key: string): Promise<void> {
  await Preferences.remove({ key })
}

export async function clearAllPreferences(): Promise<void> {
  await Preferences.clear()
}

// ============================================
// Network
// ============================================

export async function getNetworkStatus() {
  const status = await Network.getStatus()
  return {
    connected: status.connected,
    connectionType: status.connectionType, // wifi, cellular, none
  }
}

export function onNetworkChange(callback: (status: any) => void) {
  return Network.addListener('networkStatusChange', callback)
}

// ============================================
// Emergency Contact Quick Actions
// ============================================

export async function callEmergencyContact(phoneNumber: string) {
  if (isNative) {
    await triggerHaptic('heavy')
    window.location.href = `tel:${phoneNumber}`
  } else {
    window.open(`tel:${phoneNumber}`, '_blank')
  }
}

export async function textEmergencyContact(phoneNumber: string, message: string) {
  await triggerHaptic('medium')
  await sendSMS(phoneNumber, message)
}

// ============================================
// Health Portal Integration Helpers
// ============================================

export interface HealthPortal {
  name: string
  loginUrl: string
  icon?: string
  description?: string
}

export const HEALTH_PORTALS: HealthPortal[] = [
  {
    name: 'MyUHealth (Truman Medical)',
    loginUrl: 'https://tmcmed.consumeridp.us-1.healtheintent.com/saml2/sso/login',
    description: 'Truman Medical Centers patient portal',
  },
  {
    name: 'MySaintLukes',
    loginUrl: 'https://mysaintlukes.corp.saint-lukes.org/MyChartPRD/Authentication/Login',
    description: 'Saint Lukes Health System patient portal',
  },
]

export async function openHealthPortal(portalUrl: string) {
  if (isNative) {
    // Open in system browser for better OAuth/SSO support
    window.open(portalUrl, '_system')
  } else {
    window.open(portalUrl, '_blank')
  }
}

// ============================================
// Sync Contacts with Care Circle
// ============================================

export async function syncContactsToCareCircle(): Promise<ContactData[]> {
  const contacts = await getAllContacts()

  // Filter to likely care circle members (can be customized)
  const careCircleKeywords = ['mom', 'mother', 'quincy', 'daveon', 'da\'veon', 'partner', 'aide', 'doctor', 'dr.', 'nurse']

  return contacts.filter(contact => {
    const searchText = `${contact.displayName} ${contact.organization || ''}`.toLowerCase()
    return careCircleKeywords.some(keyword => searchText.includes(keyword))
  })
}

// ============================================
// Export All
// ============================================

export const NativeIntegrations = {
  // Platform
  isNative,
  platform,
  isIOS,
  isAndroid,
  isWeb,
  getDeviceInfo,

  // Contacts
  requestContactsPermission,
  getAllContacts,
  searchContacts,
  getContactById,
  syncContactsToCareCircle,

  // Calendar
  createCalendarEvent,

  // Communication
  composeEmail,
  sendSMS,
  callEmergencyContact,
  textEmergencyContact,

  // Haptics
  triggerHaptic,
  triggerNotificationHaptic,

  // File System
  saveFile,
  readFile,
  deleteFile,

  // Share
  shareContent,

  // Preferences
  setPreference,
  getPreference,
  removePreference,
  clearAllPreferences,

  // Network
  getNetworkStatus,
  onNetworkChange,

  // Health Portals
  HEALTH_PORTALS,
  openHealthPortal,
}

export default NativeIntegrations
