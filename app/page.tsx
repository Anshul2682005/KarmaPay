"use client"

import { useState, useEffect } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { WalletDashboard } from "@/components/wallet-dashboard"
import { KarmaDashboard } from "@/components/karma-dashboard"
import { TicketsDashboard } from "@/components/tickets-dashboard"
import { AchievementsDashboard } from "@/components/achievements-dashboard"
import { DemoFlow } from "@/components/demo-flow"
import { QRScanner } from "@/components/qr-scanner"
import { LoginPage } from "@/components/auth/login-page"
import { UserProfile } from "@/components/auth/user-profile"
import { OnboardingFlow } from "@/components/auth/onboarding-flow"
import { AIAssistant } from "@/components/ai/ai-assistant"
import { SettingsPanel } from "@/components/settings/settings-panel"
import { NotificationContainer } from "@/components/ui/notification"
import { StudyGroups } from "@/components/collaboration/study-groups"
import { Wallet, Heart, Ticket, QrCode, Zap, Trophy, Play, Users, Bot, User, LogOut, Settings, BookOpen } from "lucide-react"

export default function KarmaPayApp() {
  const [activeTab, setActiveTab] = useState("wallet")
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [showOnboarding, setShowOnboarding] = useState(false)
  const [user, setUser] = useState<any>(null)
  const [notifications, setNotifications] = useState<Array<{
    id: string
    type: "success" | "error" | "warning" | "info"
    title: string
    message: string
    duration?: number
  }>>([])

  useEffect(() => {
    // Check if user is logged in
    const userData = localStorage.getItem("user")
    if (userData) {
      const parsedUser = JSON.parse(userData)
      setUser(parsedUser)
      setIsLoggedIn(true)
      
      // Check if user needs onboarding
      const hasCompletedOnboarding = localStorage.getItem("onboarding_completed")
      if (!hasCompletedOnboarding) {
        setShowOnboarding(true)
      }
    }
  }, [])

  const handleLoginSuccess = () => {
    const userData = localStorage.getItem("user")
    if (userData) {
      setUser(JSON.parse(userData))
      setIsLoggedIn(true)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem("user")
    localStorage.removeItem("onboarding_completed")
    setUser(null)
    setIsLoggedIn(false)
  }

  const handleOnboardingComplete = () => {
    localStorage.setItem("onboarding_completed", "true")
    setShowOnboarding(false)
  }

  const handleOnboardingSkip = () => {
    setShowOnboarding(false)
  }

  const addNotification = (notification: {
    type: "success" | "error" | "warning" | "info"
    title: string
    message: string
    duration?: number
  }) => {
    const id = Date.now().toString()
    setNotifications(prev => [...prev, { ...notification, id }])
  }

  const removeNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id))
  }

  // Show login page if not logged in
  if (!isLoggedIn) {
    return <LoginPage onLoginSuccess={handleLoginSuccess} />
  }

  // Show onboarding if not completed
  if (showOnboarding) {
    return (
      <OnboardingFlow 
        onComplete={handleOnboardingComplete}
        onSkip={handleOnboardingSkip}
      />
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Enhanced Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center shadow-sm">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">KarmaPay</h1>
                <p className="text-sm text-gray-600">Your Campus Payment & Study Platform</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" size="sm" className="border-gray-300 text-gray-700 hover:bg-gray-50">
                    <Play className="w-4 h-4 mr-2" />
                    Try Demo
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>KarmaPay Demo Flow</DialogTitle>
                  </DialogHeader>
                  <DemoFlow />
                </DialogContent>
              </Dialog>
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" size="sm" className="border-gray-300 text-gray-700 hover:bg-gray-50">
                    <QrCode className="w-4 h-4 mr-2" />
                    Scan QR
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle>QR Payment Scanner</DialogTitle>
                  </DialogHeader>
                  <QRScanner />
                </DialogContent>
              </Dialog>
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" size="sm" className="border-gray-300 text-gray-700 hover:bg-gray-50">
                    <User className="w-4 h-4 mr-2" />
                    Profile
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>User Profile</DialogTitle>
                  </DialogHeader>
                  <UserProfile onLogout={handleLogout} />
                </DialogContent>
              </Dialog>
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" size="sm" className="border-gray-300 text-gray-700 hover:bg-gray-50">
                    <Settings className="w-4 h-4 mr-2" />
                    Settings
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>Settings</DialogTitle>
                  </DialogHeader>
                  <SettingsPanel />
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-8 bg-gray-100 p-1 rounded-xl">
            <TabsTrigger value="wallet" className="flex items-center gap-2 data-[state=active]:bg-white data-[state=active]:shadow-sm">
              <Wallet className="w-4 h-4" />
              <span className="font-medium">Wallet</span>
            </TabsTrigger>
            <TabsTrigger value="karma" className="flex items-center gap-2 data-[state=active]:bg-white data-[state=active]:shadow-sm">
              <Heart className="w-4 h-4" />
              <span className="font-medium">Karma</span>
            </TabsTrigger>
            <TabsTrigger value="tickets" className="flex items-center gap-2 data-[state=active]:bg-white data-[state=active]:shadow-sm">
              <Ticket className="w-4 h-4" />
              <span className="font-medium">Tickets</span>
            </TabsTrigger>
            <TabsTrigger value="study" className="flex items-center gap-2 data-[state=active]:bg-white data-[state=active]:shadow-sm">
              <BookOpen className="w-4 h-4" />
              <span className="font-medium">Study</span>
            </TabsTrigger>
          </TabsList>

          {/* Wallet Tab */}
          <TabsContent value="wallet">
            <WalletDashboard />
          </TabsContent>

          {/* Karma Tab */}
          <TabsContent value="karma">
            <KarmaDashboard />
          </TabsContent>

          {/* Tickets Tab */}
          <TabsContent value="tickets">
            <TicketsDashboard />
          </TabsContent>

          {/* Study Groups Tab */}
          <TabsContent value="study">
            <StudyGroups />
          </TabsContent>
        </Tabs>
      </main>

      {/* Notifications */}
      <NotificationContainer 
        notifications={notifications} 
        onRemove={removeNotification} 
      />
    </div>
  )
}
