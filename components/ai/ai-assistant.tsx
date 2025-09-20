"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  Bot, 
  Send, 
  TrendingUp, 
  Shield, 
  Lightbulb, 
  BarChart3, 
  AlertTriangle,
  CheckCircle,
  DollarSign,
  Users,
  Calendar,
  Star
} from "lucide-react"

interface AIInsight {
  id: string
  type: "spending" | "saving" | "earning" | "risk" | "opportunity"
  title: string
  description: string
  confidence: number
  action?: string
  impact: "high" | "medium" | "low"
}

interface SpendingCategory {
  name: string
  amount: number
  percentage: number
  trend: "up" | "down" | "stable"
  color: string
}

const mockInsights: AIInsight[] = [
  {
    id: "1",
    type: "spending",
    title: "High Food Spending Detected",
    description: "You've spent $120 on food this week, which is 40% above your average. Consider meal planning to reduce costs.",
    confidence: 85,
    action: "Set weekly food budget",
    impact: "high"
  },
  {
    id: "2",
    type: "earning",
    title: "Karma Earning Opportunity",
    description: "You can earn 50 karma points by helping with the campus cleanup event this weekend.",
    confidence: 95,
    action: "Join cleanup event",
    impact: "medium"
  },
  {
    id: "3",
    type: "saving",
    title: "Potential Savings Found",
    description: "You could save $30/month by switching to the student meal plan instead of individual purchases.",
    confidence: 78,
    action: "Switch to meal plan",
    impact: "medium"
  },
  {
    id: "4",
    type: "risk",
    title: "Unusual Transaction Pattern",
    description: "Multiple small transactions detected. This could indicate a security issue or testing.",
    confidence: 60,
    action: "Review transactions",
    impact: "high"
  },
  {
    id: "5",
    type: "opportunity",
    title: "Group Payment Opportunity",
    description: "3 of your friends are planning to split a $60 dinner bill. You could save on fees by using KarmaPay.",
    confidence: 90,
    action: "Suggest KarmaPay",
    impact: "low"
  }
]

const mockSpendingData: SpendingCategory[] = [
  { name: "Food & Dining", amount: 320, percentage: 35, trend: "up", color: "bg-red-500" },
  { name: "Transportation", amount: 150, percentage: 16, trend: "down", color: "bg-blue-500" },
  { name: "Entertainment", amount: 200, percentage: 22, trend: "stable", color: "bg-purple-500" },
  { name: "Shopping", amount: 180, percentage: 20, trend: "up", color: "bg-green-500" },
  { name: "Other", amount: 50, percentage: 7, trend: "stable", color: "bg-gray-500" }
]

export function AIAssistant() {
  const [insights, setInsights] = useState<AIInsight[]>(mockInsights)
  const [spendingData] = useState<SpendingCategory[]>(mockSpendingData)
  const [chatMessage, setChatMessage] = useState("")
  const [chatHistory, setChatHistory] = useState<Array<{role: "user" | "ai", message: string}>>([
    { role: "ai", message: "Hi! I'm your KarmaPay AI assistant. I can help you with financial insights, spending analysis, and campus recommendations. What would you like to know?" }
  ])
  const [isTyping, setIsTyping] = useState(false)

  const getInsightIcon = (type: string) => {
    switch (type) {
      case "spending": return <DollarSign className="w-4 h-4" />
      case "saving": return <TrendingUp className="w-4 h-4" />
      case "earning": return <Star className="w-4 h-4" />
      case "risk": return <AlertTriangle className="w-4 h-4" />
      case "opportunity": return <Lightbulb className="w-4 h-4" />
      default: return <Bot className="w-4 h-4" />
    }
  }

  const getInsightColor = (type: string) => {
    switch (type) {
      case "spending": return "text-red-600 bg-red-100"
      case "saving": return "text-green-600 bg-green-100"
      case "earning": return "text-yellow-600 bg-yellow-100"
      case "risk": return "text-orange-600 bg-orange-100"
      case "opportunity": return "text-blue-600 bg-blue-100"
      default: return "text-gray-600 bg-gray-100"
    }
  }

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case "high": return "text-red-600"
      case "medium": return "text-yellow-600"
      case "low": return "text-green-600"
      default: return "text-gray-600"
    }
  }

  const handleSendMessage = async () => {
    if (!chatMessage.trim()) return

    const userMessage = chatMessage
    setChatMessage("")
    setChatHistory(prev => [...prev, { role: "user", message: userMessage }])
    setIsTyping(true)

    // Simulate AI response
    setTimeout(() => {
      const responses = [
        "Based on your spending patterns, I recommend setting a weekly budget for food expenses.",
        "You have 3 pending payment requests. Would you like me to help you review them?",
        "Your karma score has increased by 15% this month! Great job helping your campus community.",
        "I noticed you haven't used the QR payment feature yet. It's a great way to split bills with friends.",
        "There's a study group payment of $25 due tomorrow. Would you like me to remind you?",
        "Your spending on entertainment is 20% higher than last month. Consider setting a monthly limit.",
        "I found 2 new events on campus that match your interests. Would you like to see them?",
        "Your wallet balance is getting low. Consider adding funds or reducing non-essential spending."
      ]
      
      const randomResponse = responses[Math.floor(Math.random() * responses.length)]
      setChatHistory(prev => [...prev, { role: "ai", message: randomResponse }])
      setIsTyping(false)
    }, 1500)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Bot className="w-6 h-6 text-blue-500" />
            AI Assistant
          </h2>
          <p className="text-gray-600">Your personal financial and campus advisor</p>
        </div>
        <Badge variant="outline" className="text-green-600 border-green-600">
          <div className="w-2 h-2 bg-green-500 rounded-full mr-2" />
          Online
        </Badge>
      </div>

      <Tabs defaultValue="insights" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="insights">Smart Insights</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="chat">Chat Assistant</TabsTrigger>
        </TabsList>

        {/* Smart Insights Tab */}
        <TabsContent value="insights" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* AI Insights */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-yellow-500" />
                  Smart Insights
                </CardTitle>
                <CardDescription>
                  AI-powered recommendations based on your activity
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {insights.map((insight) => (
                  <div key={insight.id} className="p-4 border rounded-lg hover:bg-gray-50">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className={`p-2 rounded-full ${getInsightColor(insight.type)}`}>
                          {getInsightIcon(insight.type)}
                        </div>
                        <h4 className="font-semibold text-gray-900">{insight.title}</h4>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className={getImpactColor(insight.impact)}>
                          {insight.impact} impact
                        </Badge>
                        <span className="text-sm text-gray-500">{insight.confidence}%</span>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">{insight.description}</p>
                    {insight.action && (
                      <Button size="sm" variant="outline" className="w-full">
                        {insight.action}
                      </Button>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Spending Analysis */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-blue-500" />
                  Spending Analysis
                </CardTitle>
                <CardDescription>
                  Your spending breakdown for this month
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {spendingData.map((category, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-700">{category.name}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-gray-900">${category.amount}</span>
                        <span className="text-xs text-gray-500">{category.percentage}%</span>
                      </div>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${category.color}`}
                        style={{ width: `${category.percentage}%` }}
                      />
                    </div>
                    <div className="flex items-center gap-1">
                      <TrendingUp className={`w-3 h-3 ${
                        category.trend === "up" ? "text-red-500" : 
                        category.trend === "down" ? "text-green-500" : "text-gray-500"
                      }`} />
                      <span className="text-xs text-gray-500 capitalize">{category.trend}</span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>
                Common tasks you can perform with AI assistance
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Button variant="outline" className="h-20 flex-col gap-2">
                  <DollarSign className="w-5 h-5" />
                  <span className="text-xs">Budget Planning</span>
                </Button>
                <Button variant="outline" className="h-20 flex-col gap-2">
                  <Users className="w-5 h-5" />
                  <span className="text-xs">Group Payments</span>
                </Button>
                <Button variant="outline" className="h-20 flex-col gap-2">
                  <Calendar className="w-5 h-5" />
                  <span className="text-xs">Event Recommendations</span>
                </Button>
                <Button variant="outline" className="h-20 flex-col gap-2">
                  <Shield className="w-5 h-5" />
                  <span className="text-xs">Security Check</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Total Spent</p>
                    <p className="text-2xl font-bold text-gray-900">$900</p>
                    <p className="text-sm text-green-600">+5% from last month</p>
                  </div>
                  <DollarSign className="w-8 h-8 text-green-500" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Karma Earned</p>
                    <p className="text-2xl font-bold text-gray-900">1,250</p>
                    <p className="text-sm text-blue-600">+15% this month</p>
                  </div>
                  <Star className="w-8 h-8 text-yellow-500" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Transactions</p>
                    <p className="text-2xl font-bold text-gray-900">47</p>
                    <p className="text-sm text-gray-600">This month</p>
                  </div>
                  <BarChart3 className="w-8 h-8 text-blue-500" />
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Monthly Trends</CardTitle>
              <CardDescription>
                Your financial activity over the past 6 months
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
                <p className="text-gray-500">Chart visualization would go here</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Chat Assistant Tab */}
        <TabsContent value="chat" className="space-y-6">
          <Card className="h-96 flex flex-col">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2">
                <Bot className="w-5 h-5 text-blue-500" />
                Chat with AI Assistant
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col">
              {/* Chat Messages */}
              <div className="flex-1 overflow-y-auto space-y-4 mb-4">
                {chatHistory.map((message, index) => (
                  <div
                    key={index}
                    className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                        message.role === "user"
                          ? "bg-blue-500 text-white"
                          : "bg-gray-100 text-gray-900"
                      }`}
                    >
                      <p className="text-sm">{message.message}</p>
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-gray-100 text-gray-900 px-4 py-2 rounded-lg">
                      <div className="flex items-center gap-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.1s" }} />
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }} />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Chat Input */}
              <div className="flex gap-2">
                <Input
                  placeholder="Ask me anything about your finances or campus life..."
                  value={chatMessage}
                  onChange={(e) => setChatMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="flex-1"
                />
                <Button onClick={handleSendMessage} disabled={!chatMessage.trim() || isTyping}>
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

