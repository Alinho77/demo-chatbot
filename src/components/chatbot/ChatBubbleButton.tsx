'use client'

import { useApp } from '@/context/AppContext'

export default function ChatBubbleButton() {
  const { chatState, toggleChat } = useApp()

  return (
    <button
      onClick={toggleChat}
      className={`fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-4 focus:ring-[#1e3a5f]/30 ${
        chatState.isOpen
          ? 'bg-gray-700 hover:bg-gray-800'
          : 'bg-[#1e3a5f] hover:bg-[#153347]'
      }`}
      aria-label={chatState.isOpen ? 'Fermer le chat' : 'Ouvrir le chat'}
    >
      {chatState.isOpen ? (
        <svg
          className="w-6 h-6 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      ) : (
        <svg
          className="w-6 h-6 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
          />
        </svg>
      )}

      {/* Notification badge when chat is closed */}
      {!chatState.isOpen && (
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#ff6b4d] rounded-full animate-pulse-slow" />
      )}
    </button>
  )
}
