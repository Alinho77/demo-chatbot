'use client'

import Link from 'next/link'
import { Listing } from '@/types'
import { formatPrice, formatSurface, formatRooms } from '@/lib/utils'

interface ListingMiniCardProps {
  listing: Listing
  onSelect: () => void
}

export default function ListingMiniCard({ listing, onSelect }: ListingMiniCardProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow animate-fade-in">
      <div className="flex">
        {/* Image */}
        <div className="w-24 h-24 bg-gray-200 flex-shrink-0 overflow-hidden">
          <img
            src={listing.imageUrl}
            alt={listing.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Content */}
        <div className="flex-1 p-3 min-w-0">
          <h4 className="font-medium text-gray-900 text-sm truncate">
            {listing.title}
          </h4>
          <div className="flex items-center text-xs text-gray-500 mt-0.5">
            <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
            </svg>
            {listing.city}
          </div>
          <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
            <span>{formatRooms(listing.rooms)}</span>
            <span>•</span>
            <span>{formatSurface(listing.surface)}</span>
          </div>
          <div className="text-primary-600 font-semibold text-sm mt-1">
            {formatPrice(listing.price, listing.transactionType)}
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex border-t border-gray-100">
        <Link
          href={`/annonces/${listing.slug}`}
          className="flex-1 py-2 text-center text-xs font-medium text-gray-600 hover:bg-gray-50 transition-colors"
        >
          Voir l&apos;annonce
        </Link>
        <button
          onClick={onSelect}
          className="flex-1 py-2 text-center text-xs font-medium text-primary-600 hover:bg-primary-50 transition-colors border-l border-gray-100"
        >
          Demander une visite
        </button>
      </div>
    </div>
  )
}
