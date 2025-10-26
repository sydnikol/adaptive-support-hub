'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'
import {
  BookOpen,
  GraduationCap,
  Languages,
  Palette,
  Music,
  Scissors,
  History,
  Sparkles,
  Award,
  TrendingUp,
  FileText,
  Plus
} from 'lucide-react'
import { trackFeatureUsage } from '@/lib/evolving-ui'

export default function LearningHubPage() {
  const [activeGoals, setActiveGoals] = useState(0)
  const [completedCourses, setCompletedCourses] = useState(0)
  const [certificates, setCertificates] = useState(0)

  useEffect(() => {
    trackFeatureUsage('learning-hub', 'Learning Hub', 'education', 5)
    loadStats()
  }, [])

  async function loadStats() {
    // TODO: Load from database
    setActiveGoals(3)
    setCompletedCourses(12)
    setCertificates(8)
  }

  const learningCategories = [
    {
      name: 'AI Learning Hub',
      description: 'Learn anything with AI-powered lessons',
      icon: Sparkles,
      href: '/learning/ai-hub',
      color: 'text-purple-500',
      topics: [
        'History & Culture',
        'Art & Drawing',
        'Painting Techniques',
        'Sewing & Fashion',
        'Music Theory',
        'Pop Culture',
        'Science',
        'Philosophy'
      ]
    },
    {
      name: 'Free Education',
      description: 'College credits & certificates for free',
      icon: GraduationCap,
      href: '/learning/free-education',
      color: 'text-blue-500',
      platforms: [
        'Coursera',
        'edX',
        'Sophia Learning',
        'Khan Academy',
        'MIT OpenCourseWare'
      ]
    },
    {
      name: 'Language Learning',
      description: 'Master new languages at your pace',
      icon: Languages,
      href: '/learning/languages',
      color: 'text-green-500',
      features: [
        'Vocabulary tracking',
        'Daily practice goals',
        'Progress analytics',
        'Multiple methods'
      ]
    },
    {
      name: 'Resume Builder',
      description: 'Auto-generate skills from your activities',
      icon: FileText,
      href: '/learning/resume',
      color: 'text-orange-500',
      autoDetects: [
        'Skills from courses',
        'Projects',
        'Achievements',
        'Certifications'
      ]
    }
  ]

  const aiTopicSuggestions = [
    { category: 'Art', icon: Palette, topics: ['Drawing fundamentals', 'Color theory', 'Digital art', 'Portrait techniques'] },
    { category: 'Music', icon: Music, topics: ['Music theory basics', 'Instrument guides', 'Composition', 'Audio production'] },
    { category: 'Sewing', icon: Scissors, topics: ['Pattern reading', 'Machine basics', 'Alterations', 'Fashion design'] },
    { category: 'History', icon: History, topics: ['Black history', 'Queer history', 'Art history', 'Revolutionary movements'] },
  ]

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-serif font-bold mb-2">Learning & Growth Hub</h1>
        <p className="text-muted-foreground">
          Build skills, earn credentials, and learn anything you want - all at your own pace
        </p>
      </header>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Goals</p>
                <p className="text-3xl font-bold">{activeGoals}</p>
              </div>
              <TrendingUp className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Completed Courses</p>
                <p className="text-3xl font-bold">{completedCourses}</p>
              </div>
              <BookOpen className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Certificates Earned</p>
                <p className="text-3xl font-bold">{certificates}</p>
              </div>
              <Award className="w-8 h-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Learning Categories */}
      <div>
        <h2 className="text-2xl font-semibold mb-4">Learning Systems</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {learningCategories.map((category) => {
            const Icon = category.icon
            return (
              <Card key={category.name} className="hover:bg-accent/50 transition-colors">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Icon className={`w-6 h-6 ${category.color}`} />
                    {category.name}
                  </CardTitle>
                  <CardDescription>{category.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {'topics' in category && category.topics && (
                    <div className="flex flex-wrap gap-2">
                      {category.topics.slice(0, 4).map((topic) => (
                        <Badge key={topic} variant="secondary" className="text-xs">
                          {topic}
                        </Badge>
                      ))}
                    </div>
                  )}
                  {'platforms' in category && category.platforms && (
                    <div className="flex flex-wrap gap-2">
                      {category.platforms.slice(0, 3).map((platform) => (
                        <Badge key={platform} variant="outline" className="text-xs">
                          {platform}
                        </Badge>
                      ))}
                    </div>
                  )}
                  {'features' in category && category.features && (
                    <ul className="text-sm text-muted-foreground space-y-1">
                      {category.features.slice(0, 3).map((feature) => (
                        <li key={feature}>• {feature}</li>
                      ))}
                    </ul>
                  )}
                  {'autoDetects' in category && category.autoDetects && (
                    <ul className="text-sm text-muted-foreground space-y-1">
                      {category.autoDetects.slice(0, 3).map((item) => (
                        <li key={item}>✓ {item}</li>
                      ))}
                    </ul>
                  )}
                  <Button asChild className="w-full">
                    <Link href={category.href}>
                      Explore {category.name}
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>

      {/* AI Topic Suggestions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-purple-500" />
            What Do You Want to Learn Today?
          </CardTitle>
          <CardDescription>
            AI can teach you anything - just ask and start learning
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {aiTopicSuggestions.map((category) => {
            const Icon = category.icon
            return (
              <div key={category.category}>
                <h3 className="text-sm font-semibold mb-2 flex items-center gap-2">
                  <Icon className="w-4 h-4" />
                  {category.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {category.topics.map((topic) => (
                    <Button
                      key={topic}
                      variant="outline"
                      size="sm"
                      asChild
                    >
                      <Link href={`/learning/ai-hub?topic=${encodeURIComponent(topic)}`}>
                        {topic}
                      </Link>
                    </Button>
                  ))}
                </div>
              </div>
            )
          })}
          <Button asChild className="w-full" size="lg">
            <Link href="/learning/ai-hub">
              <Plus className="w-4 h-4 mr-2" />
              Start Learning Something New
            </Link>
          </Button>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <Button variant="outline" className="w-full justify-start" asChild>
            <Link href="/learning/free-education">
              <GraduationCap className="w-4 h-4 mr-2" />
              Find Free College Credits
            </Link>
          </Button>
          <Button variant="outline" className="w-full justify-start" asChild>
            <Link href="/learning/languages">
              <Languages className="w-4 h-4 mr-2" />
              Practice Language Skills
            </Link>
          </Button>
          <Button variant="outline" className="w-full justify-start" asChild>
            <Link href="/learning/resume">
              <FileText className="w-4 h-4 mr-2" />
              Update Resume
            </Link>
          </Button>
        </CardContent>
      </Card>

      {/* Learning Philosophy */}
      <Card className="border-dashed">
        <CardContent className="py-6">
          <div className="flex items-start gap-3">
            <Sparkles className="w-6 h-6 text-velvet-500 flex-shrink-0 mt-1" />
            <div>
              <p className="font-medium mb-2">Learning at Your Pace, On Your Terms</p>
              <p className="text-sm text-muted-foreground">
                No deadlines unless you set them. No pressure. This is about growing your skills,
                building your resume, and exploring what interests you - all adapted to your energy
                levels and chronic illness reality. Every course completed, every skill learned,
                and every certificate earned is a win worth celebrating.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
