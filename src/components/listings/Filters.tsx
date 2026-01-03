'use client'

import { cities } from '@/data/listings'

interface FiltersProps {
  transactionType: string
  city: string
  budgetMax: string
  roomsMin: string
  onFilterChange: (key: string, value: string) => void
}

export default function Filters({
  transactionType,
  city,
  budgetMax,
  roomsMin,
  onFilterChange
}: FiltersProps) {
  return (
    <div className="bg-white rounded-xl shadow-md p-4 mb-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Transaction Type */}
        <div>
          <label className="label">Type de transaction</label>
          <select
            value={transactionType}
            onChange={(e) => onFilterChange('transactionType', e.target.value)}
            className="input"
          >
            <option value="">Tous</option>
            <option value="acheter">Acheter</option>
            <option value="louer">Louer</option>
          </select>
        </div>

        {/* City */}
        <div>
          <label className="label">Ville</label>
          <select
            value={city}
            onChange={(e) => onFilterChange('city', e.target.value)}
            className="input"
          >
            <option value="">Toutes les villes</option>
            {cities.map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        {/* Budget Max */}
        <div>
          <label className="label">Budget max</label>
          <select
            value={budgetMax}
            onChange={(e) => onFilterChange('budgetMax', e.target.value)}
            className="input"
          >
            <option value="">Sans limite</option>
            <option value="200000">200 000 €</option>
            <option value="300000">300 000 €</option>
            <option value="400000">400 000 €</option>
            <option value="500000">500 000 €</option>
            <option value="750000">750 000 €</option>
            <option value="1000000">1 000 000 €</option>
            <option value="1500">1 500 €/mois</option>
            <option value="2000">2 000 €/mois</option>
            <option value="2500">2 500 €/mois</option>
            <option value="3000">3 000 €/mois</option>
          </select>
        </div>

        {/* Rooms Min */}
        <div>
          <label className="label">Pièces minimum</label>
          <select
            value={roomsMin}
            onChange={(e) => onFilterChange('roomsMin', e.target.value)}
            className="input"
          >
            <option value="">Indifférent</option>
            <option value="1">Studio</option>
            <option value="2">2 pièces</option>
            <option value="3">3 pièces</option>
            <option value="4">4 pièces et +</option>
          </select>
        </div>
      </div>
    </div>
  )
}
