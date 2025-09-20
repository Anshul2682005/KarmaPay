"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Progress } from "@/components/ui/progress"
import { Play, Coffee, Heart, Ticket, QrCode, CheckCircle, ArrowRight, ShoppingBag, Zap } from "lucide-react"

interface DemoStep {
  id: string
  title: string
  description: string
  icon: React.ReactNode
  completed: boolean
  action: string
  details: string
}

export function DemoFlow() {
  const [currentStep, setCurrentStep] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const [completedSteps, setCompletedSteps] = useState<string[]>([])

  const demoSteps: DemoStep[] = [
    {
      id: "coffee-payment",
      title: "Alice buys coffee",
      description: "Scan merchant QR and pay 50 SHM instantly",
      icon: <Coffee className="w-5 h-5" />,
      completed: false,
      action: "Pay with QR",
      details:
        "Alice scans the coffee shop QR code and pays 50 SHM for her morning coffee. Transaction completes in under 2 seconds with minimal gas fees.",
    },
    {
      id: "karma-reward",
      title: "Alice thanks Bob for tutoring",
      description: "Send 10 SHM + 1 Karma Point to Bob",
      icon: <Heart className="w-5 h-5" />,
      completed: false,
      action: "Send Payment + Karma",
      details:
        "Alice sends Bob 10 SHM as payment for tutoring help, plus 1 Karma point to recognize his helpfulness. Bob's reputation increases.",
    },
    {
      id: "karma-unlock",
      title: "Bob's Karma increases",
      description: "Unlock discount at campus store",
      icon: <ShoppingBag className="w-5 h-5" />,
      completed: false,
      action: "Unlock Perk",
      details:
        "Bob's karma score reaches 50 points, automatically unlocking a 10% discount perk at all campus stores. The perk is immediately available in his wallet.",
    },
    {
      id: "nft-ticket",
      title: "Bob buys event ticket",
      description: "Purchase NFT ticket for campus event",
      icon: <Ticket className="w-5 h-5" />,
      completed: false,
      action: "Buy NFT Ticket",
      details:
        "Bob purchases an NFT ticket for the upcoming music festival. The ticket is minted on-chain and stored in his wallet with a unique QR code for entry.",
    },
    {
      id: "event-entry",
      title: "Event entry verification",
      description: "QR code verified at event entrance",
      icon: <QrCode className="w-5 h-5" />,
      completed: false,
      action: "Verify Entry",
      details:
        "At the event, Bob shows his QR code which is scanned and verified against the blockchain. Entry is granted and the ticket is marked as used.",
    },
  ]

  const runDemo = async () => {
    setIsRunning(true)
    setCompletedSteps([])
    setCurrentStep(0)

    for (let i = 0; i < demoSteps.length; i++) {
      setCurrentStep(i)
      // Simulate processing time
      await new Promise((resolve) => setTimeout(resolve, 2000))
      setCompletedSteps((prev) => [...prev, demoSteps[i].id])
    }

    setIsRunning(false)
    setCurrentStep(-1)
  }

  const resetDemo = () => {
    setIsRunning(false)
    setCompletedSteps([])
    setCurrentStep(0)
  }

  const isStepCompleted = (stepId: string) => completedSteps.includes(stepId)
  const isStepActive = (index: number) => currentStep === index && isRunning

  return (
    <div className="space-y-6">
      {/* Demo Header */}
      <Card className="bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Play className="w-6 h-6" />
            KarmaPay Demo Flow
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground mb-4">
            Experience the complete campus economy workflow: payments, karma rewards, and NFT ticketing all working
            together seamlessly.
          </p>
          <div className="flex gap-3">
            <Button onClick={runDemo} disabled={isRunning} className="flex-1">
              {isRunning ? (
                <>
                  <Zap className="w-4 h-4 mr-2 animate-pulse" />
                  Running Demo...
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 mr-2" />
                  Start Demo
                </>
              )}
            </Button>
            <Button variant="outline" onClick={resetDemo} disabled={isRunning}>
              Reset
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Demo Progress */}
      {(isRunning || completedSteps.length > 0) && (
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Demo Progress</span>
              <span className="text-sm text-muted-foreground">
                {completedSteps.length}/{demoSteps.length} completed
              </span>
            </div>
            <Progress value={(completedSteps.length / demoSteps.length) * 100} className="h-2" />
          </CardContent>
        </Card>
      )}

      {/* Demo Steps */}
      <div className="space-y-4">
        {demoSteps.map((step, index) => (
          <Card
            key={step.id}
            className={`transition-all duration-300 ${
              isStepActive(index)
                ? "border-primary bg-primary/5 shadow-md"
                : isStepCompleted(step.id)
                  ? "border-green-200 bg-green-50"
                  : "border-gray-200"
            }`}
          >
            <CardContent className="p-4">
              <div className="flex items-start gap-4">
                {/* Step Icon */}
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
                    isStepCompleted(step.id)
                      ? "bg-green-100 text-green-600"
                      : isStepActive(index)
                        ? "bg-primary text-primary-foreground animate-pulse"
                        : "bg-gray-100 text-gray-400"
                  }`}
                >
                  {isStepCompleted(step.id) ? <CheckCircle className="w-6 h-6" /> : step.icon}
                </div>

                {/* Step Content */}
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-semibold">{step.title}</h3>
                    {isStepActive(index) && <Badge className="bg-primary text-primary-foreground">Running</Badge>}
                    {isStepCompleted(step.id) && <Badge className="bg-green-500 text-white">Completed</Badge>}
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">{step.description}</p>
                  <p className="text-sm">{step.details}</p>

                  {/* Step Action Button */}
                  <div className="mt-3">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button
                          variant="outline"
                          size="sm"
                          disabled={!isStepCompleted(step.id) && !isStepActive(index)}
                        >
                          {step.action}
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>{step.title}</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                              {step.icon}
                            </div>
                            <div>
                              <h3 className="font-semibold">{step.title}</h3>
                              <p className="text-sm text-muted-foreground">{step.description}</p>
                            </div>
                          </div>
                          <p className="text-sm">{step.details}</p>
                          {isStepCompleted(step.id) && (
                            <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                              <div className="flex items-center gap-2">
                                <CheckCircle className="w-5 h-5 text-green-600" />
                                <span className="font-medium text-green-800">Step Completed Successfully</span>
                              </div>
                            </div>
                          )}
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>

                {/* Step Number */}
                <div className="text-2xl font-bold text-muted-foreground/30">{index + 1}</div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Demo Results */}
      {completedSteps.length === demoSteps.length && (
        <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
          <CardContent className="p-6 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-xl font-bold mb-2">Demo Completed Successfully!</h3>
            <p className="text-muted-foreground mb-4">
              You've experienced the complete KarmaPay ecosystem: instant payments, karma rewards, and NFT ticketing all
              working together on the Shardeum blockchain.
            </p>
            <div className="grid grid-cols-3 gap-4 mb-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">2</div>
                <div className="text-sm text-muted-foreground">Payments Made</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-secondary">1</div>
                <div className="text-sm text-muted-foreground">Karma Sent</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-accent">1</div>
                <div className="text-sm text-muted-foreground">NFT Ticket</div>
              </div>
            </div>
            <Button onClick={resetDemo} className="w-full">
              Run Demo Again
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Technical Details */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="w-5 h-5" />
            Technical Implementation
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <h4 className="font-semibold">Blockchain Features</h4>
              <ul className="text-sm space-y-1 text-muted-foreground">
                <li>• Shardeum blockchain integration</li>
                <li>• ERC-20 tokens for SHM payments</li>
                <li>• ERC-1155 for non-transferable Karma</li>
                <li>• ERC-721 for NFT event tickets</li>
                <li>• Near-zero gas fees (~$0.001)</li>
              </ul>
            </div>
            <div className="space-y-3">
              <h4 className="font-semibold">App Features</h4>
              <ul className="text-sm space-y-1 text-muted-foreground">
                <li>• QR code payments & generation</li>
                <li>• Real-time transaction status</li>
                <li>• Karma rewards & leaderboards</li>
                <li>• NFT ticket verification</li>
                <li>• Gamification & achievements</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
