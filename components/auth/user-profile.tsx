"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { User, Mail, MapPin, GraduationCap, Calendar, Edit3, Save, X, LogOut } from "lucide-react"
import { useWeb3 } from "@/contexts/web3-context"

interface UserProfileProps {
  onLogout: () => void
}

interface UserData {
  email?: string
  username: string
  address?: string
  loginMethod: string
  loginTime: string
  profile?: {
    fullName?: string
    campus?: string
    major?: string
    year?: string
    bio?: string
    avatar?: string
  }
}

export function UserProfile({ onLogout }: UserProfileProps) {
  const [user, setUser] = useState<UserData | null>(null)
  const [isEditing, setIsEditing] = useState(false)
  const [editData, setEditData] = useState({
    fullName: "",
    campus: "",
    major: "",
    year: "",
    bio: ""
  })
  const { account, isConnected, disconnectWallet } = useWeb3()

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (userData) {
      const parsed = JSON.parse(userData)
      setUser(parsed)
      setEditData({
        fullName: parsed.profile?.fullName || "",
        campus: parsed.profile?.campus || "",
        major: parsed.profile?.major || "",
        year: parsed.profile?.year || "",
        bio: parsed.profile?.bio || ""
      })
    }
  }, [])

  const handleSaveProfile = () => {
    if (!user) return

    const updatedUser = {
      ...user,
      profile: {
        ...user.profile,
        ...editData
      }
    }

    localStorage.setItem("user", JSON.stringify(updatedUser))
    setUser(updatedUser)
    setIsEditing(false)
  }

  const handleLogout = () => {
    localStorage.removeItem("user")
    if (isConnected) {
      disconnectWallet()
    }
    onLogout()
  }

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map(n => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2)
  }

  const getLoginMethodColor = (method: string) => {
    switch (method) {
      case "metamask": return "bg-orange-100 text-orange-800"
      case "email": return "bg-blue-100 text-blue-800"
      case "google": return "bg-red-100 text-red-800"
      case "github": return "bg-gray-100 text-gray-800"
      case "demo": return "bg-green-100 text-green-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  if (!user) return null

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="flex items-center space-x-4">
              <Avatar className="w-16 h-16">
                <AvatarImage src={user.profile?.avatar} />
                <AvatarFallback className="text-lg font-semibold">
                  {getInitials(user.profile?.fullName || user.username)}
                </AvatarFallback>
              </Avatar>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  {user.profile?.fullName || user.username}
                </h2>
                <p className="text-gray-600">{user.email || user.address}</p>
                <div className="flex items-center gap-2 mt-2">
                  <Badge className={getLoginMethodColor(user.loginMethod)}>
                    {user.loginMethod.charAt(0).toUpperCase() + user.loginMethod.slice(1)}
                  </Badge>
                  {isConnected && (
                    <Badge variant="outline" className="text-green-600 border-green-600">
                      Wallet Connected
                    </Badge>
                  )}
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" size="sm">
                    <Edit3 className="w-4 h-4 mr-2" />
                    Edit Profile
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle>Edit Profile</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="fullName">Full Name</Label>
                      <Input
                        id="fullName"
                        value={editData.fullName}
                        onChange={(e) => setEditData(prev => ({ ...prev, fullName: e.target.value }))}
                        placeholder="Enter your full name"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="campus">Campus</Label>
                      <Input
                        id="campus"
                        value={editData.campus}
                        onChange={(e) => setEditData(prev => ({ ...prev, campus: e.target.value }))}
                        placeholder="e.g., MIT, Stanford, UC Berkeley"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="major">Major</Label>
                      <Input
                        id="major"
                        value={editData.major}
                        onChange={(e) => setEditData(prev => ({ ...prev, major: e.target.value }))}
                        placeholder="e.g., Computer Science, Business"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="year">Academic Year</Label>
                      <Input
                        id="year"
                        value={editData.year}
                        onChange={(e) => setEditData(prev => ({ ...prev, year: e.target.value }))}
                        placeholder="e.g., Freshman, Sophomore, Junior, Senior"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="bio">Bio</Label>
                      <Input
                        id="bio"
                        value={editData.bio}
                        onChange={(e) => setEditData(prev => ({ ...prev, bio: e.target.value }))}
                        placeholder="Tell us about yourself"
                      />
                    </div>
                    <div className="flex gap-2 pt-4">
                      <Button onClick={handleSaveProfile} className="flex-1">
                        <Save className="w-4 h-4 mr-2" />
                        Save Changes
                      </Button>
                      <Button variant="outline" onClick={() => setIsEditing(false)}>
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Profile Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="w-5 h-5" />
              Personal Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-gray-400" />
              <div>
                <p className="text-sm text-gray-500">Email</p>
                <p className="font-medium">{user.email || "Not provided"}</p>
              </div>
            </div>
            {user.address && (
              <div className="flex items-center gap-3">
                <User className="w-4 h-4 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-500">Wallet Address</p>
                  <p className="font-medium font-mono text-sm">
                    {user.address.slice(0, 6)}...{user.address.slice(-4)}
                  </p>
                </div>
              </div>
            )}
            {user.profile?.campus && (
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-500">Campus</p>
                  <p className="font-medium">{user.profile.campus}</p>
                </div>
              </div>
            )}
            {user.profile?.major && (
              <div className="flex items-center gap-3">
                <GraduationCap className="w-4 h-4 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-500">Major</p>
                  <p className="font-medium">{user.profile.major}</p>
                </div>
              </div>
            )}
            {user.profile?.year && (
              <div className="flex items-center gap-3">
                <Calendar className="w-4 h-4 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-500">Academic Year</p>
                  <p className="font-medium">{user.profile.year}</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              Account Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3">
              <User className="w-4 h-4 text-gray-400" />
              <div>
                <p className="text-sm text-gray-500">Username</p>
                <p className="font-medium">{user.username}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Calendar className="w-4 h-4 text-gray-400" />
              <div>
                <p className="text-sm text-gray-500">Member Since</p>
                <p className="font-medium">
                  {new Date(user.loginTime).toLocaleDateString()}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <User className="w-4 h-4 text-gray-400" />
              <div>
                <p className="text-sm text-gray-500">Login Method</p>
                <Badge className={getLoginMethodColor(user.loginMethod)}>
                  {user.loginMethod.charAt(0).toUpperCase() + user.loginMethod.slice(1)}
                </Badge>
              </div>
            </div>
            {user.profile?.bio && (
              <div className="pt-2">
                <p className="text-sm text-gray-500 mb-2">Bio</p>
                <p className="text-sm text-gray-700">{user.profile.bio}</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

