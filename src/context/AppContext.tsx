'use client'

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
import {
  ChatMessage,
  ChatState,
  ChatStep,
  Intent,
  Lead,
  Listing,
  SearchCriteria,
  Feature
} from '@/types'
import { generateId } from '@/lib/utils'

interface AppContextType {
  // Chat state
  chatState: ChatState
  openChat: () => void
  closeChat: () => void
  toggleChat: () => void
  addMessage: (message: Omit<ChatMessage, 'id' | 'timestamp'>) => void
  setCurrentStep: (step: ChatStep) => void
  setIntent: (intent: Intent) => void
  updateCriteria: (criteria: Partial<SearchCriteria>) => void
  setSelectedListing: (listing: Listing | null) => void
  setContextListing: (listing: Listing | null) => void
  resetChat: () => void

  // Demo mode
  isDemoMode: boolean
  setDemoMode: (value: boolean) => void
  startDemo: () => void

  // Leads
  leads: Lead[]
  addLead: (lead: Omit<Lead, 'id' | 'createdAt' | 'status'>) => void
  updateLeadStatus: (id: string, status: Lead['status']) => void
  clearLeads: () => void
}

const initialChatState: ChatState = {
  isOpen: false,
  messages: [],
  currentStep: 'greeting',
  intent: null,
  criteria: {},
  selectedListing: null,
  contextListing: null
}

const AppContext = createContext<AppContextType | undefined>(undefined)

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [chatState, setChatState] = useState<ChatState>(initialChatState)
  const [leads, setLeads] = useState<Lead[]>([])
  const [isInitialized, setIsInitialized] = useState(false)
  const [isDemoMode, setIsDemoMode] = useState(false)

  // Load leads from localStorage on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedLeads = localStorage.getItem('demo-chatbot-leads')
      if (savedLeads) {
        try {
          setLeads(JSON.parse(savedLeads))
        } catch (e) {
          console.error('Error loading leads:', e)
        }
      }
      setIsInitialized(true)
    }
  }, [])

  // Save leads to localStorage when they change
  useEffect(() => {
    if (isInitialized && typeof window !== 'undefined') {
      localStorage.setItem('demo-chatbot-leads', JSON.stringify(leads))
    }
  }, [leads, isInitialized])

  const openChat = useCallback(() => {
    setChatState(prev => {
      if (prev.messages.length === 0) {
        // Add initial greeting
        return {
          ...prev,
          isOpen: true,
          messages: [{
            id: generateId(),
            type: 'bot',
            content: 'Bonjour ! 👋 Comment pouvons-nous vous aider aujourd\'hui ?',
            timestamp: new Date(),
            buttons: [
              { label: '🏠 Acheter', value: 'acheter', action: 'select' },
              { label: '🔑 Louer', value: 'louer', action: 'select' },
              { label: '🏢 Vendre', value: 'vendre', action: 'select' }
            ]
          }],
          currentStep: 'intent'
        }
      }
      return { ...prev, isOpen: true }
    })
  }, [])

  const closeChat = useCallback(() => {
    setChatState(prev => ({ ...prev, isOpen: false }))
  }, [])

  const toggleChat = useCallback(() => {
    setChatState(prev => {
      if (!prev.isOpen && prev.messages.length === 0) {
        return {
          ...prev,
          isOpen: true,
          messages: [{
            id: generateId(),
            type: 'bot',
            content: 'Bonjour ! 👋 Comment pouvons-nous vous aider aujourd\'hui ?',
            timestamp: new Date(),
            buttons: [
              { label: '🏠 Acheter', value: 'acheter', action: 'select' },
              { label: '🔑 Louer', value: 'louer', action: 'select' },
              { label: '🏢 Vendre', value: 'vendre', action: 'select' }
            ]
          }],
          currentStep: 'intent'
        }
      }
      return { ...prev, isOpen: !prev.isOpen }
    })
  }, [])

  const addMessage = useCallback((message: Omit<ChatMessage, 'id' | 'timestamp'>) => {
    setChatState(prev => ({
      ...prev,
      messages: [
        ...prev.messages,
        {
          ...message,
          id: generateId(),
          timestamp: new Date()
        }
      ]
    }))
  }, [])

  const setCurrentStep = useCallback((step: ChatStep) => {
    setChatState(prev => ({ ...prev, currentStep: step }))
  }, [])

  const setIntent = useCallback((intent: Intent) => {
    setChatState(prev => ({
      ...prev,
      intent,
      criteria: {
        ...prev.criteria,
        transactionType: intent === 'vendre' ? undefined : intent as 'acheter' | 'louer'
      }
    }))
  }, [])

  const updateCriteria = useCallback((criteria: Partial<SearchCriteria>) => {
    setChatState(prev => ({
      ...prev,
      criteria: { ...prev.criteria, ...criteria }
    }))
  }, [])

  const setSelectedListing = useCallback((listing: Listing | null) => {
    setChatState(prev => ({ ...prev, selectedListing: listing }))
  }, [])

  const setContextListing = useCallback((listing: Listing | null) => {
    setChatState(prev => ({ ...prev, contextListing: listing }))
  }, [])

  const resetChat = useCallback(() => {
    setChatState({
      ...initialChatState,
      isOpen: true,
      messages: [{
        id: generateId(),
        type: 'bot',
        content: 'Bonjour ! 👋 Comment pouvons-nous vous aider aujourd\'hui ?',
        timestamp: new Date(),
        buttons: [
          { label: '🏠 Acheter', value: 'acheter', action: 'select' },
          { label: '🔑 Louer', value: 'louer', action: 'select' },
          { label: '🏢 Vendre', value: 'vendre', action: 'select' }
        ]
      }],
      currentStep: 'intent'
    })
  }, [])

  const addLead = useCallback((lead: Omit<Lead, 'id' | 'createdAt' | 'status'>) => {
    const newLead: Lead = {
      ...lead,
      id: generateId(),
      createdAt: new Date().toISOString(),
      status: 'nouveau'
    }
    setLeads(prev => [newLead, ...prev])
  }, [])

  const updateLeadStatus = useCallback((id: string, status: Lead['status']) => {
    setLeads(prev => prev.map(lead =>
      lead.id === id ? { ...lead, status } : lead
    ))
  }, [])

  const clearLeads = useCallback(() => {
    setLeads([])
  }, [])

  const setDemoMode = useCallback((value: boolean) => {
    setIsDemoMode(value)
  }, [])

  const startDemo = useCallback(() => {
    // Reset chat state and enable demo mode
    setChatState(initialChatState)
    setIsDemoMode(true)
  }, [])

  return (
    <AppContext.Provider
      value={{
        chatState,
        openChat,
        closeChat,
        toggleChat,
        addMessage,
        setCurrentStep,
        setIntent,
        updateCriteria,
        setSelectedListing,
        setContextListing,
        resetChat,
        isDemoMode,
        setDemoMode,
        startDemo,
        leads,
        addLead,
        updateLeadStatus,
        clearLeads
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}
