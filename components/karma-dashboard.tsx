"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Heart, Award, TrendingUp, Gift, Trophy, Zap, ShoppingBag, Calendar, BookOpen } from "lucide-react"

interface KarmaPerk {
  id: string
  title: string
  description: string
  requiredKarma: number
  icon: React.ReactNode
  unlocked: boolean
  claimed?: boolean
  discount?: string
  category: "store" | "events" | "services"
}

interface LeaderboardUser {
  rank: number
  name: string
  karma: number
  badge?: string
  highlight?: boolean
  avatar?: string
}

interface KarmaActivity {
  id: string
  type: "earned" | "spent"
  amount: number
  reason: string
  time: string
  fromUser?: string
}

export function KarmaDashboard() {
  const [karmaPoints, setKarmaPoints] = useState(0)
  const [karmaRank, setKarmaRank] = useState(12)
  const [sendKarmaAmount, setSendKarmaAmount] = useState("")
  const [sendKarmaReason, setSendKarmaReason] = useState("")
  const [recipientName, setRecipientName] = useState("")
  const [karmaActivities, setKarmaActivities] = useState<KarmaActivity[]>([])

  // Load karma points and activities from localStorage
  useEffect(() => {
    const loadKarmaData = () => {
      // Load karma points
      const savedKarma = parseInt(localStorage.getItem('karmapay_user_karma') || '0')
      setKarmaPoints(savedKarma)
      
      // Load karma activities
      const savedActivities = JSON.parse(localStorage.getItem('karmapay_karma_activities') || '[]')
      setKarmaActivities(savedActivities)
    }
    
    loadKarmaData()
    
    // Listen for storage changes to update in real-time
    const handleStorageChange = () => {
      loadKarmaData()
    }
    
    window.addEventListener('storage', handleStorageChange)
    
    // Also check periodically for changes (in case of same-tab updates)
    const interval = setInterval(loadKarmaData, 1000)
    
    return () => {
      window.removeEventListener('storage', handleStorageChange)
      clearInterval(interval)
    }
  }, [])

  const totalUsers = 2847
  const nextLevelKarma = 100
  const progressPercentage = (karmaPoints / nextLevelKarma) * 100

  const karmaPerks: KarmaPerk[] = [
    {
      id: "1",
      title: "Campus Store Discount",
      description: "Get 10% off all purchases at campus stores",
      requiredKarma: 50,
      icon: <ShoppingBag className="w-5 h-5" />,
      unlocked: true,
      claimed: false,
      discount: "10%",
      category: "store",
    },
    {
      id: "2",
      title: "Priority Event Access",
      description: "Early access to popular campus events",
      requiredKarma: 100,
      icon: <Calendar className="w-5 h-5" />,
      unlocked: false,
      category: "events",
    },
    {
      id: "3",
      title: "Free Library Resources",
      description: "Extended borrowing privileges and premium access",
      requiredKarma: 75,
      icon: <BookOpen className="w-5 h-5" />,
      unlocked: true,
      claimed: true,
      category: "services",
    },
    {
      id: "4",
      title: "VIP Dining Access",
      description: "Skip lines at campus dining halls",
      requiredKarma: 150,
      icon: <Gift className="w-5 h-5" />,
      unlocked: false,
      category: "services",
    },
  ]

  const leaderboard: LeaderboardUser[] = [
    { rank: 1, name: "Sarah Kim", karma: 156, badge: "🏆", avatar: "/placeholder.svg?height=32&width=32" },
    { rank: 2, name: "Mike Johnson", karma: 142, badge: "🥈", avatar: "/placeholder.svg?height=32&width=32" },
    { rank: 3, name: "Emma Davis", karma: 128, badge: "🥉", avatar: "/placeholder.svg?height=32&width=32" },
    { rank: 4, name: "Alex Chen", karma: 115, avatar: "/placeholder.svg?height=32&width=32" },
    { rank: 5, name: "Jordan Smith", karma: 98, avatar: "/placeholder.svg?height=32&width=32" },
    { rank: 12, name: "You", karma: 87, highlight: true },
  ]

  // Default activities if none exist
  const defaultActivities: KarmaActivity[] = [
    {
      id: "1",
      type: "earned",
      amount: 3,
      reason: "Helped with study group",
      time: "2 hours ago",
      fromUser: "Alice Chen",
    },
    {
      id: "2",
      type: "earned",
      amount: 2,
      reason: "Shared class notes",
      time: "1 day ago",
      fromUser: "Bob Wilson",
    },
    {
      id: "3",
      type: "spent",
      amount: 5,
      reason: "Claimed store discount",
      time: "2 days ago",
    },
    {
      id: "4",
      type: "earned",
      amount: 1,
      reason: "Tutoring session",
      time: "3 days ago",
      fromUser: "Emma Davis",
    },
  ]

  // Use dynamic activities if available, otherwise show default
  const displayActivities = karmaActivities.length > 0 ? karmaActivities : defaultActivities

  const handleSendKarma = async () => {
    if (!sendKarmaAmount || !recipientName) {
      alert("Please enter recipient and karma amount!")
      return
    }

    const karmaAmount = parseInt(sendKarmaAmount)
    if (karmaAmount < 1 || karmaAmount > 5) {
      alert("You can only send 1-5 karma points!")
      return
    }

    if (karmaAmount > karmaPoints) {
      alert("You don't have enough karma points!")
      return
    }

    try {
      // In a real implementation, this would be a blockchain transaction
      // For now, we'll simulate it with localStorage
      const karmaTransaction = {
        id: Date.now().toString(),
        type: "sent",
        amount: karmaAmount,
        recipient: recipientName,
        reason: sendKarmaReason,
        timestamp: new Date().toISOString(),
        status: "completed"
      }

      // Save to localStorage
      const savedKarma = JSON.parse(localStorage.getItem('karmapay_karma_transactions') || '[]')
      savedKarma.unshift(karmaTransaction)
      localStorage.setItem('karmapay_karma_transactions', JSON.stringify(savedKarma))

      // Update karma points
      setKarmaPoints(prev => prev - karmaAmount)
      
      // Reset form
      setSendKarmaAmount("")
      setSendKarmaReason("")
      setRecipientName("")
      
      alert(`Successfully sent ${karmaAmount} karma points to ${recipientName}!`)
    } catch (error) {
      console.error("Error sending karma:", error)
      alert("Failed to send karma points. Please try again.")
    }
  }

  const handleClaimPerk = (perkId: string) => {
    const perk = karmaPerks.find(p => p.id === perkId)
    if (!perk) return

    if (!perk.unlocked) {
      alert("This perk is not unlocked yet!")
      return
    }

    if (perk.claimed) {
      alert("This perk has already been claimed!")
      return
    }

    // Mark perk as claimed
    const updatedPerks = karmaPerks.map(p => 
      p.id === perkId ? { ...p, claimed: true } : p
    )
    
    // Save to localStorage
    localStorage.setItem('karmapay_claimed_perks', JSON.stringify(
      [...JSON.parse(localStorage.getItem('karmapay_claimed_perks') || '[]'), perkId]
    ))

    alert(`Successfully claimed ${perk.title}! ${perk.discount ? `You now have ${perk.discount} discount.` : ''}`)
  }

  const getKarmaLevel = (karma: number) => {
    if (karma >= 150) return { level: "Karma Master", color: "text-purple-600" }
    if (karma >= 100) return { level: "Karma Hero", color: "text-blue-600" }
    if (karma >= 50) return { level: "Good Samaritan", color: "text-green-600" }
    return { level: "Helper", color: "text-gray-600" }
  }

  const currentLevel = getKarmaLevel(karmaPoints)

  return (
    <div className="space-y-6">
      {/* Karma Overview Card */}
      <Card className="bg-white border-2 border-gray-200 shadow-lg">
        <CardContent className="p-8">
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="w-8 h-8 text-pink-600" />
            </div>
            <p className="text-gray-600 text-sm mb-2">Your Karma Score</p>
            <p className="text-4xl font-bold text-gray-900 mb-4">{karmaPoints}</p>
            <div className="flex items-center justify-center gap-3 mb-4">
              <Badge className="bg-pink-100 text-pink-700 border-pink-200">
                {currentLevel.level}
              </Badge>
              <p className="text-sm text-gray-600">
                Rank #{karmaRank} of {totalUsers.toLocaleString()}
              </p>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Progress to Karma Hero</span>
              <span>
                {karmaPoints}/{nextLevelKarma}
              </span>
            </div>
            <Progress value={progressPercentage} className="h-2" />
            <p className="text-xs text-secondary-foreground/70">
              {nextLevelKarma - karmaPoints} more points to unlock Priority Event Access
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-4">
        <Dialog>
          <DialogTrigger asChild>
            <Card className="cursor-pointer hover:shadow-md transition-shadow">
              <CardContent className="p-4 text-center">
                <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Heart className="w-6 h-6 text-secondary" />
                </div>
                <h3 className="font-semibold mb-1">Send Karma</h3>
                <p className="text-sm text-muted-foreground">Reward someone for helping</p>
              </CardContent>
            </Card>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Send Karma Points</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="recipient">Recipient</Label>
                <Input
                  id="recipient"
                  placeholder="Enter name or wallet address"
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="karma-amount">Karma Points</Label>
                <Input
                  id="karma-amount"
                  type="number"
                  placeholder="1-5 points"
                  max="5"
                  value={sendKarmaAmount}
                  onChange={(e) => setSendKarmaAmount(e.target.value)}
                />
                <p className="text-xs text-muted-foreground mt-1">You can send up to 5 karma points per transaction</p>
              </div>
              <div>
                <Label htmlFor="reason">Reason (Optional)</Label>
                <Textarea
                  id="reason"
                  placeholder="What did they help you with?"
                  value={sendKarmaReason}
                  onChange={(e) => setSendKarmaReason(e.target.value)}
                />
              </div>
              <Button onClick={handleSendKarma} className="w-full">
                Send Karma
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => {
          alert(`Ways to earn karma points:\n\n1. Help classmates with assignments (+2 karma)\n2. Share study materials (+1 karma)\n3. Participate in campus events (+3 karma)\n4. Volunteer for campus activities (+5 karma)\n5. Tutor other students (+4 karma)\n6. Report bugs or suggest improvements (+2 karma)\n\nKeep helping others to earn more karma!`)
        }}>
          <CardContent className="p-4 text-center">
            <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-3">
              <TrendingUp className="w-6 h-6 text-accent" />
            </div>
            <h3 className="font-semibold mb-1">Earn More</h3>
            <p className="text-sm text-muted-foreground">Ways to earn karma points</p>
          </CardContent>
        </Card>
      </div>

      {/* Available Perks */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award className="w-5 h-5" />
            Karma Perks
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {karmaPerks.map((perk) => (
            <div
              key={perk.id}
              className={`p-4 rounded-lg border-2 ${
                perk.unlocked
                  ? perk.claimed
                    ? "border-green-200 bg-green-50"
                    : "border-secondary/30 bg-secondary/5"
                  : "border-dashed border-gray-300 bg-gray-50"
              }`}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      perk.unlocked ? "bg-secondary text-secondary-foreground" : "bg-gray-200 text-gray-500"
                    }`}
                  >
                    {perk.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold">{perk.title}</h3>
                    <p className="text-sm text-muted-foreground">{perk.description}</p>
                  </div>
                </div>
                <div className="text-right">
                  {perk.claimed ? (
                    <Badge className="bg-green-500">Claimed</Badge>
                  ) : perk.unlocked ? (
                    <Badge variant="secondary">Unlocked!</Badge>
                  ) : (
                    <Badge variant="outline">Need {perk.requiredKarma} Karma</Badge>
                  )}
                </div>
              </div>
              {perk.unlocked && !perk.claimed && (
                <Button size="sm" onClick={() => handleClaimPerk(perk.id)} className="w-full mt-3">
                  Claim {perk.discount && `${perk.discount} `}Perk
                </Button>
              )}
              {!perk.unlocked && (
                <div className="mt-3">
                  <Progress value={(karmaPoints / perk.requiredKarma) * 100} className="h-2" />
                  <p className="text-xs text-muted-foreground mt-1">
                    {perk.requiredKarma - karmaPoints} more karma points needed
                  </p>
                </div>
              )}
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Campus Leaderboard */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Trophy className="w-5 h-5" />
            Campus Leaderboard
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {leaderboard.map((user) => (
            <div
              key={user.rank}
              className={`flex items-center justify-between p-3 rounded-lg ${
                user.highlight ? "bg-primary/10 border border-primary/20" : "bg-muted/50"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  {user.badge ? (
                    <span className="text-lg">{user.badge}</span>
                  ) : (
                    <span className="text-sm font-semibold text-muted-foreground">#{user.rank}</span>
                  )}
                  {user.avatar && (
                    <img src={user.avatar || "/placeholder.svg"} alt={user.name} className="w-8 h-8 rounded-full" />
                  )}
                </div>
                <div>
                  <span className={`font-medium ${user.highlight ? "text-primary" : ""}`}>{user.name}</span>
                  <p className="text-xs text-muted-foreground">{getKarmaLevel(user.karma).level}</p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <Heart className="w-4 h-4 text-secondary" />
                <span className="font-semibold">{user.karma}</span>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Recent Karma Activity */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="w-5 h-5" />
            Recent Activity
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {displayActivities.map((activity) => (
            <div key={activity.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
              <div className="flex items-center gap-3">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    activity.type === "earned" ? "bg-green-100 text-green-600" : "bg-blue-100 text-blue-600"
                  }`}
                >
                  {activity.type === "earned" ? <Heart className="w-4 h-4" /> : <Gift className="w-4 h-4" />}
                </div>
                <div>
                  <p className="font-medium">{activity.reason}</p>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span>{activity.time}</span>
                    {activity.fromUser && (
                      <>
                        <span>•</span>
                        <span>from {activity.fromUser}</span>
                      </>
                    )}
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p className={`font-semibold ${activity.type === "earned" ? "text-green-600" : "text-blue-600"}`}>
                  {activity.type === "earned" ? "+" : "-"}
                  {activity.amount}
                </p>
                <p className="text-xs text-muted-foreground">karma</p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
