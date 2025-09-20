"use client"

import { useState, useRef, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  QrCode,
  Camera,
  Wallet,
  Copy,
  Download,
  Share,
  CheckCircle,
  AlertCircle,
  Zap,
  ArrowUpRight,
} from "lucide-react"

interface QRPaymentData {
  address: string
  amount?: number
  description?: string
  merchantName?: string
  merchantId?: string
}

interface PaymentRequest {
  id: string
  amount: number
  description: string
  recipientAddress: string
  recipientName: string
  timestamp: string
  status: "pending" | "completed" | "failed"
}

export function QRScanner() {
  const [isScanning, setIsScanning] = useState(false)
  const [scannedData, setScannedData] = useState<QRPaymentData | null>(null)
  const [paymentAmount, setPaymentAmount] = useState("")
  const [karmaAmount, setKarmaAmount] = useState(0)
  const [paymentNote, setPaymentNote] = useState("")
  const [myQRCode, setMyQRCode] = useState("")
  const [requestAmount, setRequestAmount] = useState("")
  const [requestDescription, setRequestDescription] = useState("")
  const [qrPayments, setQrPayments] = useState<PaymentRequest[]>([])
  const videoRef = useRef<HTMLVideoElement>(null)

  const walletAddress = "0x742d35Cc6634C0532925a3b8D4C9db96590b5b8c"

  // Load QR payment history
  useEffect(() => {
    const savedPayments = JSON.parse(localStorage.getItem('karmapay_qr_payments') || '[]')
    setQrPayments(savedPayments)
  }, [])

  // Mock recent QR payments
  const recentQRPayments: PaymentRequest[] = [
    {
      id: "1",
      amount: 25.0,
      description: "Coffee Shop Payment",
      recipientAddress: "0x123...abc",
      recipientName: "Campus Coffee",
      timestamp: "2 min ago",
      status: "completed",
    },
    {
      id: "2",
      amount: 12.5,
      description: "Lunch at Food Court",
      recipientAddress: "0x456...def",
      recipientName: "Student Dining",
      timestamp: "1 hour ago",
      status: "completed",
    },
    {
      id: "3",
      amount: 5.0,
      description: "Library Printing",
      recipientAddress: "0x789...ghi",
      recipientName: "Library Services",
      timestamp: "3 hours ago",
      status: "pending",
    },
  ]

  const startScanning = async () => {
    setIsScanning(true)
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } })
      if (videoRef.current) {
        videoRef.current.srcObject = stream
      }
      // Mock QR code detection after 3 seconds
      setTimeout(() => {
        const mockQRData: QRPaymentData = {
          address: "0x987654321abcdef",
          amount: 15.5,
          description: "Coffee Shop Payment",
          merchantName: "Campus Coffee",
          merchantId: "MERCHANT_001",
        }
        setScannedData(mockQRData)
        setPaymentAmount(mockQRData.amount?.toString() || "")
        setIsScanning(false)
        // Stop camera
        const tracks = stream.getTracks()
        tracks.forEach((track) => track.stop())
      }, 3000)
    } catch (error) {
      console.error("Error accessing camera:", error)
      setIsScanning(false)
    }
  }

  const stopScanning = () => {
    setIsScanning(false)
    if (videoRef.current?.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream
      const tracks = stream.getTracks()
      tracks.forEach((track) => track.stop())
    }
  }

  const handlePayment = async () => {
    if (!scannedData || !paymentAmount) {
      alert("Please enter payment amount!")
      return
    }

    const amount = parseFloat(paymentAmount)
    if (isNaN(amount) || amount <= 0) {
      alert("Please enter a valid amount!")
      return
    }

    try {
      // In a real implementation, this would process the payment on the blockchain
      const paymentData = {
        id: Date.now().toString(),
        amount: amount,
        description: scannedData.description || "QR Payment",
        recipientAddress: scannedData.address,
        recipientName: scannedData.merchantName || "Merchant",
        timestamp: new Date().toISOString(),
        status: "completed",
        karmaAmount: karmaAmount,
        note: paymentNote
      }

      // Save to localStorage
      const savedPayments = JSON.parse(localStorage.getItem('karmapay_qr_payments') || '[]')
      savedPayments.unshift(paymentData)
      localStorage.setItem('karmapay_qr_payments', JSON.stringify(savedPayments))
      
      // Update state
      setQrPayments(savedPayments)

      alert(`Payment of ${amount} SHM sent successfully to ${scannedData.merchantName || 'merchant'}!`)
      
      // Reset form
      setScannedData(null)
      setPaymentAmount("")
      setKarmaAmount(0)
      setPaymentNote("")
    } catch (error) {
      console.error("Error processing payment:", error)
      alert("Failed to process payment. Please try again.")
    }
  }

  const generateMyQR = () => {
    if (!requestAmount && !requestDescription) {
      alert("Please enter at least an amount or description!")
      return
    }

    const qrData = {
      address: walletAddress,
      amount: requestAmount ? Number.parseFloat(requestAmount) : undefined,
      description: requestDescription,
      timestamp: new Date().toISOString(),
      type: "payment_request"
    }
    
    const qrString = JSON.stringify(qrData)
    setMyQRCode(qrString)
    
    // Save QR data for sharing
    localStorage.setItem('karmapay_generated_qr', qrString)
    
    alert("QR code generated successfully! Share it to receive payments.")
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  const saveQRCode = () => {
    if (!myQRCode) return
    
    // Create a download link for the QR code data
    const blob = new Blob([myQRCode], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `karmapay-qr-${Date.now()}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
    
    alert("QR code data saved successfully!")
  }

  const shareQRCode = async () => {
    if (!myQRCode) return
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'KarmaPay QR Code',
          text: 'Scan this QR code to send me a payment',
          url: myQRCode
        })
      } catch (error) {
        console.error('Error sharing:', error)
        // Fallback to copying to clipboard
        copyToClipboard(myQRCode)
        alert("QR code data copied to clipboard!")
      }
    } else {
      // Fallback for browsers that don't support Web Share API
      copyToClipboard(myQRCode)
      alert("QR code data copied to clipboard!")
    }
  }

  const copyQRCode = () => {
    if (!myQRCode) return
    copyToClipboard(myQRCode)
    alert("QR code data copied to clipboard!")
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="w-4 h-4 text-green-500" />
      case "pending":
        return <Zap className="w-4 h-4 text-yellow-500" />
      case "failed":
        return <AlertCircle className="w-4 h-4 text-red-500" />
      default:
        return null
    }
  }

  return (
    <div className="space-y-6">
      <Tabs defaultValue="scan" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="scan">Scan QR</TabsTrigger>
          <TabsTrigger value="generate">My QR</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
        </TabsList>

        {/* Scan QR Tab */}
        <TabsContent value="scan" className="space-y-6 mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <QrCode className="w-5 h-5" />
                Scan to Pay
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {!isScanning && !scannedData && (
                <div className="text-center py-8">
                  <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Camera className="w-12 h-12 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">Ready to Scan</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Point your camera at a merchant's QR code to make a payment
                  </p>
                  <Button onClick={startScanning} className="w-full">
                    <Camera className="w-4 h-4 mr-2" />
                    Start Camera
                  </Button>
                </div>
              )}

              {isScanning && (
                <div className="space-y-4">
                  <div className="relative aspect-square bg-black rounded-lg overflow-hidden">
                    <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-48 h-48 border-2 border-white rounded-lg"></div>
                    </div>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground mb-4">Position QR code within the frame</p>
                    <Button variant="outline" onClick={stopScanning}>
                      Cancel Scan
                    </Button>
                  </div>
                </div>
              )}

              {scannedData && (
                <div className="space-y-4">
                  <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      <h3 className="font-semibold text-green-800">QR Code Detected</h3>
                    </div>
                    <div className="space-y-2 text-sm">
                      <p>
                        <span className="font-medium">Merchant:</span> {scannedData.merchantName || "Unknown"}
                      </p>
                      <p>
                        <span className="font-medium">Address:</span> {scannedData.address.slice(0, 20)}...
                      </p>
                      {scannedData.description && (
                        <p>
                          <span className="font-medium">Description:</span> {scannedData.description}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="payment-amount">Amount (SHM)</Label>
                      <Input
                        id="payment-amount"
                        type="number"
                        placeholder="0.00"
                        value={paymentAmount}
                        onChange={(e) => setPaymentAmount(e.target.value)}
                      />
                    </div>

                    <div>
                      <Label htmlFor="karma-amount">Send Karma Points (Optional)</Label>
                      <Input
                        id="karma-amount"
                        type="number"
                        placeholder="0"
                        max="5"
                        value={karmaAmount}
                        onChange={(e) => setKarmaAmount(Number(e.target.value))}
                      />
                      <p className="text-xs text-muted-foreground mt-1">Reward good service (max 5 points)</p>
                    </div>

                    <div>
                      <Label htmlFor="payment-note">Note (Optional)</Label>
                      <Input
                        id="payment-note"
                        placeholder="Add a note..."
                        value={paymentNote}
                        onChange={(e) => setPaymentNote(e.target.value)}
                      />
                    </div>

                    <div className="flex justify-between text-sm p-3 bg-muted rounded-lg">
                      <span>Network Fee:</span>
                      <span>~0.001 SHM</span>
                    </div>

                    <div className="flex gap-3">
                      <Button variant="outline" onClick={() => setScannedData(null)} className="flex-1">
                        Cancel
                      </Button>
                      <Button onClick={handlePayment} className="flex-1">
                        <ArrowUpRight className="w-4 h-4 mr-2" />
                        Pay {paymentAmount} SHM
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Generate QR Tab */}
        <TabsContent value="generate" className="space-y-6 mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <QrCode className="w-5 h-5" />
                My Payment QR Code
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div>
                  <Label htmlFor="request-amount">Request Amount (Optional)</Label>
                  <Input
                    id="request-amount"
                    type="number"
                    placeholder="0.00"
                    value={requestAmount}
                    onChange={(e) => setRequestAmount(e.target.value)}
                  />
                </div>

                <div>
                  <Label htmlFor="request-description">Description (Optional)</Label>
                  <Input
                    id="request-description"
                    placeholder="What is this payment for?"
                    value={requestDescription}
                    onChange={(e) => setRequestDescription(e.target.value)}
                  />
                </div>

                <Button onClick={generateMyQR} className="w-full">
                  Generate QR Code
                </Button>
              </div>

              {myQRCode && (
                <div className="space-y-4">
                  <div className="text-center">
                    <div className="w-48 h-48 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <QrCode className="w-24 h-24 text-gray-400" />
                    </div>
                    <p className="text-sm text-muted-foreground mb-4">Share this QR code to receive payments</p>
                  </div>

                  <div className="p-3 bg-muted rounded-lg">
                    <p className="text-xs text-muted-foreground mb-1">Wallet Address:</p>
                    <div className="flex items-center justify-between">
                      <code className="text-sm font-mono">{walletAddress.slice(0, 25)}...</code>
                      <Button variant="ghost" size="sm" onClick={() => copyToClipboard(walletAddress)}>
                        <Copy className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1 bg-transparent" onClick={saveQRCode}>
                      <Download className="w-4 h-4 mr-2" />
                      Save
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1 bg-transparent" onClick={shareQRCode}>
                      <Share className="w-4 h-4 mr-2" />
                      Share
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1 bg-transparent" onClick={copyQRCode}>
                      <Copy className="w-4 h-4 mr-2" />
                      Copy
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* History Tab */}
        <TabsContent value="history" className="space-y-6 mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Wallet className="w-5 h-5" />
                QR Payment History
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {qrPayments.length === 0 ? (
                <div className="text-center py-8">
                  <QrCode className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                  <p className="text-gray-600 mb-2">No QR payments yet</p>
                  <p className="text-sm text-gray-500">Your QR payment history will appear here</p>
                </div>
              ) : (
                qrPayments.map((payment) => (
                <div key={payment.id} className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                      <QrCode className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-medium">{payment.recipientName}</p>
                        {getStatusIcon(payment.status)}
                      </div>
                      <p className="text-sm text-muted-foreground">{payment.description}</p>
                      <p className="text-xs text-muted-foreground">{payment.timestamp}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-red-600">-{payment.amount.toFixed(2)} SHM</p>
                    <Badge
                      variant={
                        payment.status === "completed"
                          ? "default"
                          : payment.status === "pending"
                            ? "secondary"
                            : "destructive"
                      }
                      className="text-xs"
                    >
                      {payment.status}
                    </Badge>
                  </div>
                </div>
                ))
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
