import Link from 'next/link'
import { Listing } from '@/types'
import { formatPrice, formatSurface, formatRooms } from '@/lib/utils'
import { featuresLabels } from '@/data/listings'

interface ListingCardProps {
  listing: Listing
}

export default function ListingCard({ listing }: ListingCardProps) {
  return (
    <Link
      href={`/annonces/${listing.slug}`}
      className="card overflow-hidden group"
    >
      {/* Image */}
      <div className="aspect-[4/3] bg-gray-200 relative overflow-hidden">
        <img
          src={listing.imageUrl}
          alt={listing.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {/* Transaction badge */}
        <div className={`absolute top-3 left-3 px-3 py-1 rounded-full text-sm font-medium ${
          listing.transactionType === 'acheter'
            ? 'bg-blue-600 text-white'
            : 'bg-green-600 text-white'
        }`}>
          {listing.transactionType === 'acheter' ? 'Vente' : 'Location'}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-semibold text-gray-900 group-hover:text-primary-600 transition-colors line-clamp-1">
            {listing.title}
          </h3>
        </div>

        <div className="flex items-center text-gray-500 text-sm mb-3">
          <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
          </svg>
          {listing.city} ({listing.zipcode})
        </div>

        <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
          <span className="flex items-center">
            <svg className="w-4 h-4 mr-1 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
            </svg>
            {formatRooms(listing.rooms)}
          </span>
          <span className="flex items-center">
            <svg className="w-4 h-4 mr-1 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
            </svg>
            {formatSurface(listing.surface)}
          </span>
        </div>

        {/* Features */}
        {listing.features.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-3">
            {listing.features.slice(0, 3).map(feature => (
              <span
                key={feature}
                className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full"
              >
                {featuresLabels[feature]}
              </span>
            ))}
            {listing.features.length > 3 && (
              <span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full">
                +{listing.features.length - 3}
              </span>
            )}
          </div>
        )}

        {/* Price */}
        <div className="text-xl font-bold text-primary-600">
          {formatPrice(listing.price, listing.transactionType)}
        </div>
      </div>
    </Link>
  )
}
