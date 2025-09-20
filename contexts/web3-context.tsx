"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

interface Web3ContextType {
  account: string | null
  isConnected: boolean
  isConnecting: boolean
  balance: string
  chainId: number | null
  error: string | null
  isSwitchingNetwork: boolean // Added network switching state
  connectWallet: () => Promise<void>
  disconnectWallet: () => void
  switchToShardeum: () => Promise<void>
  switchToShardeumUnstablenet: () => Promise<void>
  refreshBalance: () => Promise<void>
  clearError: () => void
}

const Web3Context = createContext<Web3ContextType | undefined>(undefined)

export function useWeb3() {
  const context = useContext(Web3Context)
  if (context === undefined) {
    throw new Error("useWeb3 must be used within a Web3Provider")
  }
  return context
}

interface Web3ProviderProps {
  children: ReactNode
}

// Shardeum Testnet configuration
const SHARDEUM_TESTNET = {
  chainId: "0x1F91", // 8081 in hex
  chainName: "Shardeum Liberty 2.X",
  nativeCurrency: {
    name: "Shardeum",
    symbol: "SHM",
    decimals: 18,
  },
  rpcUrls: ["https://api-stagenet.shardeum.org/"],
  blockExplorerUrls: ["https://explorer-stagenet.shardeum.org/"],
}

export function Web3Provider({ children }: Web3ProviderProps) {
  const [account, setAccount] = useState<string | null>(null)
  const [isConnected, setIsConnected] = useState(false)
  const [isConnecting, setIsConnecting] = useState(false)
  const [balance, setBalance] = useState("0")
  const [chainId, setChainId] = useState<number | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [isSwitchingNetwork, setIsSwitchingNetwork] = useState(false) // Added network switching state

  // Check if MetaMask is installed
  const isMetaMaskInstalled = () => {
    return typeof window !== "undefined" && typeof window.ethereum !== "undefined"
  }

  // Clear error state
  const clearError = () => {
    setError(null)
  }

  // Get balance
  const getBalance = async (address: string) => {
    if (!window.ethereum) return "0"

    try {
      const balance = await window.ethereum.request({
        method: "eth_getBalance",
        params: [address, "latest"],
      })
      // Convert from wei to ether
      const balanceInEth = Number.parseInt(balance, 16) / Math.pow(10, 18)
      return balanceInEth.toFixed(4)
    } catch (error) {
      console.error("Error getting balance:", error)
      return "0"
    }
  }

  // Connect to MetaMask
  const connectWallet = async () => {
    if (!isMetaMaskInstalled()) {
      setError("Please install MetaMask to use this feature!")
      return
    }

    setIsConnecting(true)
    setError(null) // Clear any previous errors

    try {
      const accounts = await window.ethereum.request({
        method: "eth_requestAccounts",
      })

      if (accounts.length > 0) {
        const account = accounts[0]
        setAccount(account)
        setIsConnected(true)

        // Get balance
        const balance = await getBalance(account)
        setBalance(balance)

        // Get chain ID
        const chainId = await window.ethereum.request({ method: "eth_chainId" })
        setChainId(Number.parseInt(chainId, 16))
      }
    } catch (error: any) {
      console.error("Error connecting to MetaMask:", error)

      if (error.code === 4001) {
        setError("Connection rejected. Please approve the connection request to continue.")
      } else if (error.code === -32002) {
        setError("Connection request pending. Please check MetaMask.")
      } else if (error.message?.includes("User rejected")) {
        setError("Connection rejected. Please approve the connection request to continue.")
      } else {
        setError("Failed to connect to MetaMask. Please try again.")
      }
    } finally {
      setIsConnecting(false)
    }
  }

  // Disconnect wallet
  const disconnectWallet = () => {
    setAccount(null)
    setIsConnected(false)
    setBalance("0")
    setChainId(null)
    setError(null) // Clear errors on disconnect
  }

  // Switch to Shardeum network
  const switchToShardeum = async () => {
    if (!window.ethereum) return

    if (isSwitchingNetwork) {
      console.log("[v0] Network switch already in progress, skipping duplicate request")
      return
    }

    setIsSwitchingNetwork(true)
    setError(null) // Clear errors before network switch

    try {
      console.log("[v0] Attempting to switch to Shardeum network")
      await window.ethereum.request({
        method: "wallet_switchEthereumChain",
        params: [{ chainId: SHARDEUM_TESTNET.chainId }],
      })
      console.log("[v0] Successfully switched to Shardeum network")
    } catch (switchError: any) {
      console.log("[v0] Switch error:", switchError.code, switchError.message)

      if (switchError.code === 4001) {
        setError("Network switch rejected. Please approve to use Shardeum.")
        return
      }

      // This error code indicates that the chain has not been added to MetaMask
      if (switchError.code === 4902) {
        try {
          console.log("[v0] Network not found, attempting to add Shardeum network")
          await window.ethereum.request({
            method: "wallet_addEthereumChain",
            params: [SHARDEUM_TESTNET],
          })
          console.log("[v0] Successfully added Shardeum network")
        } catch (addError: any) {
          console.error("Error adding Shardeum network:", addError)

          if (addError.code === -32002) {
            setError("Network request pending. Please check MetaMask and approve the request.")
          } else if (addError.code === 4001) {
            setError("Network addition rejected. Please approve to add Shardeum network.")
          } else {
            setError("Failed to add Shardeum network. Please try again.")
          }
        }
      } else {
        console.error("Error switching to Shardeum:", switchError)
        setError("Failed to switch to Shardeum network. Please try again.")
      }
    } finally {
      setIsSwitchingNetwork(false)
    }
  }

  // Switch to Shardeum Unstablenet (for hackathon)
  const switchToShardeumUnstablenet = async () => {
    if (!window.ethereum) return

    if (isSwitchingNetwork) {
      console.log("[v0] Network switch already in progress, skipping duplicate request")
      return
    }

    setIsSwitchingNetwork(true)
    setError(null)

    const SHARDEUM_UNSTABLENET = {
      chainId: "0x1F90", // 8080 in hex
      chainName: "Shardeum Unstablenet",
      nativeCurrency: {
        name: "Shardeum",
        symbol: "SHM",
        decimals: 18,
      },
      rpcUrls: ["https://api-unstable.shardeum.org/"],
      blockExplorerUrls: ["https://explorer-unstable.shardeum.org/"],
    }

    try {
      console.log("[v0] Attempting to switch to Shardeum Unstablenet")
      await window.ethereum.request({
        method: "wallet_switchEthereumChain",
        params: [{ chainId: SHARDEUM_UNSTABLENET.chainId }],
      })
      console.log("[v0] Successfully switched to Shardeum Unstablenet")
    } catch (switchError: any) {
      console.log("[v0] Switch error:", switchError.code, switchError.message)

      if (switchError.code === 4001) {
        setError("Network switch rejected. Please approve to use Shardeum Unstablenet.")
        return
      }

      if (switchError.code === 4902) {
        try {
          console.log("[v0] Network not found, attempting to add Shardeum Unstablenet")
          await window.ethereum.request({
            method: "wallet_addEthereumChain",
            params: [SHARDEUM_UNSTABLENET],
          })
          console.log("[v0] Successfully added Shardeum Unstablenet")
        } catch (addError: any) {
          console.error("Error adding Shardeum Unstablenet:", addError)

          if (addError.code === -32002) {
            setError("Network request pending. Please check MetaMask and approve the request.")
          } else if (addError.code === 4001) {
            setError("Network addition rejected. Please approve to add Shardeum Unstablenet.")
          } else {
            setError("Failed to add Shardeum Unstablenet. Please try again.")
          }
        }
      } else {
        console.error("Error switching to Shardeum Unstablenet:", switchError)
        setError("Failed to switch to Shardeum Unstablenet. Please try again.")
      }
    } finally {
      setIsSwitchingNetwork(false)
    }
  }

  // Refresh balance
  const refreshBalance = async () => {
    if (account) {
      const newBalance = await getBalance(account)
      setBalance(newBalance)
    }
  }

  // Listen for account changes
  useEffect(() => {
    if (!isMetaMaskInstalled()) return

    const handleAccountsChanged = (accounts: string[]) => {
      if (accounts.length === 0) {
        disconnectWallet()
      } else if (accounts[0] !== account) {
        setAccount(accounts[0])
        getBalance(accounts[0]).then(setBalance)
      }
    }

    const handleChainChanged = (chainId: string) => {
      setChainId(Number.parseInt(chainId, 16))
    }

    window.ethereum.on("accountsChanged", handleAccountsChanged)
    window.ethereum.on("chainChanged", handleChainChanged)

    // Check if already connected
    window.ethereum.request({ method: "eth_accounts" }).then((accounts: string[]) => {
      if (accounts.length > 0) {
        setAccount(accounts[0])
        setIsConnected(true)
        getBalance(accounts[0]).then(setBalance)
        window.ethereum.request({ method: "eth_chainId" }).then((chainId: string) => {
          setChainId(Number.parseInt(chainId, 16))
        })
      }
    })

    return () => {
      if (window.ethereum.removeListener) {
        window.ethereum.removeListener("accountsChanged", handleAccountsChanged)
        window.ethereum.removeListener("chainChanged", handleChainChanged)
      }
    }
  }, [account])

  const value: Web3ContextType = {
    account,
    isConnected,
    isConnecting,
    balance,
    chainId,
    error,
    isSwitchingNetwork, // Added to context value
    connectWallet,
    disconnectWallet,
    switchToShardeum,
    switchToShardeumUnstablenet,
    refreshBalance,
    clearError,
  }

  return <Web3Context.Provider value={value}>{children}</Web3Context.Provider>
}

// Extend Window interface for TypeScript
declare global {
  interface Window {
    ethereum?: any
  }
}
