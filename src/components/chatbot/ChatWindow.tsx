'use client'

import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { useApp } from '@/context/AppContext'
import { listings, cities, featuresLabels } from '@/data/listings'
import {
  matchListings,
  matchListingsRelaxed,
  parseFreeText,
  generateConversationSummary,
  generateId,
  formatPrice,
  formatRooms,
  validateEmail,
  validatePhone
} from '@/lib/utils'
import { ChatMessage, Feature, Intent, Listing, SearchCriteria } from '@/types'
import ChatMessageComponent from './ChatMessage'
import ListingMiniCard from './ListingMiniCard'
import LeadFormInline from './LeadFormInline'

export default function ChatWindow() {
  const pathname = usePathname()
  const {
    chatState,
    closeChat,
    addMessage,
    setCurrentStep,
    setIntent,
    updateCriteria,
    setSelectedListing,
    resetChat,
    addLead
  } = useApp()

  const [inputValue, setInputValue] = useState('')
  const [showLeadForm, setShowLeadForm] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  // Scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [chatState.messages])

  // Focus input when chat opens
  useEffect(() => {
    inputRef.current?.focus()
  }, [chatState.isOpen])

  // Check if we're on a listing page
  useEffect(() => {
    if (pathname?.startsWith('/annonces/') && chatState.contextListing && chatState.messages.length <= 1) {
      // Don't add context message if it already exists
      const hasContextMessage = chatState.messages.some(m =>
        m.content.includes('Je vois que vous consultez')
      )
      if (!hasContextMessage && chatState.isOpen) {
        addMessage({
          type: 'bot',
          content: `Je vois que vous consultez "${chatState.contextListing.title}". Souhaitez-vous organiser une visite pour ce bien ?`,
          buttons: [
            { label: 'Oui, organiser une visite', value: 'visite_context', action: 'select' },
            { label: 'Non, je cherche autre chose', value: 'autre', action: 'select' }
          ]
        })
      }
    }
  }, [pathname, chatState.contextListing, chatState.isOpen])

  const handleButtonClick = (value: string) => {
    // Add user message
    addMessage({ type: 'user', content: value })

    // Handle the response based on current step
    processUserInput(value)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!inputValue.trim()) return

    addMessage({ type: 'user', content: inputValue })
    processUserInput(inputValue)
    setInputValue('')
  }

  const processUserInput = (input: string) => {
    const inputLower = input.toLowerCase()

    // Handle special actions first
    if (inputLower === 'reset' || inputLower === 'nouvelle recherche' || inputLower === 'modifier mes critères') {
      resetChat()
      return
    }

    if (inputLower === 'close' || inputLower === 'non merci') {
      closeChat()
      return
    }

    if (inputLower === 'callback' || inputLower === 'oui, me rappeler' || inputLower === 'être rappelé') {
      setShowLeadForm(true)
      setCurrentStep('lead_form')
      addMessage({
        type: 'bot',
        content: 'Pour être rappelé par un conseiller, merci de renseigner vos coordonnées :',
        showLeadForm: true
      })
      return
    }

    // Handle context listing selection
    if (inputLower === 'visite_context' || inputLower.includes('visite')) {
      if (chatState.contextListing) {
        setSelectedListing(chatState.contextListing)
        setIntent(chatState.contextListing.transactionType)
        updateCriteria({ transactionType: chatState.contextListing.transactionType })
        setShowLeadForm(true)
        setCurrentStep('lead_form')
        addMessage({
          type: 'bot',
          content: `Parfait ! Pour organiser une visite du bien "${chatState.contextListing.title}", j'aurais besoin de quelques informations.`,
          showLeadForm: true
        })
        return
      }
    }

    if (inputLower === 'autre') {
      addMessage({
        type: 'bot',
        content: 'Pas de problème ! Comment puis-je vous aider ?',
        buttons: [
          { label: '🏠 Acheter', value: 'acheter', action: 'select' },
          { label: '🔑 Louer', value: 'louer', action: 'select' },
          { label: '🏢 Vendre', value: 'vendre', action: 'select' }
        ]
      })
      setCurrentStep('intent')
      return
    }

    // Try to parse free text for criteria
    const parsed = parseFreeText(input, cities)

    if (parsed.confidence > 0.3 && parsed.intent) {
      // User provided criteria in free text
      setIntent(parsed.intent)
      if (parsed.transactionType) updateCriteria({ transactionType: parsed.transactionType })
      if (parsed.city) updateCriteria({ city: parsed.city })
      if (parsed.budgetMax) updateCriteria({ budgetMax: parsed.budgetMax })
      if (parsed.roomsMin) updateCriteria({ roomsMin: parsed.roomsMin })
      if (parsed.features) updateCriteria({ features: parsed.features })

      if (parsed.intent === 'vendre') {
        handleVendreFlow()
        return
      }

      // Check what's missing and ask
      const newCriteria = {
        ...chatState.criteria,
        transactionType: parsed.transactionType,
        city: parsed.city,
        budgetMax: parsed.budgetMax,
        roomsMin: parsed.roomsMin,
        features: parsed.features
      }

      askNextQuestion(newCriteria)
      return
    }

    // Handle step-by-step flow
    switch (chatState.currentStep) {
      case 'intent':
        handleIntentStep(inputLower)
        break
      case 'city':
        handleCityStep(input)
        break
      case 'budget':
        handleBudgetStep(input)
        break
      case 'rooms':
        handleRoomsStep(input)
        break
      case 'surface':
        handleSurfaceStep(input)
        break
      case 'features':
        handleFeaturesStep(input)
        break
      case 'timing':
        handleTimingStep(input)
        break
      case 'vendre_type':
        handleVendreTypeStep(input)
        break
      case 'vendre_ville':
        handleVendreVilleStep(input)
        break
      case 'vendre_surface':
        handleVendreSurfaceStep(input)
        break
      case 'vendre_timing':
        handleVendreTimingStep(input)
        break
      default:
        // Default fallback
        addMessage({
          type: 'bot',
          content: 'Je ne suis pas sûr de comprendre. Comment puis-je vous aider ?',
          buttons: [
            { label: '🏠 Acheter', value: 'acheter', action: 'select' },
            { label: '🔑 Louer', value: 'louer', action: 'select' },
            { label: '🏢 Vendre', value: 'vendre', action: 'select' }
          ]
        })
        setCurrentStep('intent')
    }
  }

  const handleIntentStep = (input: string) => {
    if (input.includes('acheter') || input.includes('achat')) {
      setIntent('acheter')
      updateCriteria({ transactionType: 'acheter' })
      askCityQuestion()
    } else if (input.includes('louer') || input.includes('location')) {
      setIntent('louer')
      updateCriteria({ transactionType: 'louer' })
      askCityQuestion()
    } else if (input.includes('vendre') || input.includes('vente')) {
      setIntent('vendre')
      handleVendreFlow()
    } else {
      addMessage({
        type: 'bot',
        content: 'Je vous propose de préciser votre projet :',
        buttons: [
          { label: '🏠 Acheter', value: 'acheter', action: 'select' },
          { label: '🔑 Louer', value: 'louer', action: 'select' },
          { label: '🏢 Vendre', value: 'vendre', action: 'select' }
        ]
      })
    }
  }

  const askCityQuestion = () => {
    setCurrentStep('city')
    addMessage({
      type: 'bot',
      content: 'Dans quelle ville ou secteur recherchez-vous ?',
      buttons: cities.slice(0, 4).map(city => ({
        label: city,
        value: city,
        action: 'select' as const
      }))
    })
  }

  const handleCityStep = (input: string) => {
    const matchedCity = cities.find(c =>
      input.toLowerCase().includes(c.toLowerCase())
    )

    if (matchedCity) {
      updateCriteria({ city: matchedCity })
    } else {
      updateCriteria({ city: input })
    }

    askBudgetQuestion()
  }

  const askBudgetQuestion = () => {
    setCurrentStep('budget')
    const isRental = chatState.criteria.transactionType === 'louer'

    const budgetOptions = isRental
      ? [
          { label: '< 1 000 €/mois', value: '1000' },
          { label: '1 000 - 1 500 €/mois', value: '1500' },
          { label: '1 500 - 2 000 €/mois', value: '2000' },
          { label: '2 000 - 3 000 €/mois', value: '3000' }
        ]
      : [
          { label: '< 300 000 €', value: '300000' },
          { label: '300 - 500 000 €', value: '500000' },
          { label: '500 - 750 000 €', value: '750000' },
          { label: '> 750 000 €', value: '1500000' }
        ]

    addMessage({
      type: 'bot',
      content: 'Quel est votre budget maximum ?',
      buttons: budgetOptions.map(opt => ({
        label: opt.label,
        value: opt.value,
        action: 'select' as const
      }))
    })
  }

  const handleBudgetStep = (input: string) => {
    const budgetMatch = input.match(/(\d+)/g)
    if (budgetMatch) {
      let budget = parseInt(budgetMatch[budgetMatch.length - 1])
      if (budget < 10000 && chatState.criteria.transactionType === 'acheter') {
        budget = budget * 1000
      }
      updateCriteria({ budgetMax: budget })
    }
    askRoomsQuestion()
  }

  const askRoomsQuestion = () => {
    setCurrentStep('rooms')
    addMessage({
      type: 'bot',
      content: 'Combien de pièces minimum ?',
      buttons: [
        { label: 'Studio', value: '1', action: 'select' as const },
        { label: '2 pièces', value: '2', action: 'select' as const },
        { label: '3 pièces', value: '3', action: 'select' as const },
        { label: '4 pièces et +', value: '4', action: 'select' as const }
      ]
    })
  }

  const handleRoomsStep = (input: string) => {
    const roomsMatch = input.match(/(\d+)/)
    if (roomsMatch) {
      updateCriteria({ roomsMin: parseInt(roomsMatch[1]) })
    } else if (input.toLowerCase().includes('studio')) {
      updateCriteria({ roomsMin: 1 })
    }
    askSurfaceQuestion()
  }

  const askSurfaceQuestion = () => {
    setCurrentStep('surface')
    addMessage({
      type: 'bot',
      content: 'Surface minimum souhaitée ? (optionnel)',
      buttons: [
        { label: 'Peu importe', value: 'skip', action: 'select' as const },
        { label: '30+ m²', value: '30', action: 'select' as const },
        { label: '50+ m²', value: '50', action: 'select' as const },
        { label: '80+ m²', value: '80', action: 'select' as const }
      ]
    })
  }

  const handleSurfaceStep = (input: string) => {
    if (input !== 'skip' && input.toLowerCase() !== 'peu importe') {
      const surfaceMatch = input.match(/(\d+)/)
      if (surfaceMatch) {
        updateCriteria({ surfaceMin: parseInt(surfaceMatch[1]) })
      }
    }
    askFeaturesQuestion()
  }

  const askFeaturesQuestion = () => {
    setCurrentStep('features')
    addMessage({
      type: 'bot',
      content: 'Quels critères sont importants pour vous ?',
      buttons: [
        { label: 'Balcon', value: 'balcon', action: 'select' as const },
        { label: 'Parking', value: 'parking', action: 'select' as const },
        { label: 'Ascenseur', value: 'ascenseur', action: 'select' as const },
        { label: 'Continuer', value: 'continue', action: 'select' as const }
      ]
    })
  }

  const handleFeaturesStep = (input: string) => {
    const inputLower = input.toLowerCase()

    if (inputLower === 'continue' || inputLower === 'continuer') {
      askTimingQuestion()
      return
    }

    const featureKeys = Object.keys(featuresLabels) as Feature[]
    const matchedFeatures = featureKeys.filter(f =>
      inputLower.includes(f) || inputLower.includes(featuresLabels[f].toLowerCase())
    )

    if (matchedFeatures.length > 0) {
      const currentFeatures = chatState.criteria.features || []
      const newFeatures = [...new Set([...currentFeatures, ...matchedFeatures])]
      updateCriteria({ features: newFeatures })

      addMessage({
        type: 'bot',
        content: `J'ai noté : ${newFeatures.map(f => featuresLabels[f]).join(', ')}. D'autres critères ?`,
        buttons: [
          { label: 'Balcon', value: 'balcon', action: 'select' as const },
          { label: 'Terrasse', value: 'terrasse', action: 'select' as const },
          { label: 'Cave', value: 'cave', action: 'select' as const },
          { label: 'C\'est tout', value: 'continue', action: 'select' as const }
        ]
      })
    } else {
      askTimingQuestion()
    }
  }

  const askTimingQuestion = () => {
    setCurrentStep('timing')
    addMessage({
      type: 'bot',
      content: 'Quel est votre délai pour ce projet ?',
      buttons: [
        { label: 'Immédiat', value: 'immédiat', action: 'select' as const },
        { label: '1-3 mois', value: '1-3 mois', action: 'select' as const },
        { label: '3-6 mois', value: '3-6 mois', action: 'select' as const }
      ]
    })
  }

  const handleTimingStep = (input: string) => {
    if (input.includes('immédiat') || input.includes('urgent')) {
      updateCriteria({ timing: 'immédiat' })
    } else if (input.includes('1') || input.includes('3')) {
      updateCriteria({ timing: '1-3 mois' })
    } else {
      updateCriteria({ timing: '3-6 mois' })
    }

    showResults()
  }

  const showResults = () => {
    setCurrentStep('results')

    const criteria = chatState.criteria
    let results = matchListings(criteria, listings)

    if (results.length === 0) {
      const relaxed = matchListingsRelaxed(criteria, listings)
      results = relaxed.listings

      if (results.length === 0) {
        addMessage({
          type: 'bot',
          content: 'Je n\'ai pas trouvé de bien correspondant exactement à vos critères. Souhaitez-vous être rappelé par un conseiller pour affiner votre recherche ?',
          buttons: [
            { label: 'Oui, me rappeler', value: 'callback', action: 'select' as const },
            { label: 'Modifier mes critères', value: 'reset', action: 'select' as const }
          ]
        })
        return
      } else {
        addMessage({
          type: 'bot',
          content: `J'ai élargi légèrement vos critères (${relaxed.relaxed.join(', ')}). Voici ce que je vous propose :`
        })
      }
    } else {
      addMessage({
        type: 'bot',
        content: `J'ai trouvé ${results.length} bien${results.length > 1 ? 's' : ''} correspondant à vos critères ! Voici les ${Math.min(3, results.length)} meilleur${results.length > 1 ? 's' : ''} :`
      })
    }

    // Show listings
    addMessage({
      type: 'bot',
      content: '',
      listings: results.slice(0, 3)
    })

    addMessage({
      type: 'bot',
      content: 'Cliquez sur un bien pour le voir en détail, ou sélectionnez "Demander une visite" pour être recontacté.',
      buttons: [
        { label: 'Être rappelé', value: 'callback', action: 'select' as const },
        { label: 'Nouvelle recherche', value: 'reset', action: 'select' as const }
      ]
    })
  }

  const handleVendreFlow = () => {
    setIntent('vendre')
    setCurrentStep('vendre_type')
    addMessage({
      type: 'bot',
      content: 'Vous souhaitez vendre votre bien ? Je vais vous aider à obtenir une estimation. Quel type de bien souhaitez-vous vendre ?',
      buttons: [
        { label: 'Appartement', value: 'appartement', action: 'select' as const },
        { label: 'Maison', value: 'maison', action: 'select' as const },
        { label: 'Autre', value: 'autre', action: 'select' as const }
      ]
    })
  }

  const handleVendreTypeStep = (input: string) => {
    setCurrentStep('vendre_ville')
    addMessage({
      type: 'bot',
      content: 'Dans quelle ville se situe votre bien ?',
      buttons: cities.slice(0, 4).map(city => ({
        label: city,
        value: city,
        action: 'select' as const
      }))
    })
  }

  const handleVendreVilleStep = (input: string) => {
    updateCriteria({ city: input })
    setCurrentStep('vendre_surface')
    addMessage({
      type: 'bot',
      content: 'Quelle est la surface approximative de votre bien ?',
      buttons: [
        { label: '< 50 m²', value: '50', action: 'select' as const },
        { label: '50-80 m²', value: '80', action: 'select' as const },
        { label: '80-120 m²', value: '120', action: 'select' as const },
        { label: '> 120 m²', value: '150', action: 'select' as const }
      ]
    })
  }

  const handleVendreSurfaceStep = (input: string) => {
    const surfaceMatch = input.match(/(\d+)/)
    if (surfaceMatch) {
      updateCriteria({ surfaceMin: parseInt(surfaceMatch[1]) })
    }
    setCurrentStep('vendre_timing')
    addMessage({
      type: 'bot',
      content: 'Quel est votre délai de vente souhaité ?',
      buttons: [
        { label: 'Le plus vite possible', value: 'immédiat', action: 'select' as const },
        { label: 'Dans les 3 mois', value: '1-3 mois', action: 'select' as const },
        { label: 'Pas pressé', value: '3-6 mois', action: 'select' as const }
      ]
    })
  }

  const handleVendreTimingStep = (input: string) => {
    if (input.includes('immédiat') || input.includes('vite')) {
      updateCriteria({ timing: 'immédiat' })
    } else if (input.includes('3')) {
      updateCriteria({ timing: '1-3 mois' })
    } else {
      updateCriteria({ timing: '3-6 mois' })
    }

    addMessage({
      type: 'bot',
      content: 'Parfait ! Pour vous proposer une estimation gratuite et sans engagement, j\'aurais besoin de vos coordonnées.',
      showLeadForm: true
    })
    setShowLeadForm(true)
    setCurrentStep('lead_form')
  }

  const askNextQuestion = (criteria: SearchCriteria) => {
    if (!criteria.transactionType) {
      addMessage({
        type: 'bot',
        content: 'Vous souhaitez acheter ou louer ?',
        buttons: [
          { label: '🏠 Acheter', value: 'acheter', action: 'select' as const },
          { label: '🔑 Louer', value: 'louer', action: 'select' as const }
        ]
      })
      setCurrentStep('intent')
      return
    }

    if (!criteria.city) {
      askCityQuestion()
      return
    }

    if (!criteria.budgetMax) {
      askBudgetQuestion()
      return
    }

    if (!criteria.roomsMin) {
      askRoomsQuestion()
      return
    }

    // All minimum criteria collected, show results
    showResults()
  }

  const handleListingSelect = (listing: Listing) => {
    setSelectedListing(listing)
    addMessage({
      type: 'user',
      content: `Je suis intéressé(e) par : ${listing.title}`
    })
    addMessage({
      type: 'bot',
      content: `Excellent choix ! Le ${listing.title} est un bien de qualité. Pour organiser une visite, j'aurais besoin de vos coordonnées.`,
      showLeadForm: true
    })
    setShowLeadForm(true)
    setCurrentStep('lead_form')
  }

  const handleLeadSubmit = (data: {
    name: string
    phone: string
    email: string
    preferredSlot: string
    message: string
  }) => {
    const listing = chatState.selectedListing
    const summary = generateConversationSummary(
      chatState.intent || 'acheter',
      chatState.criteria,
      listing ? { title: listing.title, city: listing.city, price: listing.price } : null,
      data.name
    )

    addLead({
      intent: chatState.intent || 'acheter',
      name: data.name,
      phone: data.phone,
      email: data.email,
      criteria: chatState.criteria,
      listing: listing ? {
        id: listing.id,
        slug: listing.slug,
        title: listing.title,
        city: listing.city,
        price: listing.price
      } : null,
      message: data.message,
      conversationSummary: summary,
      preferredSlot: data.preferredSlot
    })

    setShowLeadForm(false)
    setCurrentStep('confirmation')

    addMessage({
      type: 'bot',
      content: `Merci ${data.name} ! Votre demande a été transmise à l'agence${listing ? ` avec le lien vers "${listing.title}"` : ''}. Un conseiller vous recontactera très rapidement ${data.preferredSlot ? `(${data.preferredSlot})` : ''}.`
    })

    addMessage({
      type: 'bot',
      content: 'Puis-je vous aider pour autre chose ?',
      buttons: [
        { label: 'Nouvelle recherche', value: 'reset', action: 'select' as const },
        { label: 'Non merci', value: 'close', action: 'select' as const }
      ]
    })
  }


  return (
    <>
      <div className="fixed bottom-24 right-6 z-50 w-[380px] max-w-[calc(100vw-3rem)] h-[600px] max-h-[calc(100vh-8rem)] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-slide-up">
        {/* Header */}
        <div className="bg-[#1e3a5f] text-white px-4 py-3 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center mr-3">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </div>
            <div>
              <div className="font-semibold">Assistant ImmoCopilot</div>
              <div className="text-xs text-white/70">En ligne</div>
            </div>
          </div>
          <button
            onClick={closeChat}
            className="p-1 hover:bg-white/10 rounded-lg transition-colors"
            aria-label="Fermer"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 chat-scrollbar">
          {chatState.messages.map((message) => (
            <div key={message.id}>
              <ChatMessageComponent
                message={message}
                onButtonClick={handleButtonClick}
              />
              {message.listings && message.listings.length > 0 && (
                <div className="mt-2 space-y-2">
                  {message.listings.map(listing => (
                    <ListingMiniCard
                      key={listing.id}
                      listing={listing}
                      onSelect={() => handleListingSelect(listing)}
                    />
                  ))}
                </div>
              )}
              {message.showLeadForm && showLeadForm && (
                <div className="mt-2">
                  <LeadFormInline
                    onSubmit={handleLeadSubmit}
                    listing={chatState.selectedListing}
                  />
                </div>
              )}
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <form onSubmit={handleSubmit} className="border-t border-gray-200 p-4 flex-shrink-0">
          <div className="flex items-center space-x-2">
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Tapez votre message..."
              className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-[#1e3a5f] focus:border-transparent text-sm"
            />
            <button
              type="submit"
              disabled={!inputValue.trim()}
              className="w-10 h-10 bg-[#ff6b4d] text-white rounded-full flex items-center justify-center hover:bg-[#ff5233] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
              </svg>
            </button>
          </div>
        </form>
      </div>
    </>
  )
}
