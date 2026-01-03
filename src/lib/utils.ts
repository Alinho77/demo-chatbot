import { Listing, SearchCriteria, Feature, Intent } from '@/types'

export function formatPrice(price: number, transactionType: 'acheter' | 'louer'): string {
  if (transactionType === 'louer') {
    return `${price.toLocaleString('fr-FR')} €/mois`
  }
  return `${price.toLocaleString('fr-FR')} €`
}

export function formatSurface(surface: number): string {
  return `${surface} m²`
}

export function formatRooms(rooms: number): string {
  if (rooms === 1) return 'Studio'
  return `T${rooms}`
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15)
}

export function matchListings(criteria: SearchCriteria, listings: Listing[]): Listing[] {
  let filtered = [...listings]

  if (criteria.transactionType) {
    filtered = filtered.filter(l => l.transactionType === criteria.transactionType)
  }

  if (criteria.city) {
    const cityLower = criteria.city.toLowerCase()
    filtered = filtered.filter(l => l.city.toLowerCase().includes(cityLower))
  }

  if (criteria.budgetMax) {
    filtered = filtered.filter(l => l.price <= criteria.budgetMax!)
  }

  if (criteria.roomsMin) {
    filtered = filtered.filter(l => l.rooms >= criteria.roomsMin!)
  }

  if (criteria.surfaceMin) {
    filtered = filtered.filter(l => l.surface >= criteria.surfaceMin!)
  }

  if (criteria.features && criteria.features.length > 0) {
    filtered = filtered.filter(l =>
      criteria.features!.some(f => l.features.includes(f))
    )
  }

  // Sort by match score (more features matched = higher score)
  filtered.sort((a, b) => {
    let scoreA = 0
    let scoreB = 0

    if (criteria.features) {
      scoreA = a.features.filter(f => criteria.features!.includes(f)).length
      scoreB = b.features.filter(f => criteria.features!.includes(f)).length
    }

    // Prefer closer to budget max
    if (criteria.budgetMax) {
      const diffA = criteria.budgetMax - a.price
      const diffB = criteria.budgetMax - b.price
      if (diffA >= 0 && diffB >= 0) {
        scoreA += diffA < diffB ? 1 : 0
        scoreB += diffB < diffA ? 1 : 0
      }
    }

    return scoreB - scoreA
  })

  return filtered
}

export function matchListingsRelaxed(criteria: SearchCriteria, listings: Listing[]): {
  listings: Listing[],
  relaxed: string[]
} {
  const relaxedCriteria = { ...criteria }
  const relaxedFields: string[] = []

  // First try with exact criteria
  let results = matchListings(criteria, listings)

  if (results.length === 0 && criteria.budgetMax) {
    // Try with 10% higher budget
    relaxedCriteria.budgetMax = Math.round(criteria.budgetMax * 1.1)
    results = matchListings(relaxedCriteria, listings)
    if (results.length > 0) {
      relaxedFields.push(`budget augmenté à ${formatPrice(relaxedCriteria.budgetMax, criteria.transactionType || 'acheter')}`)
    }
  }

  if (results.length === 0 && criteria.roomsMin && criteria.roomsMin > 1) {
    // Try with one less room
    relaxedCriteria.roomsMin = criteria.roomsMin - 1
    results = matchListings(relaxedCriteria, listings)
    if (results.length > 0) {
      relaxedFields.push(`pièces réduites à ${relaxedCriteria.roomsMin}+`)
    }
  }

  return { listings: results, relaxed: relaxedFields }
}

interface ParsedCriteria {
  intent?: Intent
  transactionType?: 'acheter' | 'louer'
  city?: string
  budgetMax?: number
  roomsMin?: number
  features?: Feature[]
  confidence: number
}

export function parseFreeText(input: string, availableCities: string[]): ParsedCriteria {
  const text = input.toLowerCase()
  const result: ParsedCriteria = { confidence: 0 }

  // Detect intent
  if (text.includes('acheter') || text.includes('achat') || text.includes('achète')) {
    result.intent = 'acheter'
    result.transactionType = 'acheter'
    result.confidence += 0.2
  } else if (text.includes('louer') || text.includes('location') || text.includes('loue')) {
    result.intent = 'louer'
    result.transactionType = 'louer'
    result.confidence += 0.2
  } else if (text.includes('vendre') || text.includes('vente') || text.includes('vends')) {
    result.intent = 'vendre'
    result.confidence += 0.2
  }

  // Detect rooms (T2, T3, T4, etc.)
  const roomsMatch = text.match(/t(\d+)/i) || text.match(/(\d+)\s*(?:pièces?|pieces?|p\b)/i)
  if (roomsMatch) {
    result.roomsMin = parseInt(roomsMatch[1])
    result.confidence += 0.2
  }

  // Detect budget
  const budgetMatch = text.match(/(\d+)\s*(?:k|000|€|euros?)?/i)
  if (budgetMatch) {
    let budget = parseInt(budgetMatch[1])
    if (budget < 10000) {
      // Assume it's in thousands
      budget = budget * 1000
    }
    result.budgetMax = budget
    result.confidence += 0.2
  }

  // Detect city
  for (const city of availableCities) {
    if (text.includes(city.toLowerCase())) {
      result.city = city
      result.confidence += 0.2
      break
    }
  }

  // Detect features
  const features: Feature[] = []
  if (text.includes('balcon')) features.push('balcon')
  if (text.includes('terrasse')) features.push('terrasse')
  if (text.includes('parking') || text.includes('garage')) features.push('parking')
  if (text.includes('ascenseur')) features.push('ascenseur')
  if (text.includes('cave')) features.push('cave')
  if (text.includes('gardien')) features.push('gardien')
  if (text.includes('piscine')) features.push('piscine')

  if (features.length > 0) {
    result.features = features
    result.confidence += 0.1
  }

  return result
}

export function generateConversationSummary(
  intent: Intent,
  criteria: SearchCriteria,
  listing: { title: string; city: string; price: number } | null,
  name: string
): string {
  let summary = `${name} souhaite `

  switch (intent) {
    case 'acheter':
      summary += 'acheter un bien'
      break
    case 'louer':
      summary += 'louer un bien'
      break
    case 'vendre':
      summary += 'vendre son bien'
      break
  }

  if (criteria.city) {
    summary += ` à ${criteria.city}`
  }

  if (criteria.budgetMax) {
    summary += `, budget max ${criteria.budgetMax.toLocaleString('fr-FR')} €`
  }

  if (criteria.roomsMin) {
    summary += `, ${criteria.roomsMin}+ pièces`
  }

  if (criteria.surfaceMin) {
    summary += `, ${criteria.surfaceMin}+ m²`
  }

  if (criteria.features && criteria.features.length > 0) {
    summary += `. Critères : ${criteria.features.join(', ')}`
  }

  if (criteria.timing) {
    summary += `. Délai : ${criteria.timing}`
  }

  if (listing) {
    summary += `. Intéressé(e) par : ${listing.title} (${listing.city}, ${listing.price.toLocaleString('fr-FR')} €)`
  }

  return summary + '.'
}

export function validateEmail(email: string): boolean {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(email)
}

export function validatePhone(phone: string): boolean {
  // French phone number validation (basic)
  const cleaned = phone.replace(/\s/g, '')
  return /^(?:(?:\+33|0033|0)[1-9](?:[0-9]{8}))$/.test(cleaned)
}
