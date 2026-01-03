'use client'

import { useState } from 'react'
import { Listing } from '@/types'
import { validateEmail, validatePhone } from '@/lib/utils'

interface LeadFormInlineProps {
  onSubmit: (data: {
    name: string
    phone: string
    email: string
    preferredSlot: string
    message: string
  }) => void
  listing: Listing | null
}

export default function LeadFormInline({ onSubmit, listing }: LeadFormInlineProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    preferredSlot: '',
    message: ''
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))

    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev }
        delete newErrors[name]
        return newErrors
      })
    }
  }

  const validate = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Le nom est requis'
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Le téléphone est requis'
    } else if (!validatePhone(formData.phone)) {
      newErrors.phone = 'Format de téléphone invalide'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'L\'email est requis'
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Format d\'email invalide'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!validate()) return

    setIsSubmitting(true)

    setTimeout(() => {
      onSubmit(formData)
      setIsSubmitting(false)
    }, 500)
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm animate-fade-in">
      {listing && (
        <div className="px-4 py-2 bg-primary-50 border-b border-primary-100">
          <div className="text-xs text-primary-800">
            <span className="font-medium">Bien :</span> {listing.title}
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="p-4 space-y-3">
        {/* Name */}
        <div>
          <label htmlFor="inline-name" className="block text-xs font-medium text-gray-700 mb-1">
            Nom complet <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="inline-name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={`w-full px-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 ${errors.name ? 'border-red-500' : 'border-gray-300'}`}
            placeholder="Jean Dupont"
          />
          {errors.name && (
            <p className="mt-1 text-xs text-red-500">{errors.name}</p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label htmlFor="inline-phone" className="block text-xs font-medium text-gray-700 mb-1">
            Téléphone <span className="text-red-500">*</span>
          </label>
          <input
            type="tel"
            id="inline-phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className={`w-full px-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 ${errors.phone ? 'border-red-500' : 'border-gray-300'}`}
            placeholder="06 12 34 56 78"
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-red-500">{errors.phone}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label htmlFor="inline-email" className="block text-xs font-medium text-gray-700 mb-1">
            Email <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            id="inline-email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={`w-full px-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 ${errors.email ? 'border-red-500' : 'border-gray-300'}`}
            placeholder="jean.dupont@email.com"
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-500">{errors.email}</p>
          )}
        </div>

        {/* Preferred Slot */}
        <div>
          <label htmlFor="inline-slot" className="block text-xs font-medium text-gray-700 mb-1">
            Créneau souhaité
          </label>
          <select
            id="inline-slot"
            name="preferredSlot"
            value={formData.preferredSlot}
            onChange={handleChange}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="">Indifférent</option>
            <option value="Matin (9h-12h)">Matin (9h-12h)</option>
            <option value="Midi (12h-14h)">Midi (12h-14h)</option>
            <option value="Après-midi (14h-18h)">Après-midi (14h-18h)</option>
            <option value="Soir (18h-20h)">Soir (18h-20h)</option>
            <option value="Samedi">Samedi</option>
          </select>
        </div>

        {/* Message */}
        <div>
          <label htmlFor="inline-message" className="block text-xs font-medium text-gray-700 mb-1">
            Message (optionnel)
          </label>
          <textarea
            id="inline-message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows={2}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
            placeholder="Vos questions..."
          />
        </div>

        {/* RGPD Notice */}
        <p className="text-xs text-gray-500">
          En soumettant, vous acceptez d&apos;être recontacté. Données traitées selon le RGPD.
        </p>

        {/* Submit */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-2 px-4 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50 flex items-center justify-center"
        >
          {isSubmitting ? (
            <>
              <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Envoi...
            </>
          ) : (
            'Envoyer ma demande'
          )}
        </button>
      </form>
    </div>
  )
}
