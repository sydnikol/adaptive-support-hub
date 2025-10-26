'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { toast } from 'sonner'
import {
  isNative,
  getDeviceInfo,
  getAllContacts,
  syncContactsToCareCircle,
  createCalendarEvent,
  composeEmail,
  sendSMS,
  callEmergencyContact,
  textEmergencyContact,
  openHealthPortal,
  HEALTH_PORTALS
} from '@/lib/native-integrations'
import { trackFeatureUsage } from '@/lib/evolving-ui'

export default function IntegrationsPage() {
  const [deviceInfo, setDeviceInfo] = useState<any>(null)
  const [contactsCount, setContactsCount] = useState<number | null>(null)
  const [loading, setLoading] = useState('')

  useEffect(() => {
    loadDeviceInfo()
    trackFeatureUsage('integrations', 'Integrations Hub', 'system')
  }, [])

  async function loadDeviceInfo() {
    const info = await getDeviceInfo()
    setDeviceInfo(info)
  }

  async function handleSyncContacts() {
    setLoading('contacts')
    try {
      const contacts = await syncContactsToCareCircle()
      if (contacts) {
        setContactsCount(contacts.length)
        toast.success(`Synced ${contacts.length} contacts to your care circle`)
        await trackFeatureUsage('contacts-sync', 'Sync Contacts', 'integrations', 5)
      }
    } catch (error) {
      toast.error('Failed to sync contacts: ' + (error as Error).message)
    } finally {
      setLoading('')
    }
  }

  async function handleCreateTestEvent() {
    setLoading('calendar')
    try {
      const tomorrow = new Date()
      tomorrow.setDate(tomorrow.getDate() + 1)
      tomorrow.setHours(10, 0, 0, 0)

      const success = await createCalendarEvent({
        title: 'Doctor Appointment',
        notes: 'Remember to bring medication list and symptom log',
        location: 'Truman Medical Center',
        startDate: tomorrow,
        endDate: new Date(tomorrow.getTime() + 60 * 60 * 1000) // 1 hour later
      })

      if (success) {
        toast.success('Calendar event created!')
        await trackFeatureUsage('calendar-event', 'Create Calendar Event', 'integrations', 3)
      }
    } catch (error) {
      toast.error('Failed to create event: ' + (error as Error).message)
    } finally {
      setLoading('')
    }
  }

  async function handleComposeEmail() {
    setLoading('email')
    try {
      await composeEmail({
        to: [''],
        subject: 'Appointment Prep',
        body: 'Hi,\n\nI have an upcoming appointment and wanted to share my current symptoms:\n\n[Add your notes here]\n\nThanks,\nKol'
      })
      toast.success('Email composer opened')
      await trackFeatureUsage('email-compose', 'Compose Email', 'integrations', 2)
    } catch (error) {
      toast.error('Failed to open email: ' + (error as Error).message)
    } finally {
      setLoading('')
    }
  }

  async function handleComposeSMS() {
    setLoading('sms')
    try {
      await sendSMS('', 'Hey, just checking in. How are you?')
      toast.success('SMS composer opened')
      await trackFeatureUsage('sms-compose', 'Compose SMS', 'integrations', 2)
    } catch (error) {
      toast.error('Failed to open SMS: ' + (error as Error).message)
    } finally {
      setLoading('')
    }
  }

  async function handleCallQuincy() {
    setLoading('call-quincy')
    try {
      await callEmergencyContact('+1234567890') // Replace with actual number
      await trackFeatureUsage('emergency-call', 'Emergency Call', 'integrations', 1)
    } catch (error) {
      toast.error('Failed to make call: ' + (error as Error).message)
    } finally {
      setLoading('')
    }
  }

  async function handleTextQuincy() {
    setLoading('text-quincy')
    try {
      await textEmergencyContact('+1234567890', 'I need support') // Replace with actual number
      await trackFeatureUsage('emergency-text', 'Emergency Text', 'integrations', 1)
    } catch (error) {
      toast.error('Failed to send text: ' + (error as Error).message)
    } finally {
      setLoading('')
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Native Integrations</h1>
        <p className="text-muted-foreground">
          Connect KolHub OS to your phone's native features for seamless support
        </p>
      </div>

      {/* Device Info */}
      <Card>
        <CardHeader>
          <CardTitle>Device Information</CardTitle>
          <CardDescription>Your current platform and capabilities</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Platform:</span>
            <Badge variant={isNative ? 'default' : 'secondary'}>
              {deviceInfo?.platform || 'Web'}
            </Badge>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Native App:</span>
            <Badge variant={isNative ? 'default' : 'outline'}>
              {isNative ? 'Yes' : 'No (PWA)'}
            </Badge>
          </div>
          {deviceInfo && (
            <>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Model:</span>
                <span className="text-sm">{deviceInfo.model}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">OS Version:</span>
                <span className="text-sm">{deviceInfo.osVersion}</span>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {/* Contacts Integration */}
      <Card>
        <CardHeader>
          <CardTitle>Contacts Sync</CardTitle>
          <CardDescription>
            Sync your phone contacts with your care circle for easy access
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {contactsCount !== null && (
            <div className="p-3 bg-muted rounded-lg">
              <p className="text-sm">
                <strong>{contactsCount}</strong> contacts synced
              </p>
            </div>
          )}
          <Button
            onClick={handleSyncContacts}
            disabled={loading === 'contacts'}
            className="w-full"
          >
            {loading === 'contacts' ? 'Syncing...' : 'Sync Contacts'}
          </Button>
          <p className="text-xs text-muted-foreground">
            This will import your phone contacts and help you build your care circle network.
            Your data stays local and private.
          </p>
        </CardContent>
      </Card>

      {/* Calendar Integration */}
      <Card>
        <CardHeader>
          <CardTitle>Calendar Access</CardTitle>
          <CardDescription>
            Create appointments and reminders directly from KolHub OS
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button
            onClick={handleCreateTestEvent}
            disabled={loading === 'calendar'}
            className="w-full"
          >
            {loading === 'calendar' ? 'Creating...' : 'Create Test Appointment'}
          </Button>
          <p className="text-xs text-muted-foreground">
            Creates a test doctor appointment for tomorrow at 10 AM
          </p>
        </CardContent>
      </Card>

      {/* Email & SMS */}
      <Card>
        <CardHeader>
          <CardTitle>Communication</CardTitle>
          <CardDescription>
            Quick access to email and messaging
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <Button
            onClick={handleComposeEmail}
            disabled={loading === 'email'}
            variant="outline"
            className="w-full"
          >
            {loading === 'email' ? 'Opening...' : 'Compose Email'}
          </Button>
          <Button
            onClick={handleComposeSMS}
            disabled={loading === 'sms'}
            variant="outline"
            className="w-full"
          >
            {loading === 'sms' ? 'Opening...' : 'Compose SMS'}
          </Button>
        </CardContent>
      </Card>

      {/* Emergency Contacts */}
      <Card>
        <CardHeader>
          <CardTitle>Emergency Quick Access</CardTitle>
          <CardDescription>
            One-tap access to your support network
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <Button
              onClick={handleCallQuincy}
              disabled={loading === 'call-quincy'}
              variant="destructive"
            >
              {loading === 'call-quincy' ? 'Calling...' : 'Call Quincy'}
            </Button>
            <Button
              onClick={handleTextQuincy}
              disabled={loading === 'text-quincy'}
              variant="destructive"
            >
              {loading === 'text-quincy' ? 'Texting...' : 'Text Quincy'}
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">
            Emergency contacts: Quincy → Da'Veon → Mom → 911
          </p>
        </CardContent>
      </Card>

      {/* Health Portals */}
      <Card>
        <CardHeader>
          <CardTitle>Health Portal Access</CardTitle>
          <CardDescription>
            Quick links to your medical portals
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {HEALTH_PORTALS.map((portal) => (
            <Button
              key={portal.name}
              onClick={async () => {
                await openHealthPortal(portal.loginUrl)
                await trackFeatureUsage(
                  `health-portal-${portal.name}`,
                  portal.name,
                  'integrations',
                  5
                )
              }}
              variant="outline"
              className="w-full justify-start"
            >
              <span className="mr-2">🏥</span>
              {portal.name}
            </Button>
          ))}
          <p className="text-xs text-muted-foreground">
            Access your medical records, appointments, and test results
          </p>
        </CardContent>
      </Card>

      {/* Settings & Privacy */}
      <Card>
        <CardHeader>
          <CardTitle>Privacy & Permissions</CardTitle>
          <CardDescription>
            Your data stays on your device. Period.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm">Local Storage</span>
            <Badge variant="default">✓ Enabled</Badge>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm">Cloud Sync</span>
            <Badge variant="outline">Optional</Badge>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm">Analytics</span>
            <Badge variant="destructive">✗ Disabled</Badge>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm">Tracking</span>
            <Badge variant="destructive">✗ Disabled</Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
