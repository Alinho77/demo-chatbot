'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useApp } from '@/context/AppContext'

export default function HomePage() {
  const { startDemo } = useApp()
  const router = useRouter()

  const handleStartDemo = () => {
    startDemo()
    router.push('/annonces')
  }

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#1e3a5f] to-[#2d5a8f] text-white">
        <div className="absolute inset-0 bg-grid-white/10" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="max-w-3xl">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
              Votre agence connectée 24/7, l&apos;assistant qui travaille pour vous
            </h1>
            <p className="text-base md:text-lg text-blue-100 mb-8">
              Qualifie les prospects, propose des biens, et transmet un resume a l&apos;agence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={handleStartDemo}
                className="px-8 py-4 bg-[#ff6b4d] text-white font-semibold rounded-lg hover:bg-[#ff5233] transition-colors text-lg shadow-lg"
              >
                Tester la demo
              </button>
              <Link
                href="/annonces"
                className="px-8 py-4 bg-white/10 text-white font-semibold rounded-lg border-2 border-white/30 hover:bg-white/20 transition-colors text-lg text-center"
              >
                Voir les annonces
              </Link>
            </div>
          </div>
        </div>

        {/* Decorative element */}
        <div className="absolute -bottom-1 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
              fill="white"
            />
          </svg>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 rounded-xl bg-gradient-to-br from-green-50 to-emerald-50 border border-green-100">
              <div className="text-4xl font-bold text-green-600 mb-2">+60%</div>
              <div className="text-gray-600">de rendez-vous qualifies</div>
            </div>
            <div className="text-center p-6 rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100">
              <div className="text-4xl font-bold text-blue-600 mb-2">-40%</div>
              <div className="text-gray-600">de demandes non qualifiees</div>
            </div>
            <div className="text-center p-6 rounded-xl bg-gradient-to-br from-purple-50 to-violet-50 border border-purple-100">
              <div className="text-4xl font-bold text-purple-600 mb-2">5 min</div>
              <div className="text-gray-600">pour installer le widget</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Ce que ca fait
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Un assistant intelligent qui travaille pour vous, meme quand vous dormez.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureCard
              icon={<QualificationIcon />}
              title="Qualification"
              description="Pose les bonnes questions pour comprendre le projet immobilier du visiteur : achat, location, vente, budget, criteres..."
            />
            <FeatureCard
              icon={<PropositionsIcon />}
              title="Propositions de biens"
              description="Affiche automatiquement les biens correspondant aux criteres du prospect, avec photos et details cles."
            />
            <FeatureCard
              icon={<RDVIcon />}
              title="Prise de RDV"
              description="Collecte les coordonnees et le creneau souhaite pour une visite ou un rappel par l'agence."
            />
            <FeatureCard
              icon={<HandoffIcon />}
              title="Handoff agent"
              description="Transmet un resume complet du prospect a l'agence : projet, budget, bien cible, coordonnees."
            />
          </div>
        </div>
      </section>

      {/* Zero Access Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-green-100 text-green-700 text-sm font-medium mb-6">
                <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Zero acces sensible
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Installation simple, sans risque
              </h2>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-green-100 flex items-center justify-center mt-0.5">
                    <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="ml-3 text-gray-600">
                    <strong>Pas de mot de passe</strong> : Le widget ne demande aucun acces a vos comptes.
                  </p>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-green-100 flex items-center justify-center mt-0.5">
                    <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="ml-3 text-gray-600">
                    <strong>Pas d&apos;acces admin</strong> : Simple copier-coller d&apos;un snippet HTML.
                  </p>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-green-100 flex items-center justify-center mt-0.5">
                    <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="ml-3 text-gray-600">
                    <strong>RGPD compliant</strong> : Les donnees sont traitees conformement au reglement europeen.
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-gray-900 rounded-xl p-6 shadow-2xl">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <pre className="text-sm text-green-400 overflow-x-auto font-mono">
                <code>{`<!-- Widget ImmoCopilot -->
<script
  src="https://widget.immocopilot.fr/v1/chat.js"
  data-key="VOTRE_CLE_PUBLIQUE"
  async
></script>`}</code>
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-[#1e3a5f] to-[#2d5a8f] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Pret a capturer plus de prospects qualifies ?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Testez gratuitement pendant 7 jours. Aucune carte bancaire requise.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={handleStartDemo}
              className="px-8 py-4 bg-[#ff6b4d] text-white font-semibold rounded-lg hover:bg-[#ff5233] transition-colors text-lg shadow-lg"
            >
              Tester la demo maintenant
            </button>
            <Link
              href="/annonces"
              className="px-8 py-4 bg-white/10 text-white font-semibold rounded-lg border-2 border-white/30 hover:bg-white/20 transition-colors text-lg"
            >
              Voir les annonces
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">
            Questions frequentes
          </h2>
          <div className="space-y-4">
            <FAQItem
              question="Dois-je partager mes mots de passe ?"
              answer="Non, jamais. Le widget fonctionne de maniere autonome avec une simple cle publique. Aucun acces a vos comptes n'est necessaire."
            />
            <FAQItem
              question="Le chatbot peut-il faire des erreurs ?"
              answer="Le chatbot est configure pour s'appuyer uniquement sur vos donnees immobilieres. Il ne peut pas inventer de biens ou de caracteristiques. En cas de doute, il redirige vers un conseiller humain."
            />
            <FAQItem
              question="Comment personnaliser l'apparence du chatbot ?"
              answer="Depuis votre espace agence, vous pouvez modifier les couleurs, le logo, le message d'accueil et le comportement du chatbot pour qu'il corresponde a votre charte graphique."
            />
            <FAQItem
              question="Combien de temps prend l'installation ?"
              answer="Moins de 5 minutes. Il suffit de copier-coller un snippet de code. Notre equipe peut vous accompagner gratuitement si besoin."
            />
          </div>
        </div>
      </section>
    </div>
  )
}

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 hover:shadow-lg transition-shadow">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-4 text-left flex items-center justify-between"
      >
        <span className="font-medium text-gray-900">{question}</span>
        <svg
          className={`w-5 h-5 text-gray-500 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {isOpen && (
        <div className="px-6 pb-4 text-gray-600 animate-slide-down">
          {answer}
        </div>
      )}
    </div>
  )
}

function FeatureCard({
  icon,
  title,
  description
}: {
  icon: React.ReactNode
  title: string
  description: string
}) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow border border-gray-100">
      <div className="w-12 h-12 bg-[#1e3a5f]/10 rounded-xl flex items-center justify-center text-[#1e3a5f] mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  )
}

function QualificationIcon() {
  return (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
    </svg>
  )
}

function PropositionsIcon() {
  return (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
    </svg>
  )
}

function RDVIcon() {
  return (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  )
}

function HandoffIcon() {
  return (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
    </svg>
  )
}
