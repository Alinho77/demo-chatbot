export type TransactionType = 'acheter' | 'louer'

export type Intent = 'acheter' | 'louer' | 'vendre'

export type LeadStatus = 'nouveau' | 'contacté' | 'rdv_proposé'

export type Feature = 'balcon' | 'terrasse' | 'parking' | 'ascenseur' | 'cave' | 'gardien' | 'digicode' | 'piscine'

export interface Listing {
  id: string
  slug: string
  title: string
  city: string
  zipcode: string
  price: number
  transactionType: TransactionType
  rooms: number
  surface: number
  features: Feature[]
  imageUrl: string
  description: string
  address?: string
  floor?: number
  heating?: string
  yearBuilt?: number
}

export interface SearchCriteria {
  transactionType?: TransactionType
  city?: string
  budgetMax?: number
  roomsMin?: number
  surfaceMin?: number
  features?: Feature[]
  timing?: 'immédiat' | '1-3 mois' | '3-6 mois'
}

export interface ListingRef {
  id: string
  slug: string
  title: string
  city: string
  price: number
}

export interface Lead {
  id: string
  createdAt: string
  intent: Intent
  name: string
  phone: string
  email: string
  criteria: SearchCriteria
  listing: ListingRef | null
  message?: string
  status: LeadStatus
  conversationSummary: string
  preferredSlot?: string
}

export interface ChatMessage {
  id: string
  type: 'bot' | 'user'
  content: string
  timestamp: Date
  buttons?: ChatButton[]
  listings?: Listing[]
  showLeadForm?: boolean
}

export interface ChatButton {
  label: string
  value: string
  action?: 'navigate' | 'select' | 'submit'
  href?: string
}

export type ChatStep =
  | 'greeting'
  | 'intent'
  | 'city'
  | 'budget'
  | 'rooms'
  | 'surface'
  | 'features'
  | 'timing'
  | 'results'
  | 'lead_form'
  | 'vendre_type'
  | 'vendre_ville'
  | 'vendre_surface'
  | 'vendre_timing'
  | 'confirmation'

export interface ChatState {
  isOpen: boolean
  messages: ChatMessage[]
  currentStep: ChatStep
  intent: Intent | null
  criteria: SearchCriteria
  selectedListing: Listing | null
  contextListing: Listing | null
}
