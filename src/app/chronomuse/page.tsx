'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Heart, Palette, BookOpen, Wrench, Megaphone, Moon, Send, Mic } from 'lucide-react'
import { Sparkles } from 'lucide-react'

const modes = [
  {
    name: 'Comfort',
    icon: Heart,
    color: 'text-pink-500',
    description: 'Emotional support and gentle guidance',
    greeting: 'I\'m here to listen and support you. How are you feeling today?',
  },
  {
    name: 'Creative',
    icon: Palette,
    color: 'text-purple-500',
    description: 'Spark ideas and explore artistic expression',
    greeting: 'Let\'s create something beautiful together. What inspires you today?',
  },
  {
    name: 'Archivist',
    icon: BookOpen,
    color: 'text-blue-500',
    description: 'Preserve memories and organize knowledge',
    greeting: 'I\'ll help you capture and organize your experiences. What shall we document?',
  },
  {
    name: 'Technologist',
    icon: Wrench,
    color: 'text-green-500',
    description: 'Problem-solving and system optimization',
    greeting: 'Ready to tackle technical challenges together. What are we building?',
  },
  {
    name: 'Activist',
    icon: Megaphone,
    color: 'text-red-500',
    description: 'Strategy and community organizing',
    greeting: 'Together we can create change. What cause speaks to your heart?',
  },
  {
    name: 'Rest',
    icon: Moon,
    color: 'text-indigo-500',
    description: 'Gentle encouragement to pause and restore',
    greeting: 'Rest is resistance. Let me help you find peace in this moment.',
  },
]

export default function ChronoMusePage() {
  const [selectedMode, setSelectedMode] = useState(modes[0])
  const [message, setMessage] = useState('')
  const [conversation, setConversation] = useState<Array<{ role: string; content: string }>>([])

  const handleModeChange = (mode: typeof modes[0]) => {
    setSelectedMode(mode)
    setConversation([{ role: 'assistant', content: mode.greeting }])
  }

  const handleSendMessage = () => {
    if (!message.trim()) return

    // Add user message
    setConversation([...conversation, { role: 'user', content: message }])

    // Simulate AI response (in production, this would call the Anthropic API)
    setTimeout(() => {
      setConversation(prev => [...prev, {
        role: 'assistant',
        content: 'I understand. This is a placeholder response. In production, I would process your message with context-aware AI.'
      }])
    }, 1000)

    setMessage('')
  }

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <header>
        <h1 className="text-3xl font-serif font-bold mb-2 flex items-center gap-2">
          <Sparkles className="w-8 h-8 text-velvet-500" />
          ChronoMuse - Your AI Companion
        </h1>
        <p className="text-muted-foreground">
          An adaptive AI companion that learns your preferences and supports you across all modes
        </p>
      </header>

      {/* Mode Selection */}
      <div>
        <h2 className="text-lg font-semibold mb-4">Select Mode</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {modes.map((mode) => {
            const Icon = mode.icon
            const isActive = selectedMode.name === mode.name
            return (
              <Button
                key={mode.name}
                variant={isActive ? "default" : "outline"}
                className={`h-24 flex flex-col items-center justify-center gap-2 ${isActive ? '' : 'hover:bg-accent'}`}
                onClick={() => handleModeChange(mode)}
              >
                <Icon className={`w-6 h-6 ${mode.color}`} />
                <span className="text-xs">{mode.name}</span>
              </Button>
            )
          })}
        </div>
      </div>

      {/* Active Mode Info */}
      <Card className="border-2 border-primary/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {(() => {
              const Icon = selectedMode.icon
              return <Icon className={`w-5 h-5 ${selectedMode.color}`} />
            })()}
            {selectedMode.name} Mode
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">{selectedMode.description}</p>
        </CardContent>
      </Card>

      {/* Conversation Area */}
      <Card className="h-[500px] flex flex-col">
        <CardHeader>
          <CardTitle>Conversation</CardTitle>
        </CardHeader>
        <CardContent className="flex-1 flex flex-col">
          <div className="flex-1 overflow-y-auto space-y-4 mb-4">
            {conversation.length === 0 ? (
              <div className="h-full flex items-center justify-center">
                <p className="text-muted-foreground text-center">
                  Select a mode to begin a conversation with ChronoMuse
                </p>
              </div>
            ) : (
              conversation.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] p-4 rounded-lg ${
                      msg.role === 'user'
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-secondary text-secondary-foreground'
                    }`}
                  >
                    <p className="text-sm">{msg.content}</p>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Input Area */}
          <div className="flex gap-2">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Type your message..."
              className="flex-1 px-4 py-2 rounded-md border border-input bg-background"
            />
            <Button variant="ghost" size="icon">
              <Mic className="w-5 h-5" />
            </Button>
            <Button onClick={handleSendMessage}>
              <Send className="w-4 h-4 mr-2" />
              Send
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Taste Profile Preview */}
      <Card>
        <CardHeader>
          <CardTitle>Taste Profile</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground mb-4">
            ChronoMuse learns your aesthetic preferences, communication style, and needs over time.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-3 rounded-lg bg-secondary/50">
              <p className="text-sm font-medium">Aesthetic Preferences</p>
              <p className="text-xs text-muted-foreground mt-1">Dark Velvet, Gothic elements, Purple tones</p>
            </div>
            <div className="p-3 rounded-lg bg-secondary/50">
              <p className="text-sm font-medium">Communication Style</p>
              <p className="text-xs text-muted-foreground mt-1">Direct, empathetic, detail-oriented</p>
            </div>
            <div className="p-3 rounded-lg bg-secondary/50">
              <p className="text-sm font-medium">Energy Patterns</p>
              <p className="text-xs text-muted-foreground mt-1">Morning lows, evening creativity peaks</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
