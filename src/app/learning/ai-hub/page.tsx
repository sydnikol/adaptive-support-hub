'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { toast } from 'sonner'
import {
  Sparkles,
  BookOpen,
  Play,
  CheckCircle,
  Clock,
  TrendingUp,
  Palette,
  Music,
  History,
  Scissors,
  Globe,
  Brush,
  Film,
  Coffee
} from 'lucide-react'
import { trackFeatureUsage } from '@/lib/evolving-ui'

export default function AILearningHubPage() {
  const [learningTopics, setLearningTopics] = useState<any[]>([])
  const [selectedCategory, setSelectedCategory] = useState<string>('all')

  useEffect(() => {
    trackFeatureUsage('ai-learning-hub', 'AI Learning Hub', 'education', 10)
    loadTopics()
  }, [])

  function loadTopics() {
    // Sample data - in production, load from database
    const sampleTopics = [
      {
        id: '1',
        name: 'Drawing Fundamentals',
        category: 'Art',
        subcategory: 'Drawing',
        difficulty: 'beginner',
        status: 'learning',
        progress: 45,
        icon: Brush,
        lessons: 12,
        completedLessons: 5
      },
      {
        id: '2',
        name: 'Music Theory Basics',
        category: 'Music',
        difficulty: 'beginner',
        status: 'want to learn',
        progress: 0,
        icon: Music,
        lessons: 10,
        completedLessons: 0
      },
      {
        id: '3',
        name: 'Black Revolutionary Movements',
        category: 'History',
        difficulty: 'intermediate',
        status: 'learning',
        progress: 30,
        icon: History,
        lessons: 8,
        completedLessons: 2
      },
      {
        id: '4',
        name: 'Sewing Machine Basics',
        category: 'Crafts',
        subcategory: 'Sewing',
        difficulty: 'beginner',
        status: 'mastered',
        progress: 100,
        icon: Scissors,
        lessons: 6,
        completedLessons: 6
      }
    ]
    setLearningTopics(sampleTopics)
  }

  const categories = [
    { id: 'all', name: 'All Topics', icon: Sparkles },
    { id: 'art', name: 'Art & Design', icon: Palette },
    { id: 'music', name: 'Music', icon: Music },
    { id: 'history', name: 'History', icon: History },
    { id: 'crafts', name: 'Crafts & Sewing', icon: Scissors },
    { id: 'language', name: 'Languages', icon: Globe },
    { id: 'culture', name: 'Pop Culture', icon: Film },
    { id: 'other', name: 'Other', icon: Coffee },
  ]

  const popularTopics = [
    'Watercolor painting',
    'Guitar for beginners',
    'Queer history',
    'Pattern making',
    'Digital illustration',
    'Music production',
    '90s hip-hop culture',
    'Embroidery techniques'
  ]

  function startLearning(topic: string) {
    toast.success(`Starting to learn: ${topic}`)
    trackFeatureUsage('ai-lesson-start', `AI Lesson: ${topic}`, 'education', 15)
  }

  const filteredTopics = selectedCategory === 'all'
    ? learningTopics
    : learningTopics.filter(t => t.category.toLowerCase() === selectedCategory)

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-serif font-bold mb-2 flex items-center gap-2">
          <Sparkles className="w-8 h-8 text-purple-500" />
          AI Learning Hub
        </h1>
        <p className="text-muted-foreground">
          Learn anything you want with AI-powered personalized lessons
        </p>
      </header>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-3xl font-bold">{learningTopics.filter(t => t.status === 'learning').length}</p>
              <p className="text-sm text-muted-foreground">Currently Learning</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-3xl font-bold">{learningTopics.filter(t => t.status === 'mastered').length}</p>
              <p className="text-sm text-muted-foreground">Mastered</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-3xl font-bold">
                {learningTopics.reduce((sum, t) => sum + t.lessons, 0)}
              </p>
              <p className="text-sm text-muted-foreground">Total Lessons</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-3xl font-bold">
                {learningTopics.reduce((sum, t) => sum + t.completedLessons, 0)}
              </p>
              <p className="text-sm text-muted-foreground">Lessons Completed</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Category Filter */}
      <Card>
        <CardHeader>
          <CardTitle>Browse by Category</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const Icon = cat.icon
              return (
                <Button
                  key={cat.id}
                  variant={selectedCategory === cat.id ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedCategory(cat.id)}
                >
                  <Icon className="w-4 h-4 mr-2" />
                  {cat.name}
                </Button>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Your Learning Topics */}
      <div>
        <h2 className="text-2xl font-semibold mb-4">Your Learning Journey</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredTopics.map((topic) => {
            const Icon = topic.icon
            return (
              <Card key={topic.id}>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <Icon className="w-5 h-5" />
                      {topic.name}
                    </span>
                    <Badge variant={
                      topic.status === 'mastered' ? 'default' :
                      topic.status === 'learning' ? 'secondary' : 'outline'
                    }>
                      {topic.status}
                    </Badge>
                  </CardTitle>
                  <CardDescription>
                    {topic.category} • {topic.difficulty}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span>Progress</span>
                      <span className="font-medium">{topic.progress}%</span>
                    </div>
                    <div className="w-full bg-secondary rounded-full h-2">
                      <div
                        className="bg-primary rounded-full h-2 transition-all"
                        style={{ width: `${topic.progress}%` }}
                      />
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <BookOpen className="w-4 h-4" />
                      {topic.completedLessons}/{topic.lessons} lessons
                    </span>
                    {topic.status === 'mastered' && (
                      <CheckCircle className="w-4 h-4 text-green-500" />
                    )}
                  </div>
                  <Button
                    className="w-full"
                    variant={topic.status === 'want to learn' ? 'default' : 'outline'}
                  >
                    {topic.status === 'mastered' ? (
                      <>
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Review
                      </>
                    ) : topic.status === 'learning' ? (
                      <>
                        <Play className="w-4 h-4 mr-2" />
                        Continue Learning
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4 mr-2" />
                        Start Learning
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>

      {/* Popular Topics to Start */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            Popular Topics to Start
          </CardTitle>
          <CardDescription>
            Click any topic to begin a personalized AI learning path
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {popularTopics.map((topic) => (
              <Button
                key={topic}
                variant="outline"
                className="h-auto py-4 text-center"
                onClick={() => startLearning(topic)}
              >
                {topic}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* How It Works */}
      <Card className="border-dashed">
        <CardHeader>
          <CardTitle>How AI Learning Works</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <span className="text-sm font-bold">1</span>
            </div>
            <div>
              <p className="font-medium">Choose Your Topic</p>
              <p className="text-sm text-muted-foreground">
                Pick anything you want to learn - from art history to music production
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <span className="text-sm font-bold">2</span>
            </div>
            <div>
              <p className="font-medium">AI Generates Personalized Lessons</p>
              <p className="text-sm text-muted-foreground">
                Lessons adapt to your learning style, energy levels, and pace
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <span className="text-sm font-bold">3</span>
            </div>
            <div>
              <p className="font-medium">Learn, Practice, Master</p>
              <p className="text-sm text-muted-foreground">
                Take quizzes, save notes, and track your progress. No deadlines, no pressure.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
