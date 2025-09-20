"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { 
  Users, 
  Plus, 
  Search, 
  MapPin, 
  Clock, 
  BookOpen, 
  Video, 
  MessageCircle,
  DollarSign,
  Star,
  Calendar,
  UserPlus,
  Mic,
  MicOff,
  Camera,
  CameraOff
} from "lucide-react"

interface StudyGroup {
  id: string
  name: string
  subject: string
  description: string
  location: string
  time: string
  maxMembers: number
  currentMembers: number
  members: Array<{
    id: string
    name: string
    avatar?: string
    isOnline: boolean
  }>
  cost: number
  rating: number
  isLive: boolean
  tags: string[]
}

const mockStudyGroups: StudyGroup[] = [
  {
    id: "1",
    name: "Advanced Calculus Study Group",
    subject: "Mathematics",
    description: "Working through calculus problems and preparing for finals",
    location: "Library Room 205",
    time: "Today, 2:00 PM",
    maxMembers: 8,
    currentMembers: 5,
    members: [
      { id: "1", name: "Alex Chen", isOnline: true },
      { id: "2", name: "Sarah Kim", isOnline: true },
      { id: "3", name: "Mike Rodriguez", isOnline: false },
      { id: "4", name: "Emma Wilson", isOnline: true },
      { id: "5", name: "David Park", isOnline: true }
    ],
    cost: 5,
    rating: 4.8,
    isLive: true,
    tags: ["Math", "Calculus", "Study", "Group"]
  },
  {
    id: "2",
    name: "Computer Science Project Collaboration",
    subject: "Computer Science",
    description: "Building a web application together for our final project",
    location: "Computer Lab 3",
    time: "Tomorrow, 10:00 AM",
    maxMembers: 6,
    currentMembers: 3,
    members: [
      { id: "1", name: "Alex Chen", isOnline: true },
      { id: "2", name: "Sarah Kim", isOnline: false },
      { id: "3", name: "Mike Rodriguez", isOnline: true }
    ],
    cost: 0,
    rating: 4.9,
    isLive: false,
    tags: ["Programming", "Web Dev", "Project", "Collaboration"]
  },
  {
    id: "3",
    name: "Business Case Study Analysis",
    subject: "Business",
    description: "Analyzing real-world business cases and discussing strategies",
    location: "Business School Room 101",
    time: "Friday, 3:00 PM",
    maxMembers: 10,
    currentMembers: 7,
    members: [
      { id: "1", name: "Alex Chen", isOnline: false },
      { id: "2", name: "Sarah Kim", isOnline: true },
      { id: "3", name: "Mike Rodriguez", isOnline: false },
      { id: "4", name: "Emma Wilson", isOnline: true },
      { id: "5", name: "David Park", isOnline: false },
      { id: "6", name: "Lisa Zhang", isOnline: true },
      { id: "7", name: "John Smith", isOnline: true }
    ],
    cost: 3,
    rating: 4.7,
    isLive: false,
    tags: ["Business", "Case Study", "Analysis", "Strategy"]
  }
]

export function StudyGroups() {
  const [groups, setGroups] = useState<StudyGroup[]>(mockStudyGroups)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedSubject, setSelectedSubject] = useState("all")
  const [isCreatingGroup, setIsCreatingGroup] = useState(false)
  const [isInCall, setIsInCall] = useState(false)
  const [activeGroup, setActiveGroup] = useState<StudyGroup | null>(null)

  const subjects = ["all", "Mathematics", "Computer Science", "Business", "Physics", "Chemistry", "Biology"]

  const filteredGroups = groups.filter(group => {
    const matchesSearch = group.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         group.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         group.subject.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesSubject = selectedSubject === "all" || group.subject === selectedSubject
    return matchesSearch && matchesSubject
  })

  const handleJoinGroup = (groupId: string) => {
    setGroups(prev => prev.map(group => {
      if (group.id === groupId && group.currentMembers < group.maxMembers) {
        return {
          ...group,
          currentMembers: group.currentMembers + 1,
          members: [...group.members, {
            id: Date.now().toString(),
            name: "You",
            isOnline: true
          }]
        }
      }
      return group
    }))
  }

  const handleStartCall = (group: StudyGroup) => {
    setActiveGroup(group)
    setIsInCall(true)
  }

  const handleEndCall = () => {
    setIsInCall(false)
    setActiveGroup(null)
  }

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map(n => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Study Groups</h2>
          <p className="text-gray-600">Join collaborative study sessions and earn karma</p>
        </div>
        <Dialog open={isCreatingGroup} onOpenChange={setIsCreatingGroup}>
          <DialogTrigger asChild>
            <Button className="bg-blue-500 hover:bg-blue-600">
              <Plus className="w-4 h-4 mr-2" />
              Create Group
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Create Study Group</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Group Name</label>
                <Input placeholder="Enter group name" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Subject</label>
                <select className="w-full p-2 border border-gray-300 rounded-md">
                  <option>Mathematics</option>
                  <option>Computer Science</option>
                  <option>Business</option>
                  <option>Physics</option>
                  <option>Chemistry</option>
                  <option>Biology</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Description</label>
                <textarea 
                  className="w-full p-2 border border-gray-300 rounded-md"
                  rows={3}
                  placeholder="Describe your study group"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Location</label>
                <Input placeholder="e.g., Library Room 205" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Time</label>
                <Input placeholder="e.g., Today, 2:00 PM" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Cost (SHM)</label>
                <Input type="number" placeholder="0" />
              </div>
              <Button className="w-full">Create Group</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search study groups..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2 overflow-x-auto">
              {subjects.map(subject => (
                <Button
                  key={subject}
                  variant={selectedSubject === subject ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedSubject(subject)}
                >
                  {subject === "all" ? "All Subjects" : subject}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Live Call Overlay */}
      {isInCall && activeGroup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <Card className="w-full max-w-2xl">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Video className="w-5 h-5 text-green-500" />
                    {activeGroup.name}
                  </CardTitle>
                  <CardDescription>{activeGroup.description}</CardDescription>
                </div>
                <Button variant="outline" onClick={handleEndCall}>
                  End Call
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {activeGroup.members.map((member, index) => (
                    <div key={member.id} className="text-center">
                      <Avatar className="w-16 h-16 mx-auto mb-2">
                        <AvatarImage src={member.avatar} />
                        <AvatarFallback>
                          {getInitials(member.name)}
                        </AvatarFallback>
                      </Avatar>
                      <p className="text-sm font-medium">{member.name}</p>
                      <div className="flex items-center justify-center gap-1">
                        <div className={`w-2 h-2 rounded-full ${member.isOnline ? 'bg-green-500' : 'bg-gray-400'}`} />
                        <span className="text-xs text-gray-500">
                          {member.isOnline ? 'Online' : 'Offline'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex justify-center gap-4">
                  <Button variant="outline" size="sm">
                    <Mic className="w-4 h-4 mr-2" />
                    Mute
                  </Button>
                  <Button variant="outline" size="sm">
                    <Camera className="w-4 h-4 mr-2" />
                    Camera
                  </Button>
                  <Button variant="outline" size="sm">
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Chat
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Study Groups Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredGroups.map((group) => (
          <Card key={group.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-lg">{group.name}</CardTitle>
                  <CardDescription className="mt-1">{group.description}</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  {group.isLive && (
                    <Badge className="bg-red-500 text-white">
                      <div className="w-2 h-2 bg-white rounded-full mr-1 animate-pulse" />
                      Live
                    </Badge>
                  )}
                  <Badge variant="outline">
                    {group.subject}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <MapPin className="w-4 h-4" />
                  <span>{group.location}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Clock className="w-4 h-4" />
                  <span>{group.time}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Users className="w-4 h-4" />
                  <span>{group.currentMembers}/{group.maxMembers} members</span>
                </div>
                {group.cost > 0 && (
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <DollarSign className="w-4 h-4" />
                    <span>{group.cost} SHM per session</span>
                  </div>
                )}
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Star className="w-4 h-4 text-yellow-500" />
                  <span>{group.rating}/5.0</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-1">
                {group.tags.map((tag) => (
                  <Badge key={tag} variant="outline" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {group.members.slice(0, 3).map((member) => (
                    <Avatar key={member.id} className="w-8 h-8 border-2 border-white">
                      <AvatarImage src={member.avatar} />
                      <AvatarFallback className="text-xs">
                        {getInitials(member.name)}
                      </AvatarFallback>
                    </Avatar>
                  ))}
                  {group.members.length > 3 && (
                    <div className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center">
                      <span className="text-xs font-medium">+{group.members.length - 3}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex gap-2">
                <Button
                  onClick={() => handleJoinGroup(group.id)}
                  disabled={group.currentMembers >= group.maxMembers}
                  className="flex-1"
                >
                  <UserPlus className="w-4 h-4 mr-2" />
                  {group.currentMembers >= group.maxMembers ? 'Full' : 'Join'}
                </Button>
                {group.isLive && (
                  <Button
                    variant="outline"
                    onClick={() => handleStartCall(group)}
                  >
                    <Video className="w-4 h-4 mr-2" />
                    Join Call
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
