'use client'

import { useState, useMemo } from 'react'
import { listings } from '@/data/listings'
import ListingCard from '@/components/listings/ListingCard'
import Filters from '@/components/listings/Filters'

export default function AnnoncesPage() {
  const [filters, setFilters] = useState({
    transactionType: '',
    city: '',
    budgetMax: '',
    roomsMin: ''
  })

  const handleFilterChange = (key: string, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }))
  }

  const filteredListings = useMemo(() => {
    return listings.filter(listing => {
      if (filters.transactionType && listing.transactionType !== filters.transactionType) {
        return false
      }
      if (filters.city && listing.city !== filters.city) {
        return false
      }
      if (filters.budgetMax) {
        const budget = parseInt(filters.budgetMax)
        if (listing.price > budget) {
          return false
        }
      }
      if (filters.roomsMin) {
        const rooms = parseInt(filters.roomsMin)
        if (listing.rooms < rooms) {
          return false
        }
      }
      return true
    })
  }, [filters])

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Nos annonces immobilières
          </h1>
          <p className="text-gray-600">
            Découvrez notre sélection de biens à vendre et à louer en Île-de-France
          </p>
        </div>

        {/* Filters */}
        <Filters
          transactionType={filters.transactionType}
          city={filters.city}
          budgetMax={filters.budgetMax}
          roomsMin={filters.roomsMin}
          onFilterChange={handleFilterChange}
        />

        {/* Results count */}
        <div className="mb-6">
          <p className="text-gray-600">
            {filteredListings.length} bien{filteredListings.length > 1 ? 's' : ''} trouvé{filteredListings.length > 1 ? 's' : ''}
          </p>
        </div>

        {/* Listings Grid */}
        {filteredListings.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredListings.map(listing => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-xl shadow-md">
            <svg
              className="w-16 h-16 mx-auto text-gray-300 mb-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
              />
            </svg>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Aucun bien trouvé
            </h3>
            <p className="text-gray-600 mb-6">
              Essayez de modifier vos critères de recherche
            </p>
            <button
              onClick={() => setFilters({
                transactionType: '',
                city: '',
                budgetMax: '',
                roomsMin: ''
              })}
              className="btn-primary"
            >
              Réinitialiser les filtres
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
