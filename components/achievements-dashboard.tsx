"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Trophy, Medal, Star, Heart, Wallet, Users, Calendar, Target, Award, Crown, Flame } from "lucide-react"

interface Achievement {
  id: string
  title: string
  description: string
  icon: React.ReactNode
  category: "payments" | "karma" | "social" | "milestones"
  progress: number
  maxProgress: number
  unlocked: boolean
  unlockedAt?: string
  rarity: "common" | "rare" | "epic" | "legendary"
  reward?: {
    karma: number
    shm?: number
    perk?: string
  }
}

interface Challenge {
  id: string
  title: string
  description: string
  icon: React.ReactNode
  category: "daily" | "weekly" | "monthly"
  progress: number
  maxProgress: number
  timeLeft: string
  reward: {
    karma: number
    shm?: number
  }
  completed: boolean
}

interface Streak {
  type: "daily_login" | "payments" | "karma_sent"
  current: number
  best: number
  active: boolean
}

export function AchievementsDashboard() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all")

  const achievements: Achievement[] = [
    {
      id: "1",
      title: "First Payment",
      description: "Make your first payment using KarmaPay",
      icon: <Wallet className="w-6 h-6" />,
      category: "payments",
      progress: 1,
      maxProgress: 1,
      unlocked: true,
      unlockedAt: "2 days ago",
      rarity: "common",
      reward: { karma: 5 },
    },
    {
      id: "2",
      title: "Karma Giver",
      description: "Send karma points to 10 different people",
      icon: <Heart className="w-6 h-6" />,
      category: "karma",
      progress: 7,
      maxProgress: 10,
      unlocked: false,
      rarity: "rare",
      reward: { karma: 15, perk: "Karma Multiplier x1.5" },
    },
    {
      id: "3",
      title: "Social Butterfly",
      description: "Attend 5 campus events using NFT tickets",
      icon: <Users className="w-6 h-6" />,
      category: "social",
      progress: 2,
      maxProgress: 5,
      unlocked: false,
      rarity: "epic",
      reward: { karma: 25, shm: 10 },
    },
    {
      id: "4",
      title: "Payment Master",
      description: "Complete 100 successful payments",
      icon: <Crown className="w-6 h-6" />,
      category: "payments",
      progress: 87,
      maxProgress: 100,
      unlocked: false,
      rarity: "legendary",
      reward: { karma: 50, shm: 25, perk: "VIP Status" },
    },
    {
      id: "5",
      title: "Helper of the Month",
      description: "Be in top 10 karma earners for a month",
      icon: <Medal className="w-6 h-6" />,
      category: "milestones",
      progress: 12,
      maxProgress: 30,
      unlocked: false,
      rarity: "epic",
      reward: { karma: 30, perk: "Monthly Badge" },
    },
    {
      id: "6",
      title: "Early Adopter",
      description: "Join KarmaPay in the first month",
      icon: <Star className="w-6 h-6" />,
      category: "milestones",
      progress: 1,
      maxProgress: 1,
      unlocked: true,
      unlockedAt: "1 week ago",
      rarity: "rare",
      reward: { karma: 20 },
    },
  ]

  const challenges: Challenge[] = [
    {
      id: "1",
      title: "Daily Spender",
      description: "Make 3 payments today",
      icon: <Wallet className="w-5 h-5" />,
      category: "daily",
      progress: 2,
      maxProgress: 3,
      timeLeft: "8h 32m",
      reward: { karma: 5 },
      completed: false,
    },
    {
      id: "2",
      title: "Karma Spreader",
      description: "Send karma to 5 people this week",
      icon: <Heart className="w-5 h-5" />,
      category: "weekly",
      progress: 3,
      maxProgress: 5,
      timeLeft: "3d 12h",
      reward: { karma: 15, shm: 2 },
      completed: false,
    },
    {
      id: "3",
      title: "Event Goer",
      description: "Attend 2 events this month",
      icon: <Calendar className="w-5 h-5" />,
      category: "monthly",
      progress: 1,
      maxProgress: 2,
      timeLeft: "18d 5h",
      reward: { karma: 25, shm: 5 },
      completed: false,
    },
  ]

  const streaks: Streak[] = [
    { type: "daily_login", current: 7, best: 12, active: true },
    { type: "payments", current: 3, best: 8, active: true },
    { type: "karma_sent", current: 0, best: 5, active: false },
  ]

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case "common":
        return "bg-gray-100 text-gray-700 border-gray-300"
      case "rare":
        return "bg-blue-100 text-blue-700 border-blue-300"
      case "epic":
        return "bg-purple-100 text-purple-700 border-purple-300"
      case "legendary":
        return "bg-yellow-100 text-yellow-700 border-yellow-300"
      default:
        return "bg-gray-100 text-gray-700 border-gray-300"
    }
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "payments":
        return <Wallet className="w-4 h-4" />
      case "karma":
        return <Heart className="w-4 h-4" />
      case "social":
        return <Users className="w-4 h-4" />
      case "milestones":
        return <Trophy className="w-4 h-4" />
      default:
        return <Star className="w-4 h-4" />
    }
  }

  const getStreakIcon = (type: string) => {
    switch (type) {
      case "daily_login":
        return <Calendar className="w-5 h-5" />
      case "payments":
        return <Wallet className="w-5 h-5" />
      case "karma_sent":
        return <Heart className="w-5 h-5" />
      default:
        return <Flame className="w-5 h-5" />
    }
  }

  const getStreakTitle = (type: string) => {
    switch (type) {
      case "daily_login":
        return "Daily Login"
      case "payments":
        return "Payment Streak"
      case "karma_sent":
        return "Karma Streak"
      default:
        return "Streak"
    }
  }

  const filteredAchievements =
    selectedCategory === "all" ? achievements : achievements.filter((a) => a.category === selectedCategory)

  return (
    <div className="space-y-6">
      <Tabs defaultValue="achievements" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="achievements">Achievements</TabsTrigger>
          <TabsTrigger value="challenges">Challenges</TabsTrigger>
          <TabsTrigger value="streaks">Streaks</TabsTrigger>
        </TabsList>

        {/* Achievements Tab */}
        <TabsContent value="achievements" className="space-y-6 mt-6">
          {/* Achievement Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-4 text-center">
                <Trophy className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
                <p className="text-2xl font-bold">{achievements.filter((a) => a.unlocked).length}</p>
                <p className="text-sm text-muted-foreground">Unlocked</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <Target className="w-8 h-8 text-blue-500 mx-auto mb-2" />
                <p className="text-2xl font-bold">{achievements.length}</p>
                <p className="text-sm text-muted-foreground">Total</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <Star className="w-8 h-8 text-purple-500 mx-auto mb-2" />
                <p className="text-2xl font-bold">{achievements.filter((a) => a.rarity === "epic").length}</p>
                <p className="text-sm text-muted-foreground">Epic</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <Crown className="w-8 h-8 text-orange-500 mx-auto mb-2" />
                <p className="text-2xl font-bold">{achievements.filter((a) => a.rarity === "legendary").length}</p>
                <p className="text-sm text-muted-foreground">Legendary</p>
              </CardContent>
            </Card>
          </div>

          {/* Category Filter */}
          <div className="flex gap-2 flex-wrap">
            <Button
              variant={selectedCategory === "all" ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory("all")}
            >
              All
            </Button>
            <Button
              variant={selectedCategory === "payments" ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory("payments")}
            >
              <Wallet className="w-4 h-4 mr-1" />
              Payments
            </Button>
            <Button
              variant={selectedCategory === "karma" ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory("karma")}
            >
              <Heart className="w-4 h-4 mr-1" />
              Karma
            </Button>
            <Button
              variant={selectedCategory === "social" ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory("social")}
            >
              <Users className="w-4 h-4 mr-1" />
              Social
            </Button>
            <Button
              variant={selectedCategory === "milestones" ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory("milestones")}
            >
              <Trophy className="w-4 h-4 mr-1" />
              Milestones
            </Button>
          </div>

          {/* Achievements Grid */}
          <div className="grid md:grid-cols-2 gap-4">
            {filteredAchievements.map((achievement) => (
              <Card
                key={achievement.id}
                className={`${achievement.unlocked ? "border-green-200 bg-green-50/50" : "border-gray-200"}`}
              >
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center ${
                        achievement.unlocked ? "bg-green-100 text-green-600" : "bg-gray-100 text-gray-400"
                      }`}
                    >
                      {achievement.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold">{achievement.title}</h3>
                        <Badge className={`text-xs border ${getRarityColor(achievement.rarity)}`}>
                          {achievement.rarity}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{achievement.description}</p>

                      {achievement.unlocked ? (
                        <div className="flex items-center gap-2">
                          <Badge className="bg-green-500 text-white">Unlocked</Badge>
                          {achievement.unlockedAt && (
                            <span className="text-xs text-muted-foreground">{achievement.unlockedAt}</span>
                          )}
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>Progress</span>
                            <span>
                              {achievement.progress}/{achievement.maxProgress}
                            </span>
                          </div>
                          <Progress value={(achievement.progress / achievement.maxProgress) * 100} className="h-2" />
                        </div>
                      )}

                      {achievement.reward && (
                        <div className="mt-2 text-xs text-muted-foreground">
                          Reward: {achievement.reward.karma} karma
                          {achievement.reward.shm && `, ${achievement.reward.shm} SHM`}
                          {achievement.reward.perk && `, ${achievement.reward.perk}`}
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Challenges Tab */}
        <TabsContent value="challenges" className="space-y-6 mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="w-5 h-5" />
                Active Challenges
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {challenges.map((challenge) => (
                <div
                  key={challenge.id}
                  className={`p-4 rounded-lg border ${
                    challenge.completed ? "border-green-200 bg-green-50" : "border-gray-200 bg-gray-50"
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          challenge.completed ? "bg-green-100 text-green-600" : "bg-primary/10 text-primary"
                        }`}
                      >
                        {challenge.icon}
                      </div>
                      <div>
                        <h3 className="font-semibold">{challenge.title}</h3>
                        <p className="text-sm text-muted-foreground">{challenge.description}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge
                        variant={
                          challenge.category === "daily"
                            ? "default"
                            : challenge.category === "weekly"
                              ? "secondary"
                              : "outline"
                        }
                      >
                        {challenge.category}
                      </Badge>
                      <p className="text-xs text-muted-foreground mt-1">{challenge.timeLeft} left</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Progress</span>
                      <span>
                        {challenge.progress}/{challenge.maxProgress}
                      </span>
                    </div>
                    <Progress value={(challenge.progress / challenge.maxProgress) * 100} className="h-2" />
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <div className="text-sm text-muted-foreground">
                      Reward: {challenge.reward.karma} karma
                      {challenge.reward.shm && `, ${challenge.reward.shm} SHM`}
                    </div>
                    {challenge.completed && <Badge className="bg-green-500 text-white">Completed</Badge>}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Streaks Tab */}
        <TabsContent value="streaks" className="space-y-6 mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Flame className="w-5 h-5" />
                Your Streaks
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {streaks.map((streak, index) => (
                <div key={index} className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center ${
                        streak.active ? "bg-orange-100 text-orange-600" : "bg-gray-100 text-gray-400"
                      }`}
                    >
                      {getStreakIcon(streak.type)}
                    </div>
                    <div>
                      <h3 className="font-semibold">{getStreakTitle(streak.type)}</h3>
                      <p className="text-sm text-muted-foreground">
                        {streak.active ? "Keep it going!" : "Start a new streak"}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-4">
                      <div className="text-center">
                        <p className="text-2xl font-bold text-primary">{streak.current}</p>
                        <p className="text-xs text-muted-foreground">Current</p>
                      </div>
                      <div className="text-center">
                        <p className="text-2xl font-bold text-muted-foreground">{streak.best}</p>
                        <p className="text-xs text-muted-foreground">Best</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Streak Rewards */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="w-5 h-5" />
                Streak Rewards
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-3 gap-3">
                <div className="text-center p-3 rounded-lg bg-orange-50 border border-orange-200">
                  <Flame className="w-6 h-6 text-orange-500 mx-auto mb-1" />
                  <p className="font-semibold text-sm">7 Days</p>
                  <p className="text-xs text-muted-foreground">+5 Karma</p>
                </div>
                <div className="text-center p-3 rounded-lg bg-red-50 border border-red-200">
                  <Flame className="w-6 h-6 text-red-500 mx-auto mb-1" />
                  <p className="font-semibold text-sm">30 Days</p>
                  <p className="text-xs text-muted-foreground">+20 Karma</p>
                </div>
                <div className="text-center p-3 rounded-lg bg-purple-50 border border-purple-200">
                  <Crown className="w-6 h-6 text-purple-500 mx-auto mb-1" />
                  <p className="font-semibold text-sm">100 Days</p>
                  <p className="text-xs text-muted-foreground">Special Badge</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
