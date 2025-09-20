"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { 
  Wallet, 
  Heart, 
  Ticket, 
  QrCode, 
  ArrowRight, 
  ArrowLeft, 
  Check, 
  Zap,
  Users,
  Trophy,
  Gift,
  Shield
} from "lucide-react"

interface OnboardingFlowProps {
  onComplete: () => void
  onSkip: () => void
}

const steps = [
  {
    id: 1,
    title: "Welcome to KarmaPay!",
    description: "Your campus economy platform for seamless payments, rewards, and community building.",
    icon: Zap,
    content: (
      <div className="space-y-6">
        <div className="text-center">
          <div className="w-20 h-20 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <Zap className="w-10 h-10 text-white" />
          </div>
          <h3 className="text-xl font-semibold mb-2">What is KarmaPay?</h3>
          <p className="text-gray-600">
            KarmaPay is a blockchain-powered platform designed specifically for campus communities. 
            It combines digital payments, karma rewards, and NFT ticketing to create a vibrant campus economy.
          </p>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <Wallet className="w-8 h-8 text-blue-500 mx-auto mb-2" />
            <h4 className="font-semibold text-sm">Digital Wallet</h4>
            <p className="text-xs text-gray-600">Secure blockchain payments</p>
          </div>
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <Heart className="w-8 h-8 text-green-500 mx-auto mb-2" />
            <h4 className="font-semibold text-sm">Karma System</h4>
            <p className="text-xs text-gray-600">Earn rewards for good deeds</p>
          </div>
          <div className="text-center p-4 bg-purple-50 rounded-lg">
            <Ticket className="w-8 h-8 text-purple-500 mx-auto mb-2" />
            <h4 className="font-semibold text-sm">NFT Tickets</h4>
            <p className="text-xs text-gray-600">Event tickets as NFTs</p>
          </div>
          <div className="text-center p-4 bg-orange-50 rounded-lg">
            <QrCode className="w-8 h-8 text-orange-500 mx-auto mb-2" />
            <h4 className="font-semibold text-sm">QR Payments</h4>
            <p className="text-xs text-gray-600">Quick and easy payments</p>
          </div>
        </div>
      </div>
    )
  },
  {
    id: 2,
    title: "Set Up Your Profile",
    description: "Tell us about yourself to personalize your KarmaPay experience.",
    icon: Users,
    content: (
      <div className="space-y-6">
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <Users className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Complete Your Profile</h3>
          <p className="text-gray-600">
            Help us connect you with your campus community and personalize your experience.
          </p>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="campus">Campus</Label>
              <Input
                id="campus"
                placeholder="e.g., MIT, Stanford"
                className="text-sm"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="major">Major</Label>
              <Input
                id="major"
                placeholder="e.g., Computer Science"
                className="text-sm"
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="year">Academic Year</Label>
            <div className="grid grid-cols-4 gap-2">
              {["Freshman", "Sophomore", "Junior", "Senior"].map((year) => (
                <Button
                  key={year}
                  variant="outline"
                  size="sm"
                  className="text-xs"
                >
                  {year}
                </Button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="interests">Interests (Optional)</Label>
            <div className="flex flex-wrap gap-2">
              {["Technology", "Sports", "Music", "Art", "Gaming", "Volunteering"].map((interest) => (
                <Badge
                  key={interest}
                  variant="outline"
                  className="cursor-pointer hover:bg-blue-50"
                >
                  {interest}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  },
  {
    id: 3,
    title: "Connect Your Wallet",
    description: "Link your MetaMask wallet to access blockchain features and earn rewards.",
    icon: Wallet,
    content: (
      <div className="space-y-6">
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <Wallet className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Connect Your Wallet</h3>
          <p className="text-gray-600">
            Connect MetaMask to access blockchain features, make payments, and earn karma rewards.
          </p>
        </div>

        <div className="space-y-4">
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <Shield className="w-5 h-5 text-orange-600 mt-0.5" />
              <div>
                <h4 className="font-semibold text-orange-900 mb-1">Why Connect a Wallet?</h4>
                <ul className="text-sm text-orange-800 space-y-1">
                  <li>• Make secure blockchain payments</li>
                  <li>• Earn and spend karma points</li>
                  <li>• Buy and trade NFT tickets</li>
                  <li>• Access exclusive campus features</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="text-center">
            <Button className="w-full h-12 bg-orange-500 hover:bg-orange-600">
              <Wallet className="w-5 h-5 mr-2" />
              Connect MetaMask Wallet
            </Button>
            <p className="text-xs text-gray-500 mt-2">
              Don't have MetaMask? <a href="#" className="text-blue-600 hover:underline">Download it here</a>
            </p>
          </div>

          <div className="bg-gray-50 rounded-lg p-4">
            <h4 className="font-semibold text-sm mb-2">Supported Networks:</h4>
            <div className="flex items-center gap-2">
              <Badge variant="outline">Shardeum Unstablenet</Badge>
              <Badge variant="outline">Ethereum</Badge>
              <Badge variant="outline">Polygon</Badge>
            </div>
          </div>
        </div>
      </div>
    )
  },
  {
    id: 4,
    title: "Explore Features",
    description: "Discover what you can do with KarmaPay and how to get started.",
    icon: Trophy,
    content: (
      <div className="space-y-6">
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <Trophy className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-xl font-semibold mb-2">You're All Set!</h3>
          <p className="text-gray-600">
            Here's what you can do with KarmaPay to enhance your campus experience.
          </p>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4">
            <div className="flex items-start gap-4 p-4 bg-blue-50 rounded-lg">
              <Wallet className="w-6 h-6 text-blue-500 mt-1" />
              <div>
                <h4 className="font-semibold text-blue-900">Digital Payments</h4>
                <p className="text-sm text-blue-800">
                  Send and receive money instantly with friends, pay for campus services, and split bills easily.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 bg-green-50 rounded-lg">
              <Heart className="w-6 h-6 text-green-500 mt-1" />
              <div>
                <h4 className="font-semibold text-green-900">Karma Rewards</h4>
                <p className="text-sm text-green-800">
                  Earn karma points for helping others, attending events, and contributing to campus community.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 bg-purple-50 rounded-lg">
              <Ticket className="w-6 h-6 text-purple-500 mt-1" />
              <div>
                <h4 className="font-semibold text-purple-900">NFT Tickets</h4>
                <p className="text-sm text-purple-800">
                  Buy, sell, and trade event tickets as NFTs. Never lose your tickets again!
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 bg-orange-50 rounded-lg">
              <QrCode className="w-6 h-6 text-orange-500 mt-1" />
              <div>
                <h4 className="font-semibold text-orange-900">QR Payments</h4>
                <p className="text-sm text-orange-800">
                  Generate QR codes for payment requests or scan to pay instantly.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg p-6 text-white text-center">
            <Gift className="w-8 h-8 mx-auto mb-3" />
            <h4 className="font-semibold mb-2">Welcome Bonus!</h4>
            <p className="text-sm opacity-90">
              You've earned 100 karma points for completing onboarding! Start exploring and earning more rewards.
            </p>
          </div>
        </div>
      </div>
    )
  }
]

export function OnboardingFlow({ onComplete, onSkip }: OnboardingFlowProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const [completedSteps, setCompletedSteps] = useState<number[]>([])

  const progress = ((currentStep + 1) / steps.length) * 100

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCompletedSteps(prev => [...prev, currentStep])
      setCurrentStep(currentStep + 1)
    } else {
      onComplete()
    }
  }

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSkip = () => {
    onSkip()
  }

  const currentStepData = steps[currentStep]
  const Icon = currentStepData.icon

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">
              Step {currentStep + 1} of {steps.length}
            </span>
            <span className="text-sm text-gray-500">
              {Math.round(progress)}% Complete
            </span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Step Content */}
        <Card className="shadow-xl border-0">
          <CardHeader className="text-center pb-4">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon className="w-8 h-8 text-white" />
            </div>
            <CardTitle className="text-2xl">{currentStepData.title}</CardTitle>
            <CardDescription className="text-base">
              {currentStepData.description}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {currentStepData.content}
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-8">
          <div className="flex gap-2">
            {currentStep > 0 && (
              <Button variant="outline" onClick={handlePrevious}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Previous
              </Button>
            )}
            <Button variant="ghost" onClick={handleSkip}>
              Skip for now
            </Button>
          </div>
          
          <Button onClick={handleNext} className="min-w-[120px]">
            {currentStep === steps.length - 1 ? (
              <>
                <Check className="w-4 h-4 mr-2" />
                Get Started
              </>
            ) : (
              <>
                Next
                <ArrowRight className="w-4 h-4 ml-2" />
              </>
            )}
          </Button>
        </div>

        {/* Step Indicators */}
        <div className="flex justify-center mt-6 space-x-2">
          {steps.map((_, index) => (
            <div
              key={index}
              className={`w-2 h-2 rounded-full ${
                index <= currentStep ? "bg-blue-500" : "bg-gray-300"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

