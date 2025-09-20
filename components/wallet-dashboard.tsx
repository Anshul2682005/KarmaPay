"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { useWeb3 } from "@/contexts/web3-context"
import { QRScanner } from "@/components/qr-scanner"
import {
  Wallet,
  QrCode,
  ArrowUpRight,
  ArrowDownLeft,
  TrendingUp,
  Users,
  Copy,
  ExternalLink,
  Clock,
  CheckCircle,
  AlertCircle,
  Plug,
  AlertTriangle,
  RefreshCw,
  X,
  Heart,
} from "lucide-react"

interface Transaction {
  id: string
  type: "sent" | "received"
  amount: number
  address: string
  displayName?: string
  time: string
  status: "completed" | "pending" | "failed"
  txHash: string
  karma?: number
  gasUsed?: number
  timestamp: number
  blockNumber?: number
}

export function WalletDashboard() {
  const {
    account,
    isConnected,
    isConnecting,
    balance,
    chainId,
    error,
    connectWallet,
    disconnectWallet,
    switchToShardeumUnstablenet,
    clearError,
    refreshBalance,
  } = useWeb3()

  const [sendAmount, setSendAmount] = useState("")
  const [recipientAddress, setRecipientAddress] = useState("")
  const [karmaAmount, setKarmaAmount] = useState(0)
  const [isSending, setIsSending] = useState(false)
  const [transactionHash, setTransactionHash] = useState<string | null>(null)
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [isLoadingTransactions, setIsLoadingTransactions] = useState(false)
  const [userKarma, setUserKarma] = useState(0)

  const isOnShardeumUnstablenet = chainId === 8080

  // Load user karma points
  useEffect(() => {
    const loadUserKarma = () => {
      const savedKarma = parseInt(localStorage.getItem('karmapay_user_karma') || '0')
      setUserKarma(savedKarma)
    }
    
    loadUserKarma()
    
    // Listen for storage changes
    const handleStorageChange = () => {
      loadUserKarma()
    }
    
    window.addEventListener('storage', handleStorageChange)
    
    // Check periodically for changes
    const interval = setInterval(loadUserKarma, 1000)
    
    return () => {
      window.removeEventListener('storage', handleStorageChange)
      clearInterval(interval)
    }
  }, [])

  // Calculate karma rewards based on transaction amount
  const calculateKarmaReward = (amount: number) => {
    // Base reward: 1 karma per 1 SHM sent
    // Bonus rewards for larger amounts
    let baseKarma = Math.floor(amount)
    
    // Bonus rewards
    if (amount >= 100) {
      baseKarma += 20 // 20 bonus karma for 100+ SHM
    } else if (amount >= 50) {
      baseKarma += 10 // 10 bonus karma for 50+ SHM
    } else if (amount >= 10) {
      baseKarma += 5 // 5 bonus karma for 10+ SHM
    } else if (amount >= 5) {
      baseKarma += 2 // 2 bonus karma for 5+ SHM
    }
    
    return baseKarma
  }

  // Award karma points to user
  const awardKarmaPoints = (karmaPoints: number, reason: string) => {
    try {
      // Get current karma points from localStorage
      const currentKarma = parseInt(localStorage.getItem('karmapay_user_karma') || '0')
      const newKarmaTotal = currentKarma + karmaPoints
      
      // Update karma points
      localStorage.setItem('karmapay_user_karma', newKarmaTotal.toString())
      
      // Add karma activity
      const karmaActivity = {
        id: Date.now().toString(),
        type: "earned",
        amount: karmaPoints,
        reason: reason,
        time: new Date().toLocaleTimeString(),
        timestamp: Date.now()
      }
      
      const savedActivities = JSON.parse(localStorage.getItem('karmapay_karma_activities') || '[]')
      savedActivities.unshift(karmaActivity)
      localStorage.setItem('karmapay_karma_activities', JSON.stringify(savedActivities.slice(0, 100))) // Keep last 100
      
      return newKarmaTotal
    } catch (error) {
      console.error("Error awarding karma points:", error)
      return 0
    }
  }

  const handleSendPayment = async () => {
    if (!isConnected || !account) {
      alert("Please connect your wallet first!")
      return
    }

    if (!isOnShardeumUnstablenet) {
      alert("Please switch to Shardeum Unstablenet first!")
      return
    }

    // Validate inputs
    if (!recipientAddress || !sendAmount) {
      alert("Please enter recipient address and amount!")
      return
    }

    if (recipientAddress.length !== 42 || !recipientAddress.startsWith('0x')) {
      alert("Please enter a valid Ethereum address!")
      return
    }

    const amount = parseFloat(sendAmount)
    if (isNaN(amount) || amount <= 0) {
      alert("Please enter a valid amount!")
      return
    }

    if (amount > parseFloat(balance)) {
      alert("Insufficient balance!")
      return
    }

    setIsSending(true)
    setTransactionHash(null)

    try {
      // Convert amount to wei (18 decimals)
      const amountInWei = (amount * Math.pow(10, 18)).toString(16)
      
      // Send transaction
      const txHash = await window.ethereum.request({
        method: 'eth_sendTransaction',
        params: [{
          from: account,
          to: recipientAddress,
          value: '0x' + amountInWei,
          gas: '0x5208', // 21000 gas for simple transfer
        }],
      })

      setTransactionHash(txHash)
      
      // Wait for transaction confirmation
      const receipt = await waitForTransaction(txHash)
      
      if ((receipt as any).status === '0x1') {
        // Calculate karma rewards for the sender
        const karmaReward = calculateKarmaReward(amount)
        const newKarmaTotal = awardKarmaPoints(karmaReward, `Sent ${amount} SHM to ${recipientAddress.slice(0, 8)}...`)
        
        // Add transaction to history
        const newTransaction: Transaction = {
          id: txHash,
          type: "sent",
          amount: amount,
          address: recipientAddress,
          time: new Date().toLocaleTimeString(),
          status: "completed",
          txHash: txHash,
          timestamp: Date.now(),
          blockNumber: (receipt as any).blockNumber,
          gasUsed: parseFloat((receipt as any).gasUsed) / Math.pow(10, 18),
          karma: karmaAmount > 0 ? karmaAmount : undefined
        }
        addTransaction(newTransaction)
        
        // Show success message with karma reward
        alert(`Payment sent successfully!\n\n💰 Transaction: ${txHash}\n❤️ You earned ${karmaReward} karma points!\n📊 Total karma: ${newKarmaTotal}`)
        
        // Reset form
        setSendAmount("")
        setRecipientAddress("")
        setKarmaAmount(0)
        setTransactionHash(null)
        // Refresh balance
        await refreshBalance()
      } else {
        alert("Transaction failed!")
      }
    } catch (error: any) {
      console.error("Transaction error:", error)
      if (error.code === 4001) {
        alert("Transaction rejected by user")
      } else {
        alert(`Transaction failed: ${error.message}`)
      }
    } finally {
      setIsSending(false)
    }
  }

  // Helper function to wait for transaction confirmation
  const waitForTransaction = async (txHash: string) => {
    return new Promise((resolve, reject) => {
      const checkTransaction = async () => {
        try {
          const receipt = await window.ethereum.request({
            method: 'eth_getTransactionReceipt',
            params: [txHash],
          })
          
          if (receipt) {
            resolve(receipt)
          } else {
            setTimeout(checkTransaction, 2000) // Check again in 2 seconds
          }
        } catch (error) {
          reject(error)
        }
      }
      checkTransaction()
    })
  }


  // Transaction history management
  const addTransaction = (transaction: Transaction) => {
    setTransactions(prev => [transaction, ...prev])
    // Save to localStorage
    const savedTransactions = JSON.parse(localStorage.getItem('karmapay_transactions') || '[]')
    savedTransactions.unshift(transaction)
    localStorage.setItem('karmapay_transactions', JSON.stringify(savedTransactions.slice(0, 50))) // Keep last 50
  }

  const loadTransactions = () => {
    const savedTransactions = JSON.parse(localStorage.getItem('karmapay_transactions') || '[]')
    setTransactions(savedTransactions)
  }

  const fetchBlockchainTransactions = async () => {
    if (!account) return
    
    setIsLoadingTransactions(true)
    try {
      // Fetch transactions from Shardeum explorer API
      const response = await fetch(`https://explorer-unstable.shardeum.org/api/v1/address/${account}/transactions`)
      if (response.ok) {
        const data = await response.json()
        const blockchainTransactions: Transaction[] = data.transactions?.map((tx: any) => ({
          id: tx.hash,
          type: tx.from.toLowerCase() === account.toLowerCase() ? "sent" : "received",
          amount: parseFloat(tx.value) / Math.pow(10, 18),
          address: tx.from.toLowerCase() === account.toLowerCase() ? tx.to : tx.from,
          time: new Date(tx.timestamp * 1000).toLocaleTimeString(),
          status: tx.status === '0x1' ? "completed" : "failed",
          txHash: tx.hash,
          timestamp: tx.timestamp * 1000,
          blockNumber: tx.blockNumber,
          gasUsed: parseFloat(tx.gasUsed) / Math.pow(10, 18)
        })) || []
        
        // Merge with local transactions and remove duplicates
        const localTransactions = JSON.parse(localStorage.getItem('karmapay_transactions') || '[]')
        const allTransactions = [...blockchainTransactions, ...localTransactions]
        const uniqueTransactions = allTransactions.filter((tx, index, self) => 
          index === self.findIndex(t => t.txHash === tx.txHash)
        )
        
        setTransactions(uniqueTransactions.sort((a, b) => b.timestamp - a.timestamp))
      }
    } catch (error) {
      console.error('Error fetching blockchain transactions:', error)
      // Fallback to local transactions
      loadTransactions()
    } finally {
      setIsLoadingTransactions(false)
    }
  }

  // Load transactions when component mounts or account changes
  useEffect(() => {
    if (account) {
      loadTransactions()
      fetchBlockchainTransactions()
    } else {
      setTransactions([])
    }
  }, [account])

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  const handleRequestPayment = () => {
    const amount = prompt("Enter amount to request (SHM):")
    if (!amount) return

    const amountNum = parseFloat(amount)
    if (isNaN(amountNum) || amountNum <= 0) {
      alert("Please enter a valid amount!")
      return
    }

    const description = prompt("Enter description (optional):") || "Payment request"
    const recipientAddress = prompt("Enter recipient wallet address:") || account

    if (!recipientAddress) {
      alert("Recipient address is required!")
      return
    }

    if (recipientAddress.length !== 42 || !recipientAddress.startsWith('0x')) {
      alert("Please enter a valid Ethereum address!")
      return
    }

    // Create payment request QR data
    const requestData = {
      type: "payment_request",
      amount: amountNum,
      description: description,
      recipient: recipientAddress,
      timestamp: new Date().toISOString()
    }

    // Copy to clipboard
    copyToClipboard(JSON.stringify(requestData))
    
    alert(`Payment request created! Amount: ${amountNum} SHM\nDescription: ${description}\nRecipient: ${recipientAddress.slice(0, 10)}...\n\nRequest data copied to clipboard. Share this with the payer.`)
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="w-4 h-4 text-green-500" />
      case "pending":
        return <Clock className="w-4 h-4 text-yellow-500" />
      case "failed":
        return <AlertCircle className="w-4 h-4 text-red-500" />
      default:
        return null
    }
  }

  return (
    <div className="space-y-6">
      {error && (
        <Alert className="border-red-200 bg-red-50">
          <AlertCircle className="h-4 w-4 text-red-600" />
          <AlertDescription className="text-red-800 flex items-center justify-between">
            <span>{error}</span>
            <Button variant="ghost" size="sm" onClick={clearError} className="p-1 h-auto text-red-600 hover:bg-red-100">
              <X className="w-4 h-4" />
            </Button>
          </AlertDescription>
        </Alert>
      )}

      {!isConnected ? (
        <Card className="border-blue-200 bg-blue-50">
          <CardContent className="p-8 text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Wallet className="w-8 h-8 text-blue-600" />
              </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Welcome to KarmaPay</h3>
            <p className="text-gray-600 mb-6">Connect your wallet to start using the campus economy</p>
            <Button 
              onClick={connectWallet} 
              disabled={isConnecting} 
              className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 text-lg font-medium"
            >
                {isConnecting ? (
                  <>
                  <RefreshCw className="w-5 h-5 mr-2 animate-spin" />
                    Connecting...
                  </>
                ) : (
                  <>
                  <Wallet className="w-5 h-5 mr-2" />
                  Connect Wallet
                  </>
                )}
              </Button>
          </CardContent>
        </Card>
      ) : (
        <>
          {!isOnShardeumUnstablenet && (
            <Alert className="border-yellow-200 bg-yellow-50">
              <AlertTriangle className="h-4 w-4 text-yellow-600" />
              <AlertDescription className="text-yellow-800">
                You're not connected to Shardeum Unstablenet.
                <Button variant="link" className="p-0 h-auto ml-2 text-yellow-800 underline" onClick={switchToShardeumUnstablenet}>
                  Switch to Shardeum Unstablenet
                </Button>
              </AlertDescription>
            </Alert>
          )}

          <Card className="bg-white border-2 border-gray-200 shadow-lg">
            <CardContent className="p-8">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Wallet className="w-8 h-8 text-green-600" />
                </div>
                <p className="text-gray-600 text-sm mb-2">Your Balance</p>
                <p className="text-4xl font-bold text-gray-900 mb-2">{balance} SHM</p>
                <p className="text-lg text-gray-500">
                  ≈ ${(Number.parseFloat(balance) * 0.85).toFixed(2)} USD
                </p>
                <div className="mt-3 flex items-center justify-center gap-2">
                  <Heart className="w-5 h-5 text-pink-600" />
                  <span className="text-lg font-semibold text-pink-600">{userKarma}</span>
                  <span className="text-sm text-gray-500">karma points</span>
                </div>
              </div>

              <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-sm text-gray-600 font-medium">Wallet Address</p>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={disconnectWallet}
                    className="text-gray-500 hover:bg-gray-200 text-sm"
                  >
                    Disconnect
                  </Button>
                </div>
                <div className="flex items-center justify-between">
                  <code className="text-sm font-mono text-gray-800 bg-white px-3 py-2 rounded border">
                    {account?.slice(0, 20)}...
                  </code>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => copyToClipboard(account || "")}
                    className="text-gray-500 hover:bg-gray-200"
                  >
                    <Copy className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <div className="flex gap-4">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-3">
                      <ArrowUpRight className="w-5 h-5 mr-2" />
                      <span className="font-medium">Send Money</span>
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Send Payment</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                      {!isOnShardeumUnstablenet && (
                        <Alert className="border-yellow-200 bg-yellow-50">
                          <AlertTriangle className="h-4 w-4 text-yellow-600" />
                          <AlertDescription className="text-yellow-800">
                            Please switch to Shardeum Unstablenet to send payments.
                          </AlertDescription>
                        </Alert>
                      )}
                      <div>
                        <Label htmlFor="recipient">Recipient Address</Label>
                        <Input
                          id="recipient"
                          placeholder="0x... or scan QR code"
                          value={recipientAddress}
                          onChange={(e) => setRecipientAddress(e.target.value)}
                        />
                      </div>
                      <div>
                        <Label htmlFor="amount">Amount (SHM)</Label>
                        <Input
                          id="amount"
                          type="number"
                          placeholder="0.00"
                          value={sendAmount}
                          onChange={(e) => setSendAmount(e.target.value)}
                        />
                        {sendAmount && !isNaN(parseFloat(sendAmount)) && parseFloat(sendAmount) > 0 && (
                          <div className="mt-2 p-2 bg-pink-50 border border-pink-200 rounded-lg">
                            <div className="flex items-center gap-2 text-sm">
                              <Heart className="w-4 h-4 text-pink-600" />
                              <span className="text-pink-700 font-medium">
                                You'll earn {calculateKarmaReward(parseFloat(sendAmount))} karma points!
                              </span>
                            </div>
                            <p className="text-xs text-pink-600 mt-1">
                              {parseFloat(sendAmount) >= 100 ? "🎉 20 bonus karma for 100+ SHM!" :
                               parseFloat(sendAmount) >= 50 ? "🎉 10 bonus karma for 50+ SHM!" :
                               parseFloat(sendAmount) >= 10 ? "🎉 5 bonus karma for 10+ SHM!" :
                               parseFloat(sendAmount) >= 5 ? "🎉 2 bonus karma for 5+ SHM!" :
                               "Base reward: 1 karma per SHM"}
                            </p>
                          </div>
                        )}
                      </div>
                      <div>
                        <Label htmlFor="karma">Send Karma Points (Optional)</Label>
                        <Input
                          id="karma"
                          type="number"
                          placeholder="0"
                          value={karmaAmount}
                          onChange={(e) => setKarmaAmount(Number(e.target.value))}
                        />
                        <p className="text-xs text-muted-foreground mt-1">Reward the recipient for helping you</p>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Network Fee:</span>
                        <span>~0.001 SHM</span>
                      </div>
                      {transactionHash && (
                        <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg mb-4">
                          <p className="text-sm text-blue-800 font-medium">Transaction Submitted</p>
                          <p className="text-xs text-blue-600 font-mono break-all">{transactionHash}</p>
                        </div>
                      )}
                      <Button 
                        onClick={handleSendPayment} 
                        className="w-full" 
                        disabled={!isOnShardeumUnstablenet || isSending}
                      >
                        {isSending ? (
                          <>
                            <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                            Sending...
                          </>
                        ) : (
                          "Send Payment"
                        )}
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>

                <Button variant="outline" className="flex-1 border-gray-300 text-gray-700 hover:bg-gray-50 py-3" onClick={handleRequestPayment}>
                  <ArrowDownLeft className="w-5 h-5 mr-2" />
                  <span className="font-medium">Request</span>
                </Button>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="outline" className="border-gray-300 text-gray-700 hover:bg-gray-50 py-3">
                      <QrCode className="w-5 h-5" />
                </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-md">
                    <DialogHeader>
                      <DialogTitle>QR Payment Scanner</DialogTitle>
                    </DialogHeader>
                    <QRScanner />
                  </DialogContent>
                </Dialog>
              </div>
            </CardContent>
          </Card>
        </>
      )}

      {isConnected && (
        <>
          <div className="grid grid-cols-2 gap-6">
            <Dialog>
              <DialogTrigger asChild>
                <Card className="cursor-pointer hover:shadow-lg transition-all duration-200 border-gray-200">
                  <CardContent className="p-6 text-center">
                    <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <QrCode className="w-7 h-7 text-blue-600" />
                </div>
                    <h3 className="font-semibold text-gray-900 mb-2">Pay with QR</h3>
                    <p className="text-sm text-gray-600">Scan merchant QR codes</p>
              </CardContent>
            </Card>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>QR Payment Scanner</DialogTitle>
                </DialogHeader>
                <QRScanner />
              </DialogContent>
            </Dialog>
            <Card className="cursor-pointer hover:shadow-lg transition-all duration-200 border-gray-200" onClick={() => {
              alert("Split Bill feature coming soon! This will allow you to split expenses with friends and send payment requests.")
            }}>
              <CardContent className="p-6 text-center">
                <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-7 h-7 text-green-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Split Bill</h3>
                <p className="text-sm text-gray-600">Share expenses with friends</p>
              </CardContent>
            </Card>
          </div>

          <Card className="border-gray-200">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-3 text-xl">
                  <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                    <TrendingUp className="w-4 h-4 text-gray-600" />
                  </div>
                  <span className="text-gray-900">Transaction History</span>
              </CardTitle>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={fetchBlockchainTransactions}
                  disabled={isLoadingTransactions}
                  className="border-gray-300 text-gray-700 hover:bg-gray-50"
                >
                  {isLoadingTransactions ? (
                    <RefreshCw className="w-4 h-4 animate-spin" />
                  ) : (
                    <RefreshCw className="w-4 h-4" />
                  )}
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="all" className="w-full">
                <TabsList className="grid w-full grid-cols-3 bg-gray-100 p-1 rounded-lg">
                  <TabsTrigger value="all" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">All</TabsTrigger>
                  <TabsTrigger value="sent" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">Sent</TabsTrigger>
                  <TabsTrigger value="received" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">Received</TabsTrigger>
                </TabsList>
                <TabsContent value="all" className="space-y-4 mt-4">
                  {isLoadingTransactions ? (
                    <div className="text-center py-8">
                      <RefreshCw className="w-8 h-8 animate-spin mx-auto mb-4 text-gray-400" />
                      <p className="text-gray-600">Loading transactions...</p>
                    </div>
                  ) : transactions.length === 0 ? (
                    <div className="text-center py-8">
                      <TrendingUp className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                      <p className="text-gray-600 mb-2">No transactions yet</p>
                      <p className="text-sm text-gray-500">Your transaction history will appear here</p>
                    </div>
                  ) : (
                    transactions.map((tx) => (
                    <div key={tx.id} className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center ${
                            tx.type === "sent" ? "bg-red-100 text-red-600" : "bg-green-100 text-green-600"
                          }`}
                        >
                          {tx.type === "sent" ? (
                            <ArrowUpRight className="w-5 h-5" />
                          ) : (
                            <ArrowDownLeft className="w-5 h-5" />
                          )}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="font-medium">{tx.displayName || `${tx.address.slice(0, 8)}...`}</p>
                            {getStatusIcon(tx.status)}
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <span>{tx.time}</span>
                            <span>•</span>
                            <span>Fee: {tx.gasUsed} SHM</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`font-semibold ${tx.type === "sent" ? "text-red-600" : "text-green-600"}`}>
                          {tx.type === "sent" ? "-" : "+"}
                          {tx.amount.toFixed(2)} SHM
                        </p>
                        <div className="flex items-center gap-2 justify-end">
                          {tx.karma && tx.karma > 0 && (
                            <Badge variant="secondary" className="text-xs">
                              +{tx.karma} Karma
                            </Badge>
                          )}
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => window.open(`https://explorer-unstable.shardeum.org/tx/${tx.txHash}`, '_blank')}
                            className="p-1 h-auto"
                            title="View on Explorer"
                          >
                            <ExternalLink className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                    </div>
                    ))
                  )}
                </TabsContent>
                <TabsContent value="sent" className="space-y-4 mt-4">
                  {transactions
                    .filter((tx) => tx.type === "sent")
                    .map((tx) => (
                      <div key={tx.id} className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full flex items-center justify-center bg-red-100 text-red-600">
                            <ArrowUpRight className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <p className="font-medium">{tx.displayName || `${tx.address.slice(0, 8)}...`}</p>
                              {getStatusIcon(tx.status)}
                            </div>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <span>{tx.time}</span>
                              <span>•</span>
                              <span>Fee: {tx.gasUsed} SHM</span>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-red-600">-{tx.amount.toFixed(2)} SHM</p>
                          <div className="flex items-center gap-2 justify-end">
                            {tx.karma && tx.karma > 0 && (
                              <Badge variant="secondary" className="text-xs">
                                +{tx.karma} Karma
                              </Badge>
                            )}
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => copyToClipboard(tx.txHash)}
                              className="p-1 h-auto"
                            >
                              <ExternalLink className="w-3 h-3" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                </TabsContent>
                <TabsContent value="received" className="space-y-4 mt-4">
                  {transactions
                    .filter((tx) => tx.type === "received")
                    .map((tx) => (
                      <div key={tx.id} className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full flex items-center justify-center bg-green-100 text-green-600">
                            <ArrowDownLeft className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <p className="font-medium">{tx.displayName || `${tx.address.slice(0, 8)}...`}</p>
                              {getStatusIcon(tx.status)}
                            </div>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <span>{tx.time}</span>
                              <span>•</span>
                              <span>Fee: {tx.gasUsed} SHM</span>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-green-600">+{tx.amount.toFixed(2)} SHM</p>
                          <div className="flex items-center gap-2 justify-end">
                            {tx.karma && tx.karma > 0 && (
                              <Badge variant="secondary" className="text-xs">
                                +{tx.karma} Karma
                              </Badge>
                            )}
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => copyToClipboard(tx.txHash)}
                              className="p-1 h-auto"
                            >
                              <ExternalLink className="w-3 h-3" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  )
}
