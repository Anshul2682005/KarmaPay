"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Ticket,
  QrCode,
  Calendar,
  MapPin,
  Clock,
  Users,
  ExternalLink,
  Download,
  Share,
  Music,
  GraduationCap,
  Coffee,
  Gamepad2,
} from "lucide-react"

interface NFTTicket {
  id: string
  tokenId: number
  eventName: string
  eventDate: string
  eventTime: string
  venue: string
  price: number
  category: "music" | "academic" | "social" | "sports"
  owned: boolean
  verified: boolean
  transferable: boolean
  qrCode?: string
  description: string
  organizer: string
  capacity: number
  attendees: number
  image: string
}

interface Event {
  id: string
  name: string
  date: string
  time: string
  venue: string
  price: number
  category: "music" | "academic" | "social" | "sports"
  description: string
  organizer: string
  capacity: number
  attendees: number
  image: string
  featured?: boolean
  soldOut?: boolean
}

export function TicketsDashboard() {
  const [selectedTicket, setSelectedTicket] = useState<NFTTicket | null>(null)

  const myTickets: NFTTicket[] = [
    {
      id: "1",
      tokenId: 1247,
      eventName: "Campus Music Festival",
      eventDate: "December 20, 2024",
      eventTime: "7:00 PM",
      venue: "Main Auditorium",
      price: 25.0,
      category: "music",
      owned: true,
      verified: true,
      transferable: true,
      qrCode: "QR_CODE_DATA_1247",
      description: "Annual campus music festival featuring local bands and student performers",
      organizer: "Student Activities Board",
      capacity: 500,
      attendees: 487,
      image: "/music-festival-stage.png",
    },
    {
      id: "2",
      tokenId: 892,
      eventName: "Study Group Session",
      eventDate: "December 22, 2024",
      eventTime: "2:00 PM",
      venue: "Library Room 204",
      price: 0,
      category: "academic",
      owned: true,
      verified: true,
      transferable: false,
      qrCode: "QR_CODE_DATA_892",
      description: "Final exam preparation study group for Computer Science students",
      organizer: "CS Department",
      capacity: 20,
      attendees: 18,
      image: "/students-studying-library.jpg",
    },
  ]

  const availableEvents: Event[] = [
    {
      id: "3",
      name: "Tech Talk: Blockchain 101",
      date: "December 15, 2024",
      time: "6:00 PM",
      venue: "Engineering Building",
      price: 5.0,
      category: "academic",
      description: "Introduction to blockchain technology and its applications",
      organizer: "Tech Club",
      capacity: 100,
      attendees: 67,
      image: "/blockchain-presentation-tech.jpg",
      featured: true,
    },
    {
      id: "4",
      name: "Coffee & Code Meetup",
      date: "December 18, 2024",
      time: "4:00 PM",
      venue: "Student Center Cafe",
      price: 0,
      category: "social",
      description: "Casual coding meetup with free coffee and networking",
      organizer: "Programming Club",
      capacity: 30,
      attendees: 22,
      image: "/coffee-coding-laptop-students.jpg",
    },
    {
      id: "5",
      name: "Basketball Championship",
      date: "December 25, 2024",
      time: "3:00 PM",
      venue: "Sports Complex",
      price: 15.0,
      category: "sports",
      description: "Inter-college basketball championship finals",
      organizer: "Athletics Department",
      capacity: 1000,
      attendees: 950,
      image: "/basketball-arena.png",
      soldOut: true,
    },
    {
      id: "6",
      name: "Gaming Tournament",
      date: "December 30, 2024",
      time: "1:00 PM",
      venue: "Computer Lab",
      price: 10.0,
      category: "social",
      description: "Esports tournament with prizes for winners",
      organizer: "Gaming Society",
      capacity: 64,
      attendees: 45,
      image: "/gaming-tournament-esports.jpg",
    },
  ]

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "music":
        return <Music className="w-4 h-4" />
      case "academic":
        return <GraduationCap className="w-4 h-4" />
      case "social":
        return <Coffee className="w-4 h-4" />
      case "sports":
        return <Gamepad2 className="w-4 h-4" />
      default:
        return <Calendar className="w-4 h-4" />
    }
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "music":
        return "bg-purple-100 text-purple-700"
      case "academic":
        return "bg-blue-100 text-blue-700"
      case "social":
        return "bg-green-100 text-green-700"
      case "sports":
        return "bg-orange-100 text-orange-700"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  const handleBuyTicket = async (eventId: string) => {
    const event = availableEvents.find(e => e.id === eventId)
    if (!event) return

    if (event.soldOut) {
      alert("This event is sold out!")
      return
    }

    if (event.price > 0) {
      const confirmed = confirm(`Buy ticket for ${event.name} for ${event.price} SHM?`)
      if (!confirmed) return
    }

    try {
      // In a real implementation, this would mint an NFT on the blockchain
      // For now, we'll simulate it with localStorage
      const newTicket: NFTTicket = {
        id: Date.now().toString(),
        tokenId: Math.floor(Math.random() * 10000),
        eventName: event.name,
        eventDate: event.date,
        eventTime: event.time,
        venue: event.venue,
        price: event.price,
        category: event.category,
        owned: true,
        verified: true,
        transferable: event.category !== "academic", // Academic events are non-transferable
        qrCode: `QR_CODE_DATA_${Date.now()}`,
        description: event.description,
        organizer: event.organizer,
        capacity: event.capacity,
        attendees: event.attendees + 1,
        image: event.image
      }

      // Save to localStorage
      const savedTickets = JSON.parse(localStorage.getItem('karmapay_tickets') || '[]')
      savedTickets.unshift(newTicket)
      localStorage.setItem('karmapay_tickets', JSON.stringify(savedTickets))

      alert(`Successfully purchased ticket for ${event.name}! Your NFT ticket has been added to your wallet.`)
    } catch (error) {
      console.error("Error buying ticket:", error)
      alert("Failed to purchase ticket. Please try again.")
    }
  }

  const handleTransferTicket = (ticketId: string) => {
    const ticket = myTickets.find(t => t.id === ticketId)
    if (!ticket) return

    if (!ticket.transferable) {
      alert("This ticket is non-transferable!")
      return
    }

    const recipientAddress = prompt("Enter recipient wallet address:")
    if (!recipientAddress) return

    if (recipientAddress.length !== 42 || !recipientAddress.startsWith('0x')) {
      alert("Please enter a valid Ethereum address!")
      return
    }

    const confirmed = confirm(`Transfer ticket for ${ticket.eventName} to ${recipientAddress.slice(0, 10)}...?`)
    if (!confirmed) return

    try {
      // In a real implementation, this would be a blockchain transaction
      // For now, we'll simulate it
      alert(`Ticket transfer initiated! The ticket for ${ticket.eventName} will be transferred to the recipient.`)
    } catch (error) {
      console.error("Error transferring ticket:", error)
      alert("Failed to transfer ticket. Please try again.")
    }
  }

  const handleVerifyTicket = (ticketId: string) => {
    const ticket = myTickets.find(t => t.id === ticketId)
    if (!ticket) return

    // In a real implementation, this would verify the NFT on the blockchain
    const verificationResult = {
      valid: true,
      tokenId: ticket.tokenId,
      owner: "0x742d35Cc6634C0532925a3b8D4C9db96590b5b8c", // Mock wallet address
      contractAddress: "0x1234567890abcdef1234567890abcdef12345678", // Mock contract
      blockNumber: 12345678,
      transactionHash: "0xabcdef1234567890abcdef1234567890abcdef12"
    }

    const verificationWindow = window.open('', '_blank', 'width=600,height=400')
    if (verificationWindow) {
      verificationWindow.document.write(`
        <html>
          <head><title>Ticket Verification</title></head>
          <body style="font-family: Arial, sans-serif; padding: 20px;">
            <h2>🎫 Ticket Verification</h2>
            <div style="background: #f0f8ff; padding: 15px; border-radius: 8px; margin: 10px 0;">
              <h3>${ticket.eventName}</h3>
              <p><strong>Date:</strong> ${ticket.eventDate} at ${ticket.eventTime}</p>
              <p><strong>Venue:</strong> ${ticket.venue}</p>
              <p><strong>Token ID:</strong> #${ticket.tokenId}</p>
            </div>
            <div style="background: #e8f5e8; padding: 15px; border-radius: 8px; margin: 10px 0;">
              <h3>✅ Verification Status: VALID</h3>
              <p><strong>Owner:</strong> ${verificationResult.owner}</p>
              <p><strong>Contract:</strong> ${verificationResult.contractAddress}</p>
              <p><strong>Block:</strong> ${verificationResult.blockNumber}</p>
            </div>
            <p style="color: #666; font-size: 12px;">
              Verified on Shardeum Unstablenet • ${new Date().toLocaleString()}
            </p>
          </body>
        </html>
      `)
    }
  }

  return (
    <div className="space-y-6">
      <Tabs defaultValue="my-tickets" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="my-tickets">My Tickets</TabsTrigger>
          <TabsTrigger value="events">Available Events</TabsTrigger>
        </TabsList>

        {/* My Tickets Tab */}
        <TabsContent value="my-tickets" className="space-y-6 mt-6">
          {myTickets.length === 0 ? (
            <Card>
              <CardContent className="text-center py-12">
                <Ticket className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No Tickets Yet</h3>
                <p className="text-muted-foreground mb-4">Purchase your first NFT ticket to get started</p>
                <Button onClick={() => {
                  // Switch to events tab
                  const eventsTab = document.querySelector('[value="events"]') as HTMLElement
                  if (eventsTab) eventsTab.click()
                }}>Browse Events</Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-6">
              {myTickets.map((ticket) => (
                <Card key={ticket.id} className="overflow-hidden">
                  <div className="flex">
                    <div className="w-1/3">
                      <img
                        src={ticket.image || "/placeholder.svg"}
                        alt={ticket.eventName}
                        className="w-full h-full object-cover"
                        style={{ aspectRatio: "3/2" }}
                      />
                    </div>
                    <div className="flex-1 p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <h3 className="text-xl font-bold">{ticket.eventName}</h3>
                            {ticket.verified && (
                              <Badge className="bg-green-500 text-white">
                                <QrCode className="w-3 h-3 mr-1" />
                                Verified
                              </Badge>
                            )}
                          </div>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                            <div className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              {ticket.eventDate}
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              {ticket.eventTime}
                            </div>
                            <div className="flex items-center gap-1">
                              <MapPin className="w-4 h-4" />
                              {ticket.venue}
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge className={getCategoryColor(ticket.category)}>
                              {getCategoryIcon(ticket.category)}
                              <span className="ml-1 capitalize">{ticket.category}</span>
                            </Badge>
                            <span className="text-sm text-muted-foreground">NFT #{ticket.tokenId}</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-primary">
                            {ticket.price === 0 ? "Free" : `${ticket.price.toFixed(2)} SHM`}
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button size="sm" onClick={() => setSelectedTicket(ticket)}>
                              <QrCode className="w-4 h-4 mr-2" />
                              Show QR
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-md">
                            <DialogHeader>
                              <DialogTitle>Event Entry QR Code</DialogTitle>
                            </DialogHeader>
                            <div className="text-center space-y-4">
                              <div className="w-48 h-48 bg-gray-100 rounded-lg flex items-center justify-center mx-auto">
                                <QrCode className="w-24 h-24 text-gray-400" />
                              </div>
                              <div>
                                <h3 className="font-semibold">{ticket.eventName}</h3>
                                <p className="text-sm text-muted-foreground">
                                  {ticket.eventDate} • {ticket.eventTime}
                                </p>
                                <p className="text-xs text-muted-foreground mt-2">NFT Token ID: {ticket.tokenId}</p>
                              </div>
                              <div className="flex gap-2">
                                <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                                  <Download className="w-4 h-4 mr-2" />
                                  Save
                                </Button>
                                <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                                  <Share className="w-4 h-4 mr-2" />
                                  Share
                                </Button>
                              </div>
                            </div>
                          </DialogContent>
                        </Dialog>

                        {ticket.transferable && (
                          <Button variant="outline" size="sm" onClick={() => handleTransferTicket(ticket.id)}>
                            Transfer
                          </Button>
                        )}

                        <Button variant="outline" size="sm" onClick={() => handleVerifyTicket(ticket.id)}>
                          <ExternalLink className="w-4 h-4 mr-2" />
                          View on Chain
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        {/* Available Events Tab */}
        <TabsContent value="events" className="space-y-6 mt-6">
          {/* Featured Events */}
          <div>
            <h2 className="text-lg font-semibold mb-4">Featured Events</h2>
            <div className="grid gap-4">
              {availableEvents
                .filter((event) => event.featured)
                .map((event) => (
                  <Card key={event.id} className="overflow-hidden border-2 border-accent/20">
                    <div className="flex">
                      <div className="w-1/3">
                        <img
                          src={event.image || "/placeholder.svg"}
                          alt={event.name}
                          className="w-full h-full object-cover"
                          style={{ aspectRatio: "3/2" }}
                        />
                      </div>
                      <div className="flex-1 p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <div className="flex items-center gap-2 mb-2">
                              <h3 className="text-xl font-bold">{event.name}</h3>
                              <Badge className="bg-accent text-accent-foreground">Featured</Badge>
                            </div>
                            <p className="text-sm text-muted-foreground mb-3">{event.description}</p>
                            <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                              <div className="flex items-center gap-1">
                                <Calendar className="w-4 h-4" />
                                {event.date}
                              </div>
                              <div className="flex items-center gap-1">
                                <Clock className="w-4 h-4" />
                                {event.time}
                              </div>
                              <div className="flex items-center gap-1">
                                <MapPin className="w-4 h-4" />
                                {event.venue}
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <Badge className={getCategoryColor(event.category)}>
                                {getCategoryIcon(event.category)}
                                <span className="ml-1 capitalize">{event.category}</span>
                              </Badge>
                              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                                <Users className="w-4 h-4" />
                                {event.attendees}/{event.capacity}
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-2xl font-bold text-primary mb-2">
                              {event.price === 0 ? "Free" : `${event.price.toFixed(2)} SHM`}
                            </p>
                            {event.soldOut ? (
                              <Badge variant="destructive">Sold Out</Badge>
                            ) : (
                              <Button onClick={() => handleBuyTicket(event.id)}>Buy NFT Ticket</Button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
            </div>
          </div>

          {/* All Events */}
          <div>
            <h2 className="text-lg font-semibold mb-4">All Events</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {availableEvents
                .filter((event) => !event.featured)
                .map((event) => (
                  <Card key={event.id} className="overflow-hidden">
                    <div className="aspect-video">
                      <img
                        src={event.image || "/placeholder.svg"}
                        alt={event.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <h3 className="font-semibold mb-1">{event.name}</h3>
                          <p className="text-sm text-muted-foreground mb-2 line-clamp-2">{event.description}</p>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                            <Calendar className="w-3 h-3" />
                            {event.date}
                            <Clock className="w-3 h-3 ml-2" />
                            {event.time}
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge className={getCategoryColor(event.category)} size="sm">
                              {getCategoryIcon(event.category)}
                              <span className="ml-1 capitalize">{event.category}</span>
                            </Badge>
                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                              <Users className="w-3 h-3" />
                              {event.attendees}/{event.capacity}
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <p className="font-bold text-primary">
                          {event.price === 0 ? "Free" : `${event.price.toFixed(2)} SHM`}
                        </p>
                        {event.soldOut ? (
                          <Badge variant="destructive">Sold Out</Badge>
                        ) : (
                          <Button size="sm" onClick={() => handleBuyTicket(event.id)}>
                            Buy Ticket
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
