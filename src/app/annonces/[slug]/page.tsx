'use client'

import { useEffect } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { listings, featuresLabels } from '@/data/listings'
import { formatPrice, formatSurface, formatRooms } from '@/lib/utils'
import { useApp } from '@/context/AppContext'

export default function ListingDetailPage() {
  const params = useParams()
  const slug = params.slug as string
  const listing = listings.find(l => l.slug === slug)
  const { openChat, setContextListing, setSelectedListing, addMessage, setCurrentStep, setIntent } = useApp()

  useEffect(() => {
    if (listing) {
      setContextListing(listing)
    }
    return () => {
      setContextListing(null)
    }
  }, [listing, setContextListing])

  if (!listing) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Annonce non trouvée</h1>
          <Link href="/annonces" className="btn-primary">
            Retour aux annonces
          </Link>
        </div>
      </div>
    )
  }

  const handleContactClick = () => {
    setSelectedListing(listing)
    setIntent(listing.transactionType)
    addMessage({
      type: 'user',
      content: `Je suis intéressé(e) par : ${listing.title}`
    })
    addMessage({
      type: 'bot',
      content: `Excellent choix ! Le ${listing.title} à ${listing.city} est un bien de qualité. Pour organiser une visite ou obtenir plus d'informations, j'aurais besoin de quelques renseignements.`,
      showLeadForm: true
    })
    setCurrentStep('lead_form')
    openChat()
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-6">
          <ol className="flex items-center space-x-2 text-sm">
            <li>
              <Link href="/" className="text-gray-500 hover:text-primary-600">
                Accueil
              </Link>
            </li>
            <li className="text-gray-400">/</li>
            <li>
              <Link href="/annonces" className="text-gray-500 hover:text-primary-600">
                Annonces
              </Link>
            </li>
            <li className="text-gray-400">/</li>
            <li className="text-gray-900 font-medium truncate max-w-xs">
              {listing.title}
            </li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image */}
            <div className="aspect-[16/9] bg-gray-200 rounded-xl overflow-hidden relative">
              <img
                src={listing.imageUrl}
                alt={listing.title}
                className="w-full h-full object-cover"
              />
              <div className={`absolute top-4 left-4 px-4 py-2 rounded-full text-sm font-semibold ${
                listing.transactionType === 'acheter'
                  ? 'bg-blue-600 text-white'
                  : 'bg-green-600 text-white'
              }`}>
                {listing.transactionType === 'acheter' ? 'Vente' : 'Location'}
              </div>
            </div>

            {/* Title and Location */}
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {listing.title}
              </h1>
              <div className="flex items-center text-gray-600">
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
                {listing.address && `${listing.address}, `}{listing.city} ({listing.zipcode})
              </div>
            </div>

            {/* Key Info */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary-600 mb-1">
                    {formatRooms(listing.rooms)}
                  </div>
                  <div className="text-gray-500 text-sm">Pièces</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary-600 mb-1">
                    {listing.surface}
                  </div>
                  <div className="text-gray-500 text-sm">m²</div>
                </div>
                {listing.floor !== undefined && (
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary-600 mb-1">
                      {listing.floor === 0 ? 'RDC' : listing.floor}
                    </div>
                    <div className="text-gray-500 text-sm">Étage</div>
                  </div>
                )}
                {listing.yearBuilt && (
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary-600 mb-1">
                      {listing.yearBuilt}
                    </div>
                    <div className="text-gray-500 text-sm">Année</div>
                  </div>
                )}
              </div>
            </div>

            {/* Description */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Description
              </h2>
              <p className="text-gray-600 leading-relaxed">
                {listing.description}
              </p>
            </div>

            {/* Features */}
            {listing.features.length > 0 && (
              <div className="bg-white rounded-xl shadow-md p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  Équipements
                </h2>
                <div className="flex flex-wrap gap-2">
                  {listing.features.map(feature => (
                    <span
                      key={feature}
                      className="px-4 py-2 bg-primary-50 text-primary-700 rounded-full text-sm font-medium"
                    >
                      {featuresLabels[feature]}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Additional Info */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Informations complémentaires
              </h2>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {listing.heating && (
                  <div>
                    <dt className="text-gray-500 text-sm">Chauffage</dt>
                    <dd className="font-medium text-gray-900">{listing.heating}</dd>
                  </div>
                )}
                <div>
                  <dt className="text-gray-500 text-sm">Type de transaction</dt>
                  <dd className="font-medium text-gray-900">
                    {listing.transactionType === 'acheter' ? 'Vente' : 'Location'}
                  </dd>
                </div>
                <div>
                  <dt className="text-gray-500 text-sm">Surface</dt>
                  <dd className="font-medium text-gray-900">{formatSurface(listing.surface)}</dd>
                </div>
                <div>
                  <dt className="text-gray-500 text-sm">Nombre de pièces</dt>
                  <dd className="font-medium text-gray-900">{listing.rooms}</dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              {/* Price Card */}
              <div className="bg-white rounded-xl shadow-md p-6">
                <div className="text-3xl font-bold text-primary-600 mb-4">
                  {formatPrice(listing.price, listing.transactionType)}
                </div>

                <button
                  onClick={handleContactClick}
                  className="w-full btn-primary mb-3 flex items-center justify-center"
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                  Demander une visite
                </button>

                <button
                  onClick={handleContactClick}
                  className="w-full btn-secondary flex items-center justify-center"
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  Contacter l&apos;agence
                </button>
              </div>

              {/* Agency Card */}
              <div className="bg-white rounded-xl shadow-md p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                  <div className="ml-4">
                    <h3 className="font-semibold text-gray-900">Agence Demo</h3>
                    <p className="text-sm text-gray-500">Paris 15ème</p>
                  </div>
                </div>
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex items-center">
                    <svg className="w-4 h-4 mr-2 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                    </svg>
                    01 23 45 67 89
                  </div>
                  <div className="flex items-center">
                    <svg className="w-4 h-4 mr-2 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                      <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                    </svg>
                    contact@demo-agence.fr
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
